"""Genera gli audio di «Ascolta la lezione» in voce/ (Supertonic 3, gira in locale, gratis).

Uso, dalla cartella del progetto:  pip install supertonic soundfile  &&  python strumenti/genera-voce.py
Crea solo i file mancanti (la chiave dipende dal testo) e cancella quelli di testi che non esistono più.
Servono anche node e ffmpeg.
"""
import json, os, subprocess, sys
import numpy as np

QUI = os.path.dirname(os.path.abspath(__file__))
VOCE = os.path.join(QUI, "..", "voce")
VOCI = {"de": "F1", "it": "F1"}
VELOCITA = {"de": 0.95, "it": 1.0}  # tedesco un po' più lento: più facile da seguire e ricordare
PAUSA, PAUSA_VIRGOLA, CODA = 0.45, 0.12, 0.9  # secondi: tra le frasi, dentro una frase divisa, a fine parte


def sintetizzatore():
    from supertonic import TTS
    tts = TTS(auto_download=True)
    stili = {lg: tts.get_voice_style(voice_name=v) for lg, v in VOCI.items()}

    def leggi(frase, lg):
        wav, _ = tts.synthesize(frase, voice_style=stili[lg], lang=lg, speed=VELOCITA[lg], total_steps=16)
        return np.asarray(wav, dtype=np.float32).reshape(-1)
    return leggi, tts.sample_rate


def taglia(x, sr):
    """Toglie il silenzio ai bordi, così le pause sono sempre uguali."""
    forte = np.flatnonzero(np.abs(x) > 0.01)
    return x if not len(forte) else x[max(0, forte[0] - int(.04 * sr)):forte[-1] + int(.08 * sr)]


def main(crea=sintetizzatore):
    testi = json.loads(subprocess.check_output(["node", os.path.join(QUI, "testi-voce.js")]))
    os.makedirs(VOCE, exist_ok=True)
    f_indice = os.path.join(VOCE, "indice.js")
    indice = {}
    if os.path.exists(f_indice):
        t = open(f_indice, encoding="utf8").read()
        indice = json.loads(t[t.index("{"):t.rindex("}") + 1])
    file = lambda k: os.path.join(VOCE, k + ".mp3")
    nuovi = [t for t in testi if t["k"] not in indice or not os.path.exists(file(t["k"]))]
    if nuovi:
        leggi, sr = crea()
    for t in nuovi:
        pezzi, inizi, pos = [], [], 0
        for n, s in enumerate(t["s"]):
            x = taglia(leggi(s, t["lg"]), sr)
            inizi.append(round(pos / sr, 2))
            ultimo = n == len(t["s"]) - 1
            z = np.zeros(int(sr * (CODA if ultimo else PAUSA if s[-1] in ".!?" else PAUSA_VIRGOLA)), np.float32)
            pezzi += [x, z]
            pos += len(x) + len(z)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
                        "-af", "loudnorm=I=-17:TP=-1.5", "-ar", "24000", "-b:a", "48k", file(t["k"])],
                       input=np.concatenate(pezzi).tobytes(), check=True)
        indice[t["k"]] = inizi
        print(f"L{t['L']} parte {t['i'] + 1} {t['lg']}: {pos / sr:.0f} s", flush=True)
    vivi = {t["k"] for t in testi}
    for n in os.listdir(VOCE):
        if n.endswith(".mp3") and n[:-4] not in vivi:
            os.remove(os.path.join(VOCE, n))
    with open(f_indice, "w", encoding="utf8") as f:
        f.write("// Generato da strumenti/genera-voce.py: chiave del testo → inizio in secondi di ogni frase\nconst AUD_VOCE = {\n")
        f.write(",\n".join(f'"{k}":{json.dumps(v, separators=(",", ":"))}' for k, v in sorted(indice.items()) if k in vivi) + "\n};\n")


if __name__ == "__main__":
    main()
