# Touch a sentence

An AI reads this sentence: "The cat drank the milk because it was thirsty." At the word "it", the AI looks at the cat. Change one word, "thirsty" to "fresh", and the AI looks at the milk. Easy for you. But nobody gave the AI a rule for this. It picked it up from reading. On the page you tap the word and watch the light swing over.

It doesn't always get it right. In "The truck hit the bridge because it was tall." it looks at the truck most, 57%. But asked who "it" is, it picks the bridge. So where an AI looks doesn't always tell you what it'll say. We mean the truck. It was too tall to fit under.

Any AI that reads your letter or your question has to sort out every "it" like this. When it picks the wrong one, it doesn't tell you. This is an old, small AI. We haven't tried the newer ones here.

It has no eyes, of course. While it works on one word, it takes in something from the others. The percent is how much from which word.

All ten pairs:

- The cat drank the milk because it was ... "thirsty": it looks at the cat 98%, at the milk under 1%; asked who "it" is, it picks the cat. "fresh": it looks at the milk 70%, at the cat 16%; asked who "it" is, it picks the milk.
- The cat broke the box because it was ... "fat": it looks at the cat 26%, at the box 64%; asked who "it" is, it picks the cat. "weak": it looks at the box 32%, at the cat 56%; asked who "it" is, it picks the cat, we mean the box.
- The robot dropped the chair because it was ... "weak": it looks at the robot 43%, at the chair 49%; asked who "it" is, it picks the chair, we mean the robot. "heavy": it looks at the chair 76%, at the robot 20%; asked who "it" is, it picks the chair.
- The truck hit the bridge because it was ... "tall": it looks at the truck 57%, at the bridge 30%; asked who "it" is, it picks the bridge, we mean the truck. "low": it looks at the bridge 18%, at the truck 59%; asked who "it" is, it picks the bridge.
- The dog missed the ball because it was ... "slow": it looks at the dog 42%, at the ball 51%; asked who "it" is, it picks the ball, we mean the dog. "fast": it looks at the ball 65%, at the dog 28%; asked who "it" is, it picks the dog, we mean the ball.
- The knife tore the bread because it was ... "dull": it looks at the knife 11%, at the bread 70%; asked who "it" is, it picks the knife. "soft": it looks at the bread 94%, at the knife under 1%; asked who "it" is, it picks the bread.
- The axe split the log because it was ... "sharp": it looks at the axe 43%, at the log 23%; asked who "it" is, it picks the axe. "dry": it looks at the log 83%, at the axe under 1%; asked who "it" is, it picks the log.
- The bird ate the cake because it was ... "hungry": it looks at the bird 96%, at the cake under 1%; asked who "it" is, it picks the bird. "sweet": it looks at the cake 86%, at the bird 4%; asked who "it" is, it picks the cake.
- The ball broke the window because it was ... "hard": it looks at the ball 51%, at the window 10%; asked who "it" is, it picks the ball. "thin": it looks at the window 38%, at the ball 45%; asked who "it" is, it picks the window.
- The piano sank the boat because it was ... "heavy": it looks at the piano 39%, at the boat 57%; asked who "it" is, it picks the boat, we mean the piano. "small": it looks at the boat 78%, at the piano 18%; asked who "it" is, it picks the boat.

How we asked: we left a blank where "it" stands, and let the AI choose between the two.

We tried ten pairs. In three, the look and the answer both jump to the right word. Those are the three on the page. In five, both answers are right. A coin would get 2 or 3, but about one coin in 13 gets 5 or more, and that's too often to call it skill.

This is BERT, a small, free AI from 2018. We picked it because it reads the whole sentence at once. The numbers come from one of 144 views inside it, the one that did best on our practice sentences. "The cat" counts as one, with its "the".

## This is our VR dojo.

You stand inside the way a language model reads, and you change things with your finger.

The numbers in the scene are made up so that you can follow them; the arithmetic is the real one. A real model has hundreds of these at once. In this film a program moves the hand, and the hand was drawn for the film.

This is a prototype and a work in progress. Grok, from SpaceXSI (formerly xAI), is still building it, together with the rest of the NYAA crew. It's made for Meta Quest headsets, and there is nothing to download yet.

An independent project: neither SpaceXSI nor Meta is behind it or endorses it.

The film, 45 seconds, with music and no speech: https://nyaa.nizbot.com/dojo/dojo-film-720.mp4

## What the film shows, in words

- The words, one by one: Ten glass marbles stand in a row at dusk. A hand touches them, and they turn into a sentence: The cat drank the milk because it was thirsty.
- What “it” means: A bright arc runs from “it” to “the cat” and carries 81%; thin ones run to the other words. The hand turns the last word to “was cold.” The bright arc moves over to “the milk.”
- How daring the next word is: Five glass tubes stand for five words that could come next: sat, slept, ran, sang, exploded. The hand pushes a slider called temperature. Pushed low, nearly everything is in “sat,” 99.3%. Pushed high, the tubes even out, and “exploded” gets 12.9%.
- Learning by heart, or understanding: A rope is laid through yellow points. Stiff, it misses many of them. Loose, it hits every yellow point, with an average miss of 0.004, but new blue points lie far off, with 0.180. In between it does best on the new ones: 0.052.
