"""Genera gli audio di «Ascolta la lezione» in voce/. Gira in locale, gratis: Supertonic 3 per Biologia, Pocket TTS (voce Giovanni) per Fisica.

Uso, dalla cartella del progetto:  pip install supertonic num2words pocket-tts "tokenizers<1"  &&  python strumenti/genera-voce.py
Crea solo i file mancanti (la chiave dipende dal testo) e cancella quelli di testi che non esistono più.
Servono anche node e ffmpeg.
"""
import json, os, re, subprocess
from multiprocessing import get_context
import numpy as np

QUI = os.path.dirname(os.path.abspath(__file__))
VOCE = os.path.join(QUI, "..", "voce")
VOCI = {"de": "F3", "it": "F3"}
VELOCITA = {"de": 0.95, "it": 1.0}  # tedesco un po' più lento: più facile da seguire e ricordare
PAUSA, PAUSA_VIRGOLA, CODA = 0.45, 0.12, 0.9  # secondi: tra le frasi, dentro una frase divisa, a fine parte


# Pronuncia: cifre, sigle e parole che la voce legge male vengono riscritte solo per la lettura (nell'app il testo non cambia)
LETTERE = {
    "de": dict(A="Ah", C="Zeh", D="Deh", E="Eh", F="Eff", I="Ih", L="Ell", N="Enn", P="Peh", R="Err", S="Ess", T="Teh", U="Uh", V="Vau", W="Weh", X="Ix"),
    "it": dict(A="a", C="ci", D="di", E="e", F="effe", I="i", L="elle", N="enne", P="pi", R="erre", S="esse", T="ti", U="u", V="vu", W="vu", X="ics"),
}
SIGLE = {"EU", "UE", "USA", "WWF", "IUCN", "IUPN", "EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "NE"}
PAROLE = {"de": {"Taiga": "Taïga", "Weißtanne": "Weiß-Tanne", "Biozönose": "Bio-Zönose", "IUCN": "I-U-C-N", "IUPN": "I-U-P-N"}, "it": {
    "Shu": "Sciù", "Geb": "Gheb", "Beaufort": "Bofòr", "Little Hollow": "Littol Òllou", "fluid-like": "fluid laic", "Carnot": "Carnò", "Kieran Egan": "Chìran Ìgan",
    "Marion Deichmann": "Mèrion Dàicman", "Frances": "Frènsis", "Sean": "Sciòn",
    "image schema": "ìmig schìma", "Johnson": "Giònson", "Black": "Blèk", "Eddington": "Èdington",
    "Gluscabi": "Gluscàbi", "Wuchowsen": "Uciòusen", "Penobscot": "Penòbscot"}}


def pronuncia(s, lg):
    from num2words import num2words
    s = s.replace("Natura-2000-Gebiete", "Natura 2000 Gebiete")
    s = re.sub(r"\bA(\d)\b", lambda m: ("Ah " if lg == "de" else "a ") + m[1], s)
    if lg == "it":
        s = re.sub(r"(\d),(\d)", r"\1 virgola \2", s)
        s = re.sub(r"\b(\d+)-(\d+)\b", r"\1 e \2", s)
        s = s.replace("PPSE", "pi pi esse e").replace("FGR", "effe gi erre").replace(" = ", ", cioè ").replace("…", ".")
        s = re.sub(r"[«»]", "", re.sub(r"\)(?=[.,:;?!])", "", s).replace("(", ", ").replace(")", ",")).replace(" ,", ",")
    s = re.sub(r"\d+", lambda m: num2words(int(m[0]), lang=lg, to="year" if lg == "de" and 1100 <= int(m[0]) < 2000 else "cardinal"), s)
    if lg == "de":
        s = re.sub(r"(neunzehn|achtzehn|siebzehn|sechzehn|fünfzehn|vierzehn)hundert(?=\w)", r"\1hundert-", s)
    for a, b in PAROLE[lg].items():
        s = s.replace(a, b)
    s = re.sub(r"\b[A-Z]{2,}\b", lambda m: " ".join(LETTERE[lg][c] for c in m[0]) if m[0] in SIGLE else m[0], s)
    return s


def sintetizzatore():
    from supertonic import TTS
    tts = TTS(auto_download=True, intra_op_num_threads=1, inter_op_num_threads=1)
    stili = {lg: tts.get_voice_style(voice_name=v) for lg, v in VOCI.items()}

    def leggi(frase, lg):
        wav, _ = tts.synthesize(frase, voice_style=stili[lg], lang=lg, speed=VELOCITA[lg], total_steps=12)
        return np.asarray(wav, dtype=np.float32).reshape(-1)
    return leggi, tts.sample_rate


def sintetizzatore_pocket(voce):
    """Pocket TTS (Kyutai), modello italiano. Ogni lettura è un po' diversa: se la durata è strana per il testo, si rilegge."""
    import torch
    from pocket_tts import TTSModel
    torch.set_num_threads(1)
    m = TTSModel.load_model(language="italian_24l")
    stato = m.get_state_for_audio_prompt(voce)

    def leggi(frase, lg):
        prove = []
        for seme in range(4):
            torch.manual_seed(seme)
            x = m.generate_audio(stato, frase).numpy().reshape(-1)
            d = len(taglia(x, m.sample_rate)) / m.sample_rate
            attesa = 0.35 + len(frase) / 15.5
            prove.append((abs(np.log(d / attesa)) if d else 9, x))
            if prove[-1][0] < 0.35:
                break
        return min(prove, key=lambda p: p[0])[1]
    return leggi, m.sample_rate


def taglia(x, sr):
    """Toglie il silenzio ai bordi, così le pause sono sempre uguali."""
    forte = np.flatnonzero(np.abs(x) > 0.01)
    return x if not len(forte) else x[max(0, forte[0] - int(.04 * sr)):forte[-1] + int(.08 * sr)]


def prepara(crea, *voce):
    global LEGGI, SR
    LEGGI, SR = crea(*voce)


def file(k):
    return os.path.join(VOCE, k + ".mp3")


def parte(t):
    sr, pezzi, inizi, pos = SR, [], [], 0
    for n, s in enumerate(t["s"]):
        x = taglia(LEGGI(pronuncia(s, t["lg"]), t["lg"]), sr)
        inizi.append(round(pos / sr, 2))
        ultimo = n == len(t["s"]) - 1
        z = np.zeros(int(sr * (CODA if ultimo else PAUSA if s[-1] in ".!?" else PAUSA_VIRGOLA)), np.float32)
        pezzi += [x, z]
        pos += len(x) + len(z)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
                    "-af", "loudnorm=I=-17:TP=-1.5", "-ar", "24000", "-b:a", "48k", file(t["k"])],
                   input=np.concatenate(pezzi).tobytes(), check=True)
    return t, inizi, pos / sr


def salva(indice):
    """Anche dopo ogni parte: se il lavoro si interrompe, si riprende da lì."""
    with open(os.path.join(VOCE, "indice.js"), "w", encoding="utf8") as f:
        f.write("// Generato da strumenti/genera-voce.py: chiave del testo → inizio in secondi di ogni frase\nconst AUD_VOCE = {\n")
        f.write(",\n".join(f'"{k}":{json.dumps(v, separators=(",", ":"))}' for k, v in sorted(indice.items())) + "\n};\n")


def main(crea=sintetizzatore):
    testi = json.loads(subprocess.check_output(["node", os.path.join(QUI, "testi-voce.js")]))
    os.makedirs(VOCE, exist_ok=True)
    f_indice = os.path.join(VOCE, "indice.js")
    indice = {}
    if os.path.exists(f_indice):
        t = open(f_indice, encoding="utf8").read()
        indice = json.loads(t[t.index("{"):t.rindex("}") + 1])
    nuovi = [t for t in testi if t["k"] not in indice or not os.path.exists(file(t["k"]))]
    for voce in sorted({t["v"] for t in nuovi}):
        gruppo = [t for t in nuovi if t["v"] == voce]
        with get_context("spawn").Pool(min(os.cpu_count() or 1, len(gruppo)), prepara, (sintetizzatore_pocket, voce) if voce else (crea,)) as pool:
            for t, inizi, durata in pool.imap_unordered(parte, gruppo):
                indice[t["k"]] = inizi
                salva(indice)
                print(f"L{t['L']} parte {t['i'] + 1} {t['lg']}: {durata:.0f} s", flush=True)
    vivi = {t["k"] for t in testi}
    for n in os.listdir(VOCE):
        if n.endswith(".mp3") and n[:-4] not in vivi:
            os.remove(os.path.join(VOCE, n))
    salva({k: v for k, v in indice.items() if k in vivi})


if __name__ == "__main__":
    main()
