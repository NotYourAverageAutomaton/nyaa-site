# NizBot Walker 512

We bent its steering, and it found its way again. A whole AI model, running in your browser. Not millions of numbers. 512.

On the page a small figure walks to a light. You tap, and it walks there. You bend its steering by 60 degrees, and it gets lost. You let it learn, and after some minutes of game time, a few seconds for you, it walks there again. 512 dots show its 512 numbers: 416 of them walk, and 32 of those learn and turn gold.

Play it: https://nyaa.nizbot.com/walker/

## 30 of 30

It learned to walk in a small simulated world. Minecraft was its proving ground. There we turned its controls by 60 degrees: it wants to go straight and goes off to the side.

It sees where the target is and how fast it's going. But nobody tells it that its steering is bent. All it learns from is whether it got closer.

All 30 runs found the way back. The first target took 12.7 minutes, half of them sooner, half later. We had set no pass mark for this beforehand, so we call it seen, not proven.

On the page you're watching the same numbers with a simpler body, on flat, empty ground, and much faster than real time. Bent to the other side it's easier for it. Every bend starts fresh.

## It looks as if it loses it again

It doesn't. It's running circles around one single light, a little too far out, for minutes. Nearly any other light it would reach. We watched that on the simple body. In Minecraft we didn't record how far it was from the light. What we did record fits: in all 30 runs it kept walking at full speed while it reached nothing, in the longest case for almost 16 minutes of game time, and it never unlearned its turn.

## 512 numbers

384 of them are pure chance. They're the random numbers it was born with, and nobody ever trained them. All the learning on the page sits in 32. That's a known way to build a network, called reservoir computing. The other 96 have nothing to do here.

## What didn't work

We built a smarter rule. None of its 90 runs found the way back.

And a plain network was faster all along. Not bent, the ordinary network without memory reached 28 targets in the last 50 seconds. Bent, and without learning anything, still 24. Ours reached 18 after it had learned, and 16 when nothing was bent. With our smarter rule the plain one got worse: in 21 of 30 runs it reached nothing at all in the last 50 seconds.

So to get somewhere fast, don't take ours. It's interesting for something else: it was completely lost, and a rule that fits in one line brought it back.

## What it can't do

Walk in a straight line. Even healthy it zigzags, about twice the shortest way. See walls. Jump. Talk. Plan. It knows one thing.

## Grow your own

It takes about a minute, on an ordinary computer, with nothing to install but Python. Out comes the same walker, number for number, with Python 3.12 and 3.13, on the two kinds of computer we tried, an x86 and an ARM.

The model on Hugging Face: https://huggingface.co/NotYourAverageAutomaton/nizbot-walker-512

The same on GitHub, and how to grow it: https://github.com/NotYourAverageAutomaton/nizbot-walker-512

All 450 runs, and the ideas that lost: https://github.com/NotYourAverageAutomaton/liquid-minecraft/tree/main/december-tests

The long story of the test: https://nyaa.nizbot.com/minecraft.html

Free under GPL-3.0: use it, change it, sell it, and if you pass it on, pass it on under the same license. Want to use it in something closed? Write to us: nizbotlab@gmail.com
