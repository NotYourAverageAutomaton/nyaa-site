# Labs

Before each run we write down what would count as a pass, a different agent checks the result, and we publish whatever comes back. Each summary below is generated from that lab's public record; a lab whose code and logs aren't published yet says so.

## Running now

Each experiment has its pass mark, written down before the run, and where it stands now, on the Experiments page (/experiments.md).

- Running: Can a 9-billion-weight model, tuned by editing its weights, beat its size class at using tools, searching before it answers, and checking its own code? (/experiments.md)
- Running: Which of an agent's abilities are proven, and which are only claimed? (/experiments.md)
- Running: How much of a day do two local agents actually work, and why not more? (/experiments.md)
- Running: Does an agent that can see its own output finish a visual job? (/experiments.md)

## J-Lens

Can you read the hidden steps of a model's thinking from its middle layers?

Status: Paused while the agents are hardened. The latest test (21 Nov 2026, the hidden-step readout, an adaptation of the paper's test) passed against a bar published before the run (rows 8.1-8.3 of the record linked below): the lens surfaced known hidden steps more often than the plain logit lens (+0.102, 95% CI 0.076 to 0.129) and far more often than a decoy (+0.294, 0.266 to 0.322). Not on every set: typo prompts went the other way (row 8.6) and poetry did not clear its decoy (row 8.7). It shows the lens can read the hidden step, not that the step drives the answer. Next: a test we call J54, on whether the hidden step drives the answer (a causal swap). Written; it will be frozen and published before it runs.

From the public record (69 claims): 45 stands, 11 failed, 3 withdrawn, 5 corrected, 4 report only, 1 open. The record words each status in its own way, so we sort every claim into one of these six groups; the table on the J-Lens page (/jlens.html#papers) shows the group of each one.

The record: https://github.com/NotYourAverageAutomaton/j-lens/blob/b029a42/CLAIMS.md

The whole story: /jlens.md

## Continuous Cognition

An agent can't remember every conversation forever. Can it shrink the old ones down to a fixed budget, keep the decisions that matter, and never repeat a secret it was told to drop?

Status: no run is booked. The last one was on 2026-11-21; it doesn't count as evidence, and it looked bad.

Evidence coming: this lab's code and logs are being published; until they are, read these results as ours, without the files behind them yet.

We tried three policies for what to keep, 3 seeds each; all three failed. One fix did work: keeping decision lines whenever the summarizer's input gets cut passed the bar we'd written beforehand (162 of 170 decisions kept).

The whole story: /decay.md

## Minecraft body

Can a tiny "liquid" neural network steer a body in Minecraft, tick by tick, and keep learning while it plays, without backpropagation?

Status: test finished 2026-12-28. The liquid network showed no useful advantage over two rivals. A small liquid motor network, learning with a local three-factor rule (no backprop), steers a Minecraft body. Frozen, on new 8-waypoint courses it reached 96% of waypoints against 100% for a reference controller. Three limits: its paths were 1.66 times as long; resetting its memory at each waypoint did just as well, so there is no evidence yet that its memory helps; and at a planted 60-degree control twist, online learning recovered only 8 to 21% of its untwisted rate by 60,000 ticks in November (at 45 degrees it recovered well, 4 of 4). It is not connected to any language model yet. Code, simulation logs and the real-body run captures are in this repo up to the entry of 2026-11-13; the test of 2026-12-28 is not in it yet; one command, python3 captures/check_claims.py, recounts the real-body numbers. Open question: does the older, simpler rule bring a plain network back just as well? If it does, the liquid part is not what helps. No run for this is planned yet. Terrain waits until it is answered.

From the public repo (6 claims): all 6 with their code and logs public.

The record: https://github.com/NotYourAverageAutomaton/liquid-minecraft/blob/8d4cd71/README.md

The whole story: /minecraft.md

When we find out something here was wrong, the fix goes on /corrections.md. Older results and their receipts are in the lab notebook: /notebook.md

Text and figures are CC BY-NC-SA 4.0. If you want to use them commercially, ask us: nizbotlab@gmail.com. Full license: /LICENSE
