"""How the TTS says this video's names (tts/PRONUNCIATION.md). Used by narrate.py and narrate_changed.py.
Geronimo #29, 2026-12-22 (copy of Little Bighorn #27). PHON = exact Kokoro phonemes."""
import re
PRON = {}
PHON = {"Cañón de los Embudos": "kɑːnjˈoʊn deɪ lˈoʊs ɛmbˈuːdoʊs", "Embudos": "ɛmbˈuːdoʊs", "Geronimo": "dʒəɹˈɑːnəmoʊ", "Chiricahua": "tʃˌɪɹɪkˈɑːwə",
 "Goyahkla": "ɡoʊjˈɑːklə", "Bedonkohe": "bˌɛdənkˈoʊheɪ", "Gila": "hˈiːlə", "Janos": "hˈɑːnoʊs", "Sonora": "sənˈɔːɹə", "Naiche": "nˈaɪtʃiː",
 "Cochise": "koʊtʃˈiːs", "Tribolet": "tɹˈɪbəlɛt", "Huachuca": "wɑːtʃˈuːkə", "Sierra Madre": "siˈɛɹə mˈɑːdɹeɪ", "Yaqui": "jˈɑːki",
 "Fronteras": "fɹɔːntˈɛɹɑːs", "Bavispe": "bɑːvˈiːspeɪ", "Kayitah": "kaɪˈiːtɑː", "Martine": "mɑːɹtˈiːn", "Daklugie": "dæklˈuːdʒi",
 "Betzinez": "bɛtsˈiːnɛz", "Chatto": "tʃˈɑːtoʊ", "Quanah": "kwˈɑːnə", "Oglala": "oʊɡlˈɑːlə", "Peloncillo": "pɛlənsˈiːoʊ", "She-gha": "ʃˈeɪɡɑː", "Haozous": "hˈaʊzuːs"}


def speak(k, text, voice, speed):
    """Kokoro audio for one paragraph; a paragraph with a PHON name is phonemized piecewise with the exact phonemes spliced in."""
    for a, b in PRON.items():
        text = text.replace(a, b)
    if not any(n in text for n in PHON):
        return k.create(text, voice=voice, speed=speed, lang="en-us")
    ph = []
    for part in re.split("((?:" + "|".join(PHON) + ")(?:'s)?)", text):
        base = part[:-2] if part.endswith("'s") else part
        if base in PHON: ph.append(PHON[base] + ("z" if part.endswith("'s") else ""))
        elif part.strip(): ph.append(k.tokenizer.phonemize(part, "en-us"))
    phon = re.sub(r"\s+([.,;:?!])", r"\1", " ".join(x.strip() for x in ph))
    return k.create(phon, voice=voice, speed=speed, lang="en-us", is_phonemes=True)
