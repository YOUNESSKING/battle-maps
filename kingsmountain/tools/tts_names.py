"""How the TTS says this video's names (tts/PRONUNCIATION.md). Used by narrate.py and narrate_changed.py.
Kings Mountain #30, 2026-12-23. PHON = exact Kokoro phonemes."""
import re
PRON = {}
PHON = {"Sevier": "səvˈɪɹ", "Watauga": "wətˈɔːɡə", "Catawba": "kətˈɔːbə", "Bethabara": "bəθˈæbəɹə", "de Peyster": "də pˈaɪstɚ", "Cornwallis": "kɔːɹnwˈɑːlɪs", "Tarleton": "tˈɑːɹltən", "Nathanael": "nəθˈænjəl"}


def speak(k, text, voice, speed):
    """Kokoro audio for one paragraph; a paragraph with a PHON name is phonemized piecewise with the exact phonemes spliced in."""
    for a, b in PRON.items():
        text = text.replace(a, b)
    if not any(n in text for n in PHON):
        return k.create(text, voice=voice, speed=speed, lang="en-us")
    ph = []
    for part in re.split("((?:" + "|".join(PHON) + ")(?:'s)?)", text):
        base = part[:-2] if part.endswith("'s") else part
        if base in PHON: ph.append(PHON[base] + (("ᵻz" if base.endswith("s") else "z") if part.endswith("'s") else ""))
        elif part.strip(): ph.append(k.tokenizer.phonemize(part, "en-us"))
    phon = re.sub(r"\s+([.,;:?!])", r"\1", " ".join(x.strip() for x in ph))
    return k.create(phon, voice=voice, speed=speed, lang="en-us", is_phonemes=True)
