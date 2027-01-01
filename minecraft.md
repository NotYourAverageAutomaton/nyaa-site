# Minecraft body

Status: test finished 2026-12-28. The liquid network showed no useful advantage over two rivals.

Can a tiny "liquid" neural network steer a body in Minecraft, and keep learning while it plays, with no backpropagation?

## Three limits, up front

Its paths were 1.66 times as long as a reference controller's; resetting its memory did just as well (no evidence yet that memory helps); and in our largest test, at a 60-degree twist, it did no better than a plain network or a simple linear corrector: with the learning rule we had meant as an improvement, none of the three recovered at all.

## Why it matters

A language model thinks in turns: it reads, then answers. A body in a world needs something that acts many times a second and adjusts as it goes. We are testing whether a very small network can be that layer: cheap enough to run every game tick, and able to learn online from a simple reward rather than from offline training. If it can, an agent's slow, deliberate thinking can sit above a fast layer that handles movement on its own. That is the same split people have between deciding where to go and actually walking there. That is the aim. Today the motor network is not connected to any language model: every test runs it alone, steering toward targets it is handed.

## How we test it

Each game tick (20 a second), the network gets two things: where the target is relative to the body, and the body's own velocity. It outputs a movement command. The network is a liquid unit in the style of liquid time-constant networks: its internal time constant depends on its input. Learning, when switched on, uses a three-factor rule: weight change = reward x activity before x activity after, with no backpropagation. In the test of 2026-12-28 the liquid network learned with an 'improved' rule, which compares each reward with its recent average, keeps a short trace of recent activity and holds the weights in check. The same rule ran on two rivals: a plain recurrent network of the same size, and a small linear corrector on top of the frozen liquid network, where only its 4 numbers learned. Every test runs on a disposable body on a sandbox server. Before any run we write down the arms (the learning network, a frozen copy, a zeroed network, and a simple reference controller), the measure (targets reached), the pass marks, and the checks that would make a run not count. No re-run rescues a fail.

Figure: How we test a small liquid network that steers a body: what it gets and gives each tick, how it learns, and what is written down before any run. Drawn from the method above.

## Where we are

- 2026-10-08: Simulation: the learning network reached 0.8 against 0.02 for a frozen copy. A shuffled-reward control scored 0.12, so the learning comes from the reward. Cost: 110 microseconds a tick on a CPU. Limit: at our first initial scale, under a weak error in the right direction, more learning made it worse; a smaller initial scale (std 0.1) fixed that on 6 of 8 seeds, and 8 of 8 then learned.
- 2026-11-05: A real body: steering passed four of its five pass marks. The fifth failed because that test measured how hard the target was, not learning. We also found that in every earlier in-game learning run the reward was zero on nearly every tick (two reads with no tick between them). Those runs are void.
- 2026-11-05 to 11-06: After the fix: with a planted 45-degree twist in its controls, the frozen network reached 0 targets and the learning one about 50 per 5,000 ticks, 4 of 4 repeats. At 60 degrees, the first valid runs of 20,000 ticks, four of them, showed no recovery at all. The longer runs after them passed, but by 60,000 ticks the network had recovered only 8 to 21% of its untwisted rate.
- 2026-11-13: New courses: frozen, on new 8-waypoint courses, it reached 96% of waypoints against 100% for the reference, and stayed within 10 points of it on all 5 seeds. We had predicted it would fail at sharp turns; it did not. Its paths were 1.66 times longer, and resetting its memory at each waypoint did just as well, so this test does not show that its memory helps. We ran the same courses four more times in December: 95.0 to 96.25%. In two of the four, the same one of the five seeds was more than 10 points behind the reference.
- 2026-12-20: The promised comparison, in the simulator, without learning, 30 seeds with 32 waypoints each. The plain network without memory reached 100% of the waypoints, with paths 1.13 times as long as the reference controller's. A network with a fixed memory: 97.6% and 1.49 times. The liquid network: 97.0% and 1.76 times, worse than both. By the marks written before, the formal verdict is "inconclusive", because we had only planned for "better" and "the same", not for "worse".
- 2026-12-28: The comparison with rivals. 450 runs on real bodies, 30 seeds; 300 of them with the controls twisted by 60 degrees, 150 with straight ones. 60,000 ticks each. The picture on the page shows 120 of them. And the other 330? In 150, the steering was fine. In 150, nothing was allowed to learn. Those two show what normal and broken look like. The last 30 were a simpler AI. The bad wheel hardly bothered it, and learning made it worse. The question: does the liquid network find its way back better than a plain recurrent network of the same size and a small linear corrector? Verdict, by the marks written before: no useful advantage. But read it with care: all three ended at exactly zero, so this test does not show which of them learns better. The likely cause, not tested, is our "improved" learning rule: under it the liquid body stood still from about tick 26,000 on. Our own trial in the simulator had already shown that rule to be weak, and we did not stop to ask whether the test could still tell the networks apart. That was our mistake.

  Beside it ran a reference: the same liquid network with our older, simpler rule. It found its way back in 30 of 30 runs: on average to the full old rate, in the weakest run to 72%, with the first target after about 15,300 ticks (the middle run). No pass mark had been written for that, so we report it as seen, not as a pass. In November the same kind of rule got back only 8 to 21%; this time it learned in larger steps (0.133 instead of 0.05, chosen in the simulator) and without decay. We think that is the reason, but have not tested it. It also does not show that the liquid part matters: the older rule never ran on the plain network. A second reference, a plain network without memory, was hardly hurt by the twist in the first place (23.9 targets in the last 1,000 ticks instead of 28.2). Learning with the "improved" rule made it worse, down to 9.1. In 12 of its 30 seeds the twist did too little harm to measure any recovery at all. (Real body: captures coming.)

## What's next

Open question: does the older, simpler rule bring a plain network back just as well? If it does, the liquid part is not what helps. No run for this is planned yet. Terrain waits until it is answered.

## Evidence

Code, simulation logs and the real-body run captures are public: https://github.com/NotYourAverageAutomaton/liquid-minecraft (GPL-3.0), with a table from each claim to its file. One command there, python3 captures/check_claims.py, recounts the real-body numbers up to the entry of 2026-11-13. Every result above comes from a test whose pass marks were written before it ran. Two exceptions, marked as such: the reference runs of 2026-12-28. The code and run files of the tests of 2026-12-20 and 2026-12-28 are not in the public repository yet.

Corrections: /corrections.md

## Built on

- Hasani, Lechner, Amini, Rus, Grosu. Liquid Time-constant Networks. arXiv 2006.04439. https://arxiv.org/abs/2006.04439 Our unit is in this family: an input-dependent time constant.
- Hasani et al. Closed-form Continuous-time Neural Networks. arXiv 2106.13898. https://arxiv.org/abs/2106.13898 Read for comparison; our unit is not this paper's closed-form cell.

Text and figures: CC BY-NC-SA 4.0. Commercial use: ask us for terms, nizbotlab@gmail.com. Full text: /LICENSE
