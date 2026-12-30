"""The director's pass on stark/audio/voice_lines.txt (tts/DOCUMENTARY_VOICE.md): numbers only, never the words.
Run after `narrate_doc.py plan stark --force`: python3 stark/tools/direct_voice.py"""
import re, sys
F = "stark/audio/voice_lines.txt"
HEAVY = {  # line start: (exaggeration, stop)
 "The way to the Hudson": (.50, 1.3), "And about eight hundred of its men": (.42, .35), "By dark, they were beaten": (.50, 1.2),
 "Two months later, the whole army": (.50, 1.7), "He had quit, five": (.55, 1.5), "His name was John Stark": (.55, 1.9),
 "on a general who had waited": (.50, 1.3), "Live free or die": (.55, 1.4), "Almost nobody knows": (.45, 1.0), "We will come to it": (.42, 1.2),
 "They would walk in behind it": (.50, 1.3), "Stark's men went through them": (.50, 1.2), "And he kept the same slow pace": (.45, 1.3),
 "It would not stop a bullet": (.50, 1.3), "Below the bank there was a beach": (.55, 1.6), "The British were already forming": (.50, 1.1),
 "Until the British reached it": (.50, 1.4), "They were not firing": (.45, .9), "But they found a wall instead": (.58, 1.7),
 "They came on, and on": (.50, .9), "The whole front of the column": (.60, 1.4), "The rest broke": (.50, 1.6),
 "lost three-fourths": (.55, 1.6), "The men inside ran out": (.50, 1.4), "It cost them one thousand": (.55, 1.7),
 "The dead, he told him": (.55, 1.7), "It was, he wrote, beyond": (.50, 1.2), "His name was John Burgoyne": (.52, 1.4),
 "And now, John Stark is about to quit": (.50, 1.0), "I am in honor bound": (.52, 1.3), "He would answer to New Hampshire": (.50, 1.5),
 "The men got up": (.50, 1.5), "In six days, one thousand": (.45, 1.4), "What would you do": (.52, 1.9), "Stark refused": (.58, 1.7),
 "They would strike Burgoyne": (.48, 1.2), "The enemy was coming to them": (.55, 1.5), "Burgoyne could feed his army": (.50, 1.3),
 "Baum was not": (.52, 1.3), "On the sixteenth, the sun": (.50, 1.4), "They were to meet behind it": (.48, 1.2),
 "Unfortunately for Baum": (.55, 1.7), "It was the signal": (.52, .9), "Every other party": (.55, 1.4), "Burgoyne complained, were": (.50, 1.6),
 "It is his most famous line": (.42, 1.5), "Here is what he did write": (.42, .9), "It was the hottest": (.55, .8), "It represented one continued": (.60, 1.6),
 "But as soon as they rose": (.55, 1.4), "It was an old school friend": (.52, 1.4), "Peters shot him": (.52, 1.8), "After two hours": (.48, .9),
 "Baum was dying": (.55, 1.5), "And then, from the west": (.55, 1.4), "They were friends": (.48, .9), "He received, Breymann wrote": (.55, 1.4),
 "It was the same mistake": (.50, 1.6), "But this time, Stark had no plan": (.52, 1.2), "One fresh man in action": (.48, 1.2),
 "Now Stark had a hundred": (.52, 1.6), "One more hour of daylight": (.52, 1.7), "By Stark's count": (.48, 1.2),
 "He lost some nine hundred": (.55, 1.8), "It had not heard": (.48, 1.4), "That country, he wrote home": (.55, 1.3), "He was right": (.50, 1.2),
 "It would go home": (.55, 1.8), "They were going home": (.50, 1.5), "Yet not a man returned": (.58, 1.8), "It is the worst mark": (.50, 1.3),
 "That night, it could have lost": (.52, 1.0), "It did not": (.48, 1.2), "One way was left": (.50, 1.3), "But John Stark was coming back": (.55, 1.6),
 "Leave the guns": (.48, 1.3), "The retreat is postponed": (.55, 1.0), "The reason why": (.52, 1.7), "it was still possible": (.48, 1.3),
 "They covered the way north": (.52, 1.6), "By the next day, Riedesel": (.55, 1.3), "In one night, the last gap": (.55, 1.8),
 "We were not so fortunate": (.52, 1.6), "The vote was unanimous": (.50, 1.0), "They would ask for terms": (.55, 1.7), "Nobody jeered": (.52, 1.2),
 "A dead silence": (.52, 1.6), "A whole British army was gone": (.58, 1.7), "He was too old to travel": (.48, 1.2), "I never was worth much": (.50, 1.3),
 "And then the half": (.45, 1.3), "Death is not the worst": (.58, 1.9), "So which was Stark's": (.42, 1.2),
}
ACTED = {"Dearborn, he said": 1.5, "If God sends us": 1.7, "Tonight that hill": 1.8, "Peters, you damned": 1.4, "Fire on, my brave": .9, "We shall soon have": 1.6}
CALM = {"One, the wall": .8, "Two, the ring": .8, "Or three, the last": 1.4}
used, out = set(), []
for l in open(F).read().split("\n"):
    if l[:1] in "#@" or not l.strip(): out.append(l); continue
    _, _, st, t = l.split("|", 3); st = float(st)
    ex, cfg = .42, .30
    if t[-1] in ".!?": st = .85 if len(t.split()) > 7 else .75
    for d, kind in ((HEAVY, 0), (ACTED, 1), (CALM, 2)):
        for k, v in d.items():
            if t.startswith(k):
                used.add(k)
                ex, cfg, st = (v[0], .28 if v[0] >= .5 else .30, v[1]) if kind == 0 else (.75, .30, v) if kind == 1 else (.45, .30, v)
    out.append(f"{ex:.2f}|{cfg:.2f}|{st:.2f}|{t}")
open(F, "w").write("\n".join(out))
print("not found:", (set(HEAVY) | set(ACTED) | set(CALM)) - used)
