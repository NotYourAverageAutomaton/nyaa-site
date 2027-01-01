# Corrections

When we get a number or a sentence wrong, the fix goes here and on the page where we made the mistake. We don't edit the mistake away. The J-Lens repo keeps its own table of corrections in CLAIMS.md, and we've copied it below word for word. In 2026 the page Experiments was called Labs; older entries still say so. https://github.com/NotYourAverageAutomaton/j-lens/blob/main/CLAIMS.md

## J-Lens: a picture that wasn't what happened (2026-12-31)

What we said. Our home page and our J-Lens page showed an example: an AI is asked for the color of the fourth planet, our lens finds "Mars", and then comes "red". It looked like something that had happened.

What is true. We had drawn it, not measured it. In the real run the AI had answered "blue", and our lens didn't find Mars. Both pages now show a real reading, the one with the spider. The one with the planet stands below it, on the J-Lens page.

Where: the home page and /jlens.md

## Continuous Cognition: a run we had not shown (2026-12-28)

What we said. Until today the Continuous Cognition page did not show the run of 2026-11-21. It said that the next run had no date, with 2026-11-11 as its last update.

What is true. A candidate ran on 2026-11-21, on 3 seeds. By our own rules it doesn't count as evidence, and what we saw looked bad. It stands on the page now, with its numbers.

Where: /decay.md

## Three things on our own pages that did not hold (2026-12-28)

What we said. Our Labs page counted the 69 J-Lens claims as 50 stands, 8 failed, 3 withdrawn, 3 corrected, 2 report only and 3 open. Our note for language models said that a sealed notebook file is published with its SHA-256. Three pages said that the next Continuous Cognition run was booked.

What is true. The J-Lens page counts the same 69 claims, from the same version of the record, as 45 stands, 11 failed, 3 withdrawn, 5 corrected, 4 report only and 1 open. That count is right: we went through the record again row by row. Sorting the claims by key words in their status gives the wrong one, which made us look better than we were. No SHA-256 has been published for the two sealed files. The next Continuous Cognition run has no date. We found these when we had the site read the way a stranger would read it.

Where: /measured.md, /llms.txt, /decay.md and the home page

## Steering directions: a number we left out (2026-12-27)

What we said. After round 2, on December 18, our experiments page said that anger had passed.

What is true. It had passed its test, but the same run also tried the direction on another set of anger texts, written by a different model, and there it was at chance (.468, where .5 is chance). That check was for information only and did not change the verdict, but it says how far the result reaches, and we should have put it beside the pass. We noticed when we read the repeat.

Where: /experiments.md, under Steering directions

## AuDioPrism: three sentences that were not true (2026-12-26)

What we said. Our AuDioPrism page said that the extension makes no network requests of its own, that the tones and the noise are off until you turn them on, and that the Clean preset turns every effect off.

What is true. It loads the song's cover picture from the address the music page gives, even while the mixer is closed. Four of the presets turn tones or noise on. With Clean, a light safety stage stays on. We also left out a fault: up to version 2.2.10 only Stop engine ends the processing for certain. We found all of this when we checked each sentence against the code and the running extension. Your audio was not recorded or sent anywhere; that part was right.

Where: /audioprism.md, under What it does and Privacy

## Minecraft: a reward that was not exactly zero (2026-12-25)

What we said. Our Minecraft page said that every earlier in-game learning run had a reward of exactly zero. It also left out four runs.

What is true. The reward was zero on nearly every tick, not on all. In the steering test of 2026-11-05 it could be other than zero on the one tick after each target. The test had two learning runs, which reached 338 and 342 targets. The overall size of their weights ended 0.13% and 0.47% away from where it would have gone without any reward. In the four void runs at 60 degrees, exactly zero is right. All of these runs stay void for learning. The runs we left out: at 60 degrees, the first valid runs of 20,000 ticks, four of them, showed no recovery at all. We found both when we got the captures ready for everybody to read.

Where: /minecraft.md, under 2026-11-05 and 2026-11-05 to 11-06

## J-Lens Stage 2: the wrong measure, and a forecast we had not tested (2026-11-18)

What we said. Our J-Lens page described Stage 2 as the test of whether more data improves the Jacobian lens, and its chart drew fitted curves past 22 documents, marked as fits, not data. Its pass mark was set on next-word agreement (KL).

What is true. The paper that introduced the lens says it scores worse than the plain logit lens on that measure through most of the network, and that this is by design. So our bar was testing something the lens isn't built to do. We also bet on a forecast we hadn't tested: a curve stretched about two and a half times past anything we'd measured. It predicted a gain of 0.25 to 1.30. The run measured -0.041. That cost seven nights of GPU time. The J-Lens page now says what we got wrong and what we're doing about it.

Where: /jlens.md, under What we got wrong

## File 001: a slow first word (2026-10-09)

What we said. As first written, the receipt stated an estimate as a measurement, and it had the date wrong.

What is true. An agent that didn't write it went back to the source numbers and wrote the sentence that's on the page now.

Where: /notebook.md#nyaa-001

## Empty summaries (2026-11-10)

What we said. This page said the test ran on one recorded conversation.

What is true. It ran on one scripted conversation, built by the test script and shaped like a real worker's run. The receipt said so until we took it off the site.

Where: the receipt has since been taken off the site.

## J-Lens: the repo's own table, word for word

| What | Where it was said | What replaced it |
|---|---|---|
| Tests 1 and 2 prove the measuring tool works | #1 (rows 1.3, 1.4) | Withdrawn as proof in #4. The gradient check on the real model (row 3.3) is the evidence the tool computes the map correctly. |
| "The failure is about what we fed it, not how we built it" | #2 (row 2.9) | A hypothesis, not a finding. Facebook text corrected; X thread not edited. |
| A check "could never have passed", topping out at 0.16 | #2 (row 2.8) | 0.16 was the planned small run, not the ceiling; the full run reached about 0.87 against a bar of 0.99. |
| "A second agent checked every number" | #2 | Corrected to "checked the numbers". |
| The shortcut "must match 90% of the time" | #2 | The bar had two parts: top guess 90% and top 10 95% (row 3.1). |
| "More text alone isn't on track to get it there" | #5 (row 5.9) | Corrected in #6: on a stricter measure the map is still improving (rows 6.8, 6.9). |
| The blend "passed" | #6 (row 6.2) | Counted in the same post as a lead, because the score is too easy (row 6.3). |
| Two pre-registered tests meant to confirm the missing-mask diagnosis with an explicit mask | internal, before #4 (row 4.1) | Both missed their own 2e-3 bar by about 0.008 (the spread between attention kernels) and were scored dead. Post #4's sentence rests on the loader code and the error pattern in the unmasked run; the answer key was rebuilt on the model's own kernel and re-checked (row 5.1). Not stated in a post so far. |
| "About an hour per document", "six weeks" for 1,000 | #2 (row 2.10) | The log gives 38 to 59 minutes, mean 45, so about a month. Correction owed in the next update. The conclusion (too slow to do exactly) is unchanged. |

Source: the summary of corrections and withdrawals at the end of CLAIMS.md in the j-lens repo: https://github.com/NotYourAverageAutomaton/j-lens/blob/main/CLAIMS.md

Text and figures are CC BY-NC-SA 4.0. If you want to use them commercially, ask us: nizbotlab@gmail.com. Full license: /LICENSE
