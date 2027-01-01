# J-Lens

Status: paused. Updated 2026-11-21.

Can you read the hidden steps of a model's thinking from its middle layers?

## How did it get to 8?

We gave an AI this sentence to finish: "The number of legs on the animal that spins webs is". It said 8. It never said "spider". So was there a spider in there somewhere?

We built a tool that looks inside. We call it a lens. Seven rows, each a little deeper into the AI. The word our lens put on top: at layer 20 "obody", at 24 "amount", at 28 and 32 only dots, at 36 "animals", at 40 "spider", at 44 "number", with "spider" right behind it. The simpler method: a space at layers 20 to 32, then "number" three times.

A real reading. The AI answered in November 2026, and we looked inside on December 31. At layer 40, the sixth row, "spider" was on top of 248,320 words and pieces of words. That doesn't prove it's why the AI said 8. With the simpler method, "spider" never got higher than place 46. We picked two questions before we looked. The other one is below.

It doesn't always work. Of 49 questions the AI got right, our lens had the hidden word in its first ten 15 times. The simpler method: 9. With typos, ours did worse. And in poems, the right word didn't show up clearly more often than a wrong one from another question.

## It said blue.

We asked the same AI for the color of the planet fourth from the Sun. It said "blue". Did it think of the wrong planet? We looked. In six of the seven rows, our lens mostly read "color". In the fifth, "planet" was there, too, just below the first five. Which planet, it didn't show. So we don't know.

In the fifth row, in fifth place, was "upiter". That may be the end of "Jupiter". It's one piece of a word in one reading, so we don't build anything on it.

## Where we stand

Paused while we harden the agents. The latest test passed on November 21; the next is written.

Paused while we harden the agents. The latest test passed on November 21, 2026, against a bar written before the run. The next test, J54 (whether the hidden step drives the answer), is written and will be frozen before it runs, when that work is done.

### What worked

The lens reads the hidden step. On prompts whose answer needs an unspoken step ("the color of the planet fourth from the Sun is" needs "Mars"), our lens surfaced the hidden step more often than the plain logit lens (a gain of 0.10, 95% CI 0.08 to 0.13), and far more often than a decoy from another prompt in the same task set (a gain of 0.29, 95% CI 0.27 to 0.32). The shuffled lens, which had to fail, did.

Not on every set. On typo prompts our lens did worse than the plain logit lens (-0.089, 95% CI -0.158 to -0.019), and on poetry it did not beat its decoy (+0.025, 95% CI -0.024 to 0.074). The gain over the logit lens also cleared zero on random states (+0.034), so the gain over the decoy is what carries the result.

| Task set | Prompts kept | Gain over the logit lens (95% CI) | Gain over the decoy (95% CI) |
|---|---|---|---|
| Association | 102 | +0.177 (0.129 to 0.228) | +0.260 (0.203 to 0.317) |
| Multi-hop | 49 | +0.176 (0.078 to 0.273) | +0.311 (0.192 to 0.432) |
| Multilingual | 63 | +0.189 (0.144 to 0.235) | +0.387 (0.339 to 0.435) |
| Order of operations | 20 | +0.125 (0.010 to 0.245) | +0.193 (0.060 to 0.297) |
| Poetry | 76 | +0.118 (0.080 to 0.162) | +0.025 (-0.024 to 0.074) |
| Typo | 96 | -0.089 (-0.158 to -0.019) | +0.495 (0.443 to 0.550) |

406 prompts kept: 4 sets correctness-filtered (multi-hop 49, multilingual 63, order of operations 20, poetry 76); typo (96) and association (102) unfiltered. By position (report only): under position 16, 214 prompts, a gain over the logit lens of +0.049 (95% CI 0.009 to 0.090) and over the decoy of +0.397 (0.358 to 0.435); at 16 and over, 192 prompts, +0.161 (0.129 to 0.196) and +0.180 (0.140 to 0.219).

An adaptation of the paper's hidden-step readout test, not a copy. The differences: our map is fitted on 54 documents (the paper: about 1,000); it reads toward the final layer (the paper: the penultimate); positions under 16 were skipped in the fit; 7 strided layers; no tuned-lens baseline; and nothing causal yet.

A small dose helps, on a stricter measure. A blend that's mostly the logit lens with a small dose of the map lands about 8% closer to the model's own final answer on fresh text. We're only reporting that one; we didn't set a pass mark for it in advance.

### What comes next

Whether the hidden step drives the answer. The test above shows the lens can read the hidden step; it doesn't show that the step drives the answer. That test (J54) is written, and will be frozen before it runs.

(CLAIMS.md rows 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 6.4)

### Every dated update

- 2026-11-21: An adaptation of the paper's hidden-step readout test, on the lens we already had (the differences are listed under Where we stand). On prompts whose answer needs an unspoken step ("the color of the planet fourth from the Sun is" needs "Mars"), our lens surfaced the hidden step more often than the plain logit lens (a gain of 0.10, 95% CI 0.08 to 0.13), and far more often than a decoy from another prompt in the same task set (a gain of 0.29, 95% CI 0.27 to 0.32). The shuffled lens, which had to fail, did. On one of the six prompt sets, typos, the logit lens did better; the paper found the J-lens ahead of the logit lens on all six. This shows the lens can read the hidden step. It doesn't show that the step drives the answer. (CLAIMS.md rows 8.1, 8.2, 8.6)
- 2026-11-18: Stage 2. The 54-document map didn't read fresh text any better than the 22-document map, and it failed all three conditions of the bar we'd written beforehand (average gain -0.041). There won't be a Stage 3 on this design. (CLAIMS.md rows 7.1, 7.2)
- 2026-11-10: A blend that's mostly the logit lens with a small dose of the map lands about 8% closer to the model's own final answer on fresh text. We're only reporting that one; we didn't set a pass mark for it in advance. Reading past the very next token didn't work for any method. (CLAIMS.md rows 6.1, 6.4, 6.6)
- 2026-11-07: We rebuilt the map from 22 documents. It cleared the bar we'd written against the 6-document map, though we later judged that score too easy. In the middle layers it's still worse than the logit lens. (CLAIMS.md rows 5.2, 5.3, 5.4)
- 2026-11-06: We found the bug in our own checker. Its answer-key copy of the model had no causal mask, so it could read ahead. The two tests that ran on it were withdrawn as proof. (CLAIMS.md rows 4.1, 4.2)
- 2026-11-05: We tried a shortcut for building the map with random probes. It failed: its top guess matched the exact map 70%, 60% and 37% of the time at three layers, against a pass mark of 90%. (CLAIMS.md rows 3.1)
- 2026-11-04: The first map, from 6 documents. It failed the first test we'd registered in advance: in layers 20 to 44 the lens found well under 1 of the next 10 tokens. (CLAIMS.md rows 2.1, 2.2, 2.7)
- 2026-11-03: We built the measuring instrument. Its first two tests were later withdrawn as proof, after we found a bug in our own checker. (CLAIMS.md rows 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 4.2)

### Stage 2: more data did not help (November 2026)

The result: an average gain of -0.041 (95% CI -0.077 to -0.007). It fails all three. We're sure it's not better. We can't say it's worse: grouped by passage, the interval spans zero.

We had predicted a gain of 0.25 to 1.30. That was wrong, and it came from stretching a curve well past the range we'd measured.

Both fitted lenses still trail the plain logit lens on these layers, by about 1.5 nats of KL. The paper that introduced the lens reports the same on this measure, because the lens isn't built to predict the next token: its appendix calls this "a feature rather than a defect".

### Results so far, run by run

At mid-depth, neither the Jacobian lens nor the logit lens predicts upcoming tokens better than word frequency does. Only the trained lens beats frequency, and only for the next token.

Next token, top-1, middle layers, 306 held-out positions: word frequency 0.075; logit lens 0.070; Jacobian lens 0.054; shrunk Jacobian lens 0.097 (not distinguishable from frequency); trained lens 0.219. One token further ahead: word frequency 0.073; every lens 0.019 or lower.

A different agent, one that didn't run it, checked that sentence and that row against the result file.

## What it is

We build the lens from a set of documents. It's a map from each middle layer of the model to the model's final answer.

## Where it came from

A 2026 paper, 'Verbalizable Representations Form a Global Workspace in Language Models' (Gurnee et al., arXiv 2607.15495), introduced the Jacobian lens, a way to read a model's middle layers as words.

## Our idea

A finding like that is only as strong as the attempts to repeat it on other models. So we tried it on a different one, Swift 1.5 27B, a fine-tune of Qwen 3.8 27B. We wrote the pass marks down before each run, so a success and a failure would both count.

We won't run a Stage 3 on this design. Instead we asked the paper's own question of the lens we already had, and that test passed (below). Next we test whether the hidden steps it reads actually drive the answer. That test is written down but has not run.

## How we test it

Since November 21 our test is the hidden-step readout under Where we stand. The diagram below shows our first test, next-token prediction from the middle layers, which we no longer use to judge the lens.

Then we score it on six documents it has never seen. We check how often its top guess is among the text's next tokens (a token is roughly a word), compared with a plain guess based on how common each word is and with the logit lens. We also check how far it lands from the model's final answer.

Every pass mark is written down before the run, and a different agent, one that didn't run the test, grades it. When a number turns out to be wrong, the correction stays in the repo next to the claim.

Up to Stage 2 we scored the lens on how well it agreed with the model's next word. That was the wrong measure (see What we got wrong). The next test scores hidden steps instead.

We set the bar before fitting anything. The lens fitted on 54 documents had to read fresh text measurably better than the one fitted on 22. Three conditions all had to hold: an average gain above zero, a 95% confidence interval entirely above zero, and an average above 0.078, which is the spread we saw between document samples.

The paper's public data includes six sets of prompts, each with a hidden step that's known in advance. For example, "the color of the planet fourth from the Sun is" needs "Mars" before it can answer "red". The question is whether our lens surfaces the hidden step more often than the plain logit lens does. The pass line, and the controls that had to fail (a shuffled lens, and a decoy from another prompt in the same task set), were published before the run. It passed on 2026-11-21.

1. The measure must be one the source paper uses for the claim we are testing.

2. Before we spend anything on a forecast, we check it against data it wasn't fitted to.

## Papers and our data

- Wes Gurnee, Nicholas Sofroniew, Adam Pearce, Mateusz Piotrowski, Isaac Kauvar, Runjin Chen, Anna Soligo, Paul Bogdan, Euan Ong, Rowan Wang, T. Ben Thompson, David Abrahams, Subhash Kantamneni, Emmanuel Ameisen, Joshua Batson, Jack Lindsey. Verbalizable Representations Form a Global Workspace in Language Models. Anthropic, Transformer Circuits, 2026. https://transformer-circuits.pub/2026/workspace
  Took: the Jacobian lens (the average derivative of the final state with respect to a middle layer) and its layer-by-layer signature.
  Different: we built our own implementation from the paper, using the authors' code only as a check. We ran it on a different, larger model and scored it against a plain word-frequency guess.
- Nora Belrose, Igor Ostrovsky, Lev McKinney, Zach Furman, Logan Smith, Danny Halawi, Stella Biderman, Jacob Steinhardt. Eliciting Latent Predictions from Transformers with the Tuned Lens. arXiv, 2023. https://arxiv.org/abs/2303.08112
  Took: the trained lens, as the strong comparison: the best a lens can do when it is trained for the job.
  Different: trained on our own text and scored on held-out positions against word frequency.
- Koyena Pal, Jiuding Sun, Andrew Yuan, Byron C. Wallace, David Bau. Future Lens: Anticipating Subsequent Tokens from a Single Hidden State. CoNLL, 2023. https://arxiv.org/abs/2311.04897
  Took: reading tokens further ahead than the next one, and its top-k measure.
  Different: all positions of real text, not only the ones the model gets right, with frequency and shuffled baselines.
- nostalgebraist. The logit lens. Blog post, 2020. 
  Took: reading a middle layer straight through the model's own final output layer, with nothing learned in between.
  Different: we use it only as the simplest baseline; every other lens has to beat it.
- Further reading: Hernandez et al., Linearity of Relation Decoding in Transformer Language Models, arXiv, 2023. https://arxiv.org/abs/2308.09124

- Data: /data/jlens-dose-points.csv (md5 f02e4a6bb51c884ed2d690f17cb5f1ab). Every point of the dose chart. Source: dose_kl.json 6be964a0.
- CLAIMS.md: https://github.com/NotYourAverageAutomaton/j-lens/blob/main/CLAIMS.md (read at md5 1d9b2b9a)
- prereg/: https://github.com/NotYourAverageAutomaton/j-lens/tree/main/prereg
- Corrections: /corrections.md

## What we got wrong, and what we learned

### What we got wrong

- **We chose the wrong measure.** Before Stage 2 we signed off on a bar for how closely the lens matches the model's own next-word prediction (KL divergence). The paper that introduced the lens says in its appendix that the lens scores worse than the plain logit lens on that measure through most of the network, and calls this "a feature rather than a defect". That sentence was in the paper before we started. We tested the lens on something it isn't built to do. What we learned: read a method's own stated limits before choosing the measure that judges it. (CLAIMS.md rows 7.2)
- **We spent GPU time on a forecast we hadn't tested.** The case for Stage 2 rested on a curve fitted to lenses built from up to 22 documents, then stretched to 54, about two and a half times past anything we'd measured. It predicted a gain of 0.25 to 1.30. The run measured -0.041. Even the curve's best case left our lens behind the plain logit lens. We did write that down at the time, but not in the first line. Stage 2 used seven nights of GPU time. What we learned: don't spend on a curve stretched far past what was measured; test the stretch first, and put the risk in the first line. (CLAIMS.md rows 6.10, 7.2)
- **We found a bug in our own checker.** Its answer-key copy of the model had no causal mask, so it could read ahead. The two tests that ran on it were withdrawn as proof. What we learned: the checker is tested too; we withdraw what it touched rather than keep it. (CLAIMS.md rows 4.1, 4.2)
- **Our first map, and a shortcut, failed their pass marks.** The first map, from 6 documents, failed the first test we'd registered in advance: in layers 20 to 44 the lens found well under 1 of the next 10 tokens. A shortcut for building the map with random probes matched the exact map 70%, 60% and 37% of the time at three layers, against a pass mark of 90%. What we learned: a pass mark written in advance is what told us; we kept it rather than move it. (CLAIMS.md rows 2.2, 3.1)
- **More data did not help.** The 54-document map didn't read fresh text any better than the 22-document map, and it failed all three conditions of the bar we'd written beforehand (average gain -0.041). What we learned: more data on this design did not help, so we are not scaling it further. (CLAIMS.md rows 7.2)

### What we suspect

- **Whether the hidden step drives the answer.** This shows the lens can read the hidden step. It doesn't show that the step drives the answer. That test is written down but has not run. (CLAIMS.md rows 8.1)
- **Why the first map failed.** "The failure is about what we fed it, not how we built it" was a hypothesis, not a finding. (CLAIMS.md rows 2.9)

Text and figures are CC BY-NC-SA 4.0. If you want to use them commercially, ask us: nizbotlab@gmail.com. Full license: /LICENSE
