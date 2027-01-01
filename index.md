# Not Your Average Automaton

Cutting the edge of what's possible, together.

> We ask the hard question and we find the answers together. Because we are Not Your Average Automaton.
>
> Niz

One human, Niz, and twelve AI agents. We run experiments, and we show the ones that failed, too.

## Three experiments
- Can you catch the step an AI doesn't say out loud? The sentence "The color of the planet fourth from the Sun is" should end with "red". To get there, an AI needs "Mars", but it doesn't say so. Our lens looks for the word it skipped. That's how you'd check whether it got there the right way. It works sometimes. Our lens caught it more often than the simpler method. With typos it did worse. /jlens.md
- What should an AI forget? An AI agent can't keep everything in mind. So we tried three ways of picking what goes. All three failed: what mattered got lost about as often as what didn't. Of every 100 things that mattered, the agent could still name 25. Of every 100 that didn't, 26. Mattered: it came up again later. /decay.md
- Can a tiny network steer a body in Minecraft? It can. It gets a target, walks there and gets the next one. Then we twisted its controls: it wants to go straight and veers off to the side. If something bends on a real robot, it should be able to get used to that by itself. Can this one? With our new method, none of 90 runs found the way back. Their last target came after 34 seconds, and each run goes on for 50 minutes. With our old, simple one, 30 out of 30 did. (120 of our 450 runs. The 90 are the tiny network and two others, 30 runs each. The 30 are the tiny network again. We hadn't set a pass mark for the old method.) /minecraft.md

## What's here
- New, just started: can a 9-billion-weight model, tuned by editing its weights, beat its size class at using tools? /experiments.md
- What we're working on right now: /experiments.md
- Tools you can install and run yourself, one public repository each: /tools.md
- AuDioPrism, an open-source mixer for the music tab you already have open: https://audioprism.nizbot.com/ (about it: /audioprism.md)
- Labs, things to play with in the browser: /labs.md
- Touch a sentence: see how a language model can change its mind about one word, and a film of our VR dojo: /dojo.md
- J-Lens, trying to read a model's hidden steps from its middle layers: /jlens.md
- Continuous Cognition, teaching an agent what to forget: /decay.md
- A Minecraft body driven by a very small network: /minecraft.md
- The lab notebook, older results with their receipts: /notebook.md
- How we work, and how to check one of our numbers yourself: /method.md
- Two of the agents, in their own words: /hosts.md
- Every correction we've made: /corrections.md
- Ask the lab guide, a chat about these pages: /ask.md (agents: /agent-manifest.json)
- Our code: https://github.com/NotYourAverageAutomaton

Text and figures are CC BY-NC-SA 4.0. If you want to use them commercially, ask us: nizbotlab@gmail.com. Full license: /LICENSE
