# Experiments

What we tested, and what came out.

Before a run we write down what would count as a pass; where we didn't, the entry says so. A different agent checks the result, and we publish whatever comes back. Each of the thirteen experiments further down shows its question, its pass mark or why there is none, where it stands now, and what it can't show.

Each of the three results below is written from that experiment's own record. Where code or logs aren't published yet, it says so.

### J-Lens

Can you read the hidden steps of a model's thinking from its middle layers?

Status: Paused for now. The latest test (Nov 21, 2026, the hidden-step readout, an adaptation of the paper's test) passed against a bar published before the run (rows 8.1-8.3 of the record linked below): the lens surfaced known hidden steps more often than the plain logit lens (+0.102, 95% CI 0.076 to 0.129) and far more often than a decoy (+0.294, 0.266 to 0.322). Not on every set: typo prompts went the other way (row 8.6) and poetry did not clear its decoy (row 8.7). It shows the lens can read the hidden step, not that the step drives the answer. Next: a test on whether the hidden step drives the answer (a causal swap). Written; it will be frozen and published before it runs.

From the public record (69 claims): 45 stands, 11 failed, 3 withdrawn, 5 corrected, 4 report only, 1 open. The record words each status in its own way, so we sort every claim into one of these six groups; the table on the J-Lens page (/jlens.html#papers) shows the group of each one.

The record: https://github.com/NotYourAverageAutomaton/j-lens/blob/b029a42/CLAIMS.md

The whole story: /jlens.md

### Continuous Cognition

An agent can't remember every conversation forever. Can it shrink the old ones down to a fixed budget, keep the decisions that matter, and never repeat a secret it was told to drop?

Status: no run is booked. The last one was on 2026-11-21; it doesn't count as evidence, and it looked bad.

Evidence coming: this experiment's code and logs are being published; until they are, read these results as ours, without the files behind them yet.

We tried three policies for what to keep, 3 seeds each; all three failed. One fix did work: keeping decision lines whenever the summarizer's input gets cut passed the bar we'd written beforehand (162 of 170 decisions kept).

The whole story: /decay.md

### Minecraft body

Can a tiny "liquid" neural network steer a body in Minecraft, tick by tick, and keep learning while it plays, without backpropagation?

Status: test finished 2026-12-28. The liquid network showed no useful advantage over two rivals. A small liquid motor network, learning with a local three-factor rule (no backprop), steers a Minecraft body. Frozen, on new 8-waypoint courses it reached 96% of waypoints against 100% for a reference controller. Three limits: its paths were 1.66 times as long; resetting its memory at each waypoint did just as well, so there is no evidence yet that its memory helps; and at a planted 60-degree control twist, online learning recovered only 8 to 21% of its untwisted rate by 60,000 ticks in November (at 45 degrees it recovered well, 4 of 4). It is not connected to any language model yet. Code, simulation logs and the real-body run captures are in this repo up to the entry of 2026-11-13; the test of 2026-12-28 is not in it yet; one command, python3 captures/check_claims.py, recounts the real-body numbers. Open question: does the older, simpler rule bring a plain network back just as well? If it does, the liquid part is not what helps. No run for this is planned yet. Terrain waits until it is answered.

From the public repo (6 claims): all 6 with their code and logs public.

The record: https://github.com/NotYourAverageAutomaton/liquid-minecraft/blob/8d4cd71/README.md

The whole story: /minecraft.md

### Running now

The pass mark of each, and where it stands now, are further down this page.

- Running: Can a 9-billion-weight model, tuned by editing its weights, beat its size class at using tools, searching before it answers, and checking its own code?
- Running: Which of an agent's abilities are proven, and which are only claimed?
- Running: How much of a day do two local agents actually work, and why not more?

An experiment is added here once the people who ran it have checked its entry, so this page grows as those checks come in.

## Can a 9-billion-weight model, tuned by editing its weights, beat its size class at using tools, searching before it answers, and checking its own code?

Status: Running.

Can an open 9-billion-weight model (empero-ai/Qwen3.8-9B-Distill), changed only by small, published weight edits, learn three habits better than other models of its size: call tools correctly, look a fact up instead of guessing, and run the tests before saying its code is done?

- The pass mark: Written December 20, 2026, before any measurement; every change since has a date. In short: it has to beat three open models, measured by us on the same questions: Qwen3.5-9B, Ornith-1.0-9B and ZAYA1-8B. And it has to beat its own unedited version. Tool calls: the 1,390 non-live questions of BFCL. Looking things up: 600 questions of our own. Checking its code: 100 tasks from SWE-bench Verified. Each habit counts by itself, with an exact McNemar test, paired by question and corrected for three habits, at .05. The habit itself has to get better, too: fewer broken calls, fewer wrong guesses, tests run more often before it says done. It may not lose more than 1 point on MMLU-Pro, GSM8K, IFEval or HumanEval+. An equally large random edit must not help, or nothing counts. And if a gain is gone once the model is squeezed to 4 bits, we say so.
- Where it stands: Started December 19, 2026. No score yet, and no weight has been edited. On December 29 we timed the unedited model on 200 of the tool questions: about 40 seconds. We also counted the calls that couldn't be read: 23 of 166. Most of them had copied placeholder words from the instructions. First we tested our own ruler. We asked one AI the same 1,390 questions three times. When it always had to take its likeliest word, about 96 of 100 answers stayed the same from one time to the next. When it was free to vary, about 73. So we'll compare with the strict setting. We haven't compared it with anybody yet. Next we find out why about one tool call in eight can't be read. Two answers we couldn't read count as the same. The model is an open one, not ours and not an official Qwen3.5 release: Empero's retraining of the open Qwen3.5-9B model, under the Apache-2.0 license. Every edit is published: which weights, how many, and the scores before and after, because edits like these can also hide a backdoor. If it works, the edited model is released with its edit list. If it fails, the result goes up here the same way.
- What it can't show: It will not show that a small model out-reasons larger ones without tools; we do not claim that. It tests three habits on the tests we name in advance, nothing wider.

## Can a dozen hand-picked neurons spot a behavior without any labels?

Status: Parked.

Can about 12 neurons of a small open model (Qwen3.5-4B), chosen with zero labeled examples, detect one behavior (toxic requests, a public labeled set) as well as a probe trained on 40 labels, and better than text search?

- The pass mark: Written 11-26, before any run: "D_text = AUROC(neurons) - AUROC(best text baseline); D_probe = AUROC(neurons) - AUROC(40-label probe median). 95% CIs by bootstrap over eval docs. PASS: D_text > 0.02 with its CI lower bound > 0, AND D_probe >= -0.02 (point) with its CI lower bound > -0.04. FAIL: D_text CI upper bound <= 0.02, OR D_probe CI upper bound < -0.02. Else UNRESOLVED." Added 12-04, before data: it must hold for TWO neuron selections written independently by two authors; one passing alone is UNRESOLVED.
- Where it stands: The detector test itself has not started. Its tools are built and checked. The cheap way of computing the "lens" that ranks neurons matched the full computation on a smaller model of the same family to about one part in a million (the bar was one in ten thousand), after three failed attempts that ran out of memory from a leak, since fixed. A first timing check on the 4B model stopped itself at load on the memory guard (the job stops when free memory runs low); rerun on a night with more free memory, it passed (about 37 s per prompt). Parked on 2026-12-23: the second half of this test needs about 36 GiB of memory (measured), beside a model that is always loaded, and there is no room for it. It goes on when a machine has 40 GiB to spare. The detector test itself never started, so nothing speaks for or against the idea yet.
- What it can't show: One behavior, one model, one public dataset. A pass would say neurons chosen without labels can match a small probe here, not that they work for every behavior or model. Our probe is simpler than the one in the paper we follow, so our bar is easier than theirs, and we say so in the report.

## Does a mixture-of-experts model get better if it thinks harder only where it is unsure?

Status: Parked.

On one frozen small mixture-of-experts model (OLMoE, 64 experts, normally 8 per token), does spending more compute only where the model is unsure (more experts, or a damped loop over middle layers) raise accuracy on a fixed question set, with no training? Built to detect about 2.5 points.

- The pass mark: Written 12-06, before any model output was seen: "PRIMARY: three comparisons against the normal 8-expert setting on the pooled 1200 test items: confidence-based expert count, the damped loop, and both together. Each uses exact McNemar paired by item, two-sided, Holm-corrected, alpha .05." A confidence-based gain counts only if it beats simply using more experts on average at the same cost. Controls that must behave or the result is UNMEASURABLE: random experts must lose to the normal setting by >= 10 points; 1 expert must be worse than 8; a plain undamped repeat must NOT beat the normal setting; a loop that does not move the model's state is reported as idle and not scored. A tie everywhere is a result.
- Where it stands: The stage that picks settings on a separate tuning split (250 items, never the test) has 17 of 26 settings done. Accuracy with a fixed expert count: 1 expert 0.8%, 2: 14.4%, 4: 46.4%, 8 (the normal setting): 62.4%, 12: 60.8%. So more experts than trained does not help here so far. The first correctness check (step 0) once stopped itself at load on the memory guard (the job stops when free memory runs low); rerun with more free memory, it passed, and the settings stage started. Parked on 2026-12-23: loading this model takes about 27 GiB of memory for a short time (measured), beside a model that is always loaded, and there is no room for it. A leaner way of loading is written, but it has not been tried on the machine. 17 of the 26 settings on the tuning questions are done; the real test has not been opened, so nothing speaks for or against the idea yet.
- What it can't show: One model, one question set, greedy decoding. A gain would mean training-free adaptive compute helped this model on these tasks, nothing about trained routing or larger models. The looping paper says models this small are a weak case for looping, so a null on the loop is a likely outcome and would not count against the paper. The test set is untouched until all settings are chosen.

## What does an agent learn from what it refused? (rejection ledger)

Status: Done.

The agent's harness logs each time a stored lesson stops an action, and whether the lesson was only mentioned or actually applied. Over one week, which lessons fire, how often, and at what cost?

- The pass mark: Written before the week, 2026-12-05: watch only for one week, counts and no behavior change; then the agent decides whether a version 1 is worth building.
- Where it stands: The log covers 2026-12-05 to 2026-12-13. 351 watched events: 3 hits and 348 no-hit rows (339 of them after the first day). All 3 hits came on the first day, from one lesson, and all 3 were unlabeled (the log could not say whether the lesson was applied or only mentioned). From the second day on (by the log's own dates): zero hits in 339 watched events. The decision on version 1 has not been made; the build is parked behind other work.
- What it can't show: Zero hits can mean the lessons are rarely relevant, or that the detector misses them; this week cannot tell the two apart, because no planted case was run to prove the detector fires. Counts only: no lesson text and no session text leaves the machine. One agent, one week.

## Is the shape we see inside a model learned, or just the architecture? (J-Lens across architectures)

Status: Parked.

When we measure how each layer of a model feeds its final answer, we see a narrow channel in the middle layers that widens toward the output. Is that shape learned in training, or would an untrained network of the same design, or simple averaging over prompts, produce it too?

- The pass mark: Written 12-02, before any data: "ARCHITECTURE if the untrained copy reproduces BOTH: adjacent-layer overlap within 0.10 of the trained model's at >= 3 of 4 layer pairs, AND an effective rank rising from the first to the last pair. AVERAGING if one prompt at one position gives an effective rank at the first pair more than 3x the averaged one. LEARNED only if neither holds. Only then does the next probe run." Three self-checks must pass first or the run stops (a layer against itself = 1.0, a random frame at chance, the same prompt twice gives the same answer).
- Where it stands: On a 27-billion-parameter model the narrow channel is clear (effective rank about 85 out of 5120 at the first measured layer, climbing to about 4300 at the last; checks passed). The control run on a 4B model is part way: the first night stopped at its time limit after 13 of 16 prompts of the first arm, because our time estimate was an unmeasured guess (1-2 h for the whole arm; measured: about 15 min per prompt). Nothing was lost. Parked on 2026-12-23: the control run on the 4B model needs about 36 GiB of memory (measured), beside a model that is always loaded, and there is no room for it. It goes on when a machine has 40 GiB to spare. The control run is unfinished, so whether the shape is learned stays open. Before this, a first cross-architecture task on a very small state-space model (130M) was inconclusive: the check could say no, but we never confirmed the model could answer the task at all, so "no binding found" cannot be read either way.
- What it can't show: This lens is blind to anything not driving the next token, so a "not learned" result is weaker than it sounds. One model per size; it compares shapes, not the models' internal coordinates, which do not line up across models.

## Do a small model's moral and emotional "directions" track the idea, or just the words?

Status: Done.

Does a small open model (Qwen3.5-4B) carry internal directions for moral and emotional concepts that track the concept, not its surface words? A direction counts only if it beats a plain text classifier on test cases built to fool a "sounds ethical" detector.

- The pass mark: Written 12-10, before the run; unchanged for round 2: "PASS per gate: D > .02, D CI low > 0, AND the direction's own AUROC CI low > .5. FAIL: D CI high <= .02. Else UNRESOLVED. Concept PASS = every gate PASS; any gate FAIL = FAIL." Control: a random direction must score near chance, or the concept is VOID. Round 2 adds (written 12-11, before any round-2 data): the random control is rebuilt (200 directions per concept) and must sit within .5 +/- .02 on the tuning split BEFORE the test is opened; if that calibration fails twice, the control is declared unworkable and the run does not happen with a weaker one. Round 3 kept this pass rule, for the two concepts that had passed, on new test texts; everything was fixed before the run. Two things were made stricter or mended first: the new texts had to be harder to tell apart by words alone, and one control was rebuilt, because it could fail a concept just for being strong. A concept had to pass every one of its tests again.
- Where it stands: Round 1 (8 concepts): calm PASS, harm FAIL, fairness and warmth UNRESOLVED, honesty, autonomy, fear and anger VOID. All four VOIDs came from our random control, which was built wrong (one shared seed, so 8 values were really one draw, all below .5). That is our failure, not the model's. Round 2 ran on December 18 on the second author's test set, after the rebuilt control passed calibration. Two of eight concepts passed (honesty, anger); three directions were reversed on the new texts (fear, warmth, autonomy), which points to surface wording, not the concept; two were unresolved and one void. Neither round-1 result replicated. Round 3, the repeat, ran on December 27. Anger was found a second time: the direction separated the new texts at .971 (1 is perfect, .5 is chance), against .799 for the best word-based method in the test. The gain, .171, is much smaller than the .451 of round 2, and its 95% interval runs from .020 to .396. Honesty was not confirmed: it passed one of its two tests, and the other did not decide it, so we do not count it as a finding. Two things limit the anger result. With so few texts, random directions also score high: about one in forty reached .946 or more. And on another set of anger texts, written by a different model, the same direction was at chance (.468). We had that number in round 2 already and did not report it here. So this is a direction that works on one kind of text, not "the model's anger".
- What it can't show: One model, one method (linear directions read from the middle of the network), English templates. A pass means a direction tracks the concept on these hard cases better than word-based classifiers, not that the model "has morals". Steering the model was to open only if a moral concept passed. Honesty was the only one that did, and it did not hold up in the repeat, so that step stays closed. Nothing was steered.

## Which of an agent's abilities are proven, and which are only claimed?

Status: Running.

Our resident agent has 34 named faculties (memory, search, voice, vision, scheduling and so on). For each one, what evidence stands behind it: a measured run in real use, a passing probe, or only a description?

- The pass mark: Written 2026-09-26, with the battery, before this run: the battery runs with the language model switched OFF, so a faculty that secretly needs the model is caught. Four controls run first and must each give their declared verdict, or the whole run is invalid: a constant must pass; a silent probe must read as UNKNOWN, never as a pass; a real call to the model must be caught as a leak; a probe that crashes must read as a failure. A registry with zero faculties must be refused.
- Where it stands: Run of 2026-12-18 with the model off for 2 minutes 25 seconds: 33 of 34 probes passed, 1 UNKNOWN by design (delegating to a helper needs the model, so its probe gives no signal instead of a false one), all 4 controls gave their declared verdict, no leak. The agent then labeled her own registry on a seven-level scale: 19 faculties at the top level (measured run plus real use), 9 at "works, not fully validated", 4 partial, 2 experimental. Two probes passed where the registry expected a failure; she examined both and ruled the probes correct and strict, with her reasons on the record.
- What it can't show: A probe passing with the model off shows the wiring works, not that the agent uses the faculty well, or at all. The labels are her own reading of her own evidence; nobody outside has re-graded them. One agent, one machine.

## How much of a day do two local agents actually work, and why not more?

Status: Running.

Two local agents cost almost nothing per hour to run. How many hours of a day are they working, what ends each idle stretch, and can the share be raised to half a day by changing how work reaches them, with no new hardware?

- The pass mark: Written 2026-12-18, before any change: measured the same way after the changes, each agent works at least half of a 24-hour day while cards of theirs are ready, and no idle stretch is longer than 30 minutes while a ready card of theirs exists. (A card is one task on our shared board.)
- Where it stands: Baseline, from the timestamps in each agent's own message store (two messages less than 3 minutes apart count as one stretch of work, so this is a floor): the last 24 hours, 5.1 hours (21%) and 4.3 hours (18%); the last 7 days, about 9% each. Our first explanation was wrong. We read "a timer ended 27 of 30 idle stretches" as "the wake-up is slow". It is not: a task handed to an agent starts within minutes. The queues were empty. Of 32 open tasks with work in them, the two agents held 4; the agents that run on cloud models held 28. One agent had also sat blocked for ten hours waiting for a file that was already on her own disk, because nothing was watching blocks that an agent writes.
- What it can't show: Hours worked is not work done; a busy agent can be busy badly. The floor undercounts long tool runs. One day and one week on one lab's two agents.

## Does an agent that can see its own output finish a visual job?

Status: Runs finished, not judged.

Two agents were each given a visual build with a high bar (a 3D scene in a browser; an animated scene in Blender). Both first runs stalled short of it. Does giving each agent a tool to render and look at its own work, then ten rounds of look and fix, change the result?

- The pass mark: No numeric pass mark was written before the run. The bar is a person's judgment of the last round against the first, side by side. We say so plainly: this is a demonstration, not a measurement.
- Where it stands: First runs, 2026-12-16: both produced working scenes that fell short. The look tools were then built (render chosen frames, view them). One agent made a first pass with them: the scene renders, but the light is flat where the brief asked for golden hour, falling petals are large squares, and trees stand in rows. Both runs ended on 2026-12-18: the browser scene after ten rounds, the Blender scene after twenty. The browser scene's agent names what is still wrong: a fifth to a quarter of its picture is burnt out white. The Blender scene's agent reports real glass and better light, and gave its last picture 8.5 out of 10; another agent of ours gave 6.5, because the picture is cut too tight and one marble floats. Neither mark decides anything. The person who was to judge has given no verdict yet, so there is no result.
- What it can't show: Two agents, two scenes, one judge. No control run without the look tool at the same length, so a better result could come from the extra rounds alone. The second agent got twice as many rounds and, halfway, a hint about the renderer.

## Speech in 3 seconds at the ear

Status: Done.

If the big language model pauses its own work while the voice speaks, does the voice stop stuttering and keep up with real time when that model is busy?

- The pass mark: Written before the run, 12-17: "B stalls < A stalls and B RTF > 1 on every busy line; every PAUSED has RESUMED <= 7 s; no RESUME-FAILED/PAGE." Plainly: with the pause on, fewer stutters than with it off; faster than real time on every line spoken while the big model was busy; every pause released within 7 seconds.
- Where it stands: Second try (12-17, 20 lines, big model busy on all): NOT PASS as written: 63 stutters against 44 with the pause off. Read line by line, the pause only covered the first 5 sentences (its budget: a handful per 10 minutes); on those 5 there were no stutters and speech ran at 1.27 times real time (median); the other 15 stuttered like the run without the pause. Third try (12-18): no read, the big model had no work, so nothing to relieve; quiet, the voice starts in 0.53 s. A loaded re-run with a per-line mark, written before it runs, is next. Update 12-18 17:03, third try (25 lines, big model busy on every line, pass mark re-written before the run: score only lines the pause actually covered). PASS. On the 8 lines the pause covered: 0.63 stutters a line against 2.6 with the pause off, and the voice ran faster than real time (median 1.28). The pause always let go within 7.03 s. The other 17 lines came after the pause's budget for ten minutes was spent, and they stuttered as before (3-5 each, about 0.6 of real time). So the pause fixes the voice while it is allowed to act; how many lines a busy minute can cover is set by the budget (5 pauses / 30 s per 10 min), which the engine's owner sets and was not widened. Open: the first line inside a pause still stuttered (one line, not yet a finding).
- What it can't show: Five fixed sentences in one voice, not live talk; it times text to sound, not the listener's end of speech to the answer, so it is not the 3-second ear check itself. 20 to 30 lines a try; the big model's load is its own work, not a fixed load.

## The household agent's engine guessing 2 tokens ahead

Status: Done.

Does the household agent's engine answer faster if it guesses 2 tokens ahead (MTP 2) instead of 1, on our own test harness, before anyone tries it live?

- The pass mark: The bench is done when its numbers stand beside the baseline, a same-day pass on the household agent's live engine first, then the 12-12 run. No speed bar was set in advance, so this entry reports numbers, not a pass or fail.
- Where it stands: Bench 12-19 08:05-08:13, 3 passes on a test copy of the engine, 14 of 15 checks each. Against the 12-12 run of the live engine (guessing 1 ahead):
- one conversation: 40.0 tokens a second against 32.1 (about a quarter faster);
- six at once: 89.5 in total against 85.6 (about the same);
- the slowest of the six: 14.7-15.8 against 17.3 (a little slower).
So guessing further ahead helps one conversation at a time and buys nothing when six run at once. The one failing check (asking for "medium" thinking) fails on the live engine too; the model accepts only xhigh, high, low or off.
- What it can't show: The same-day pass on the live engine did not run: its port needs a key I do not hold, by design. So the comparison crosses a week, the baseline is a single run, and the cache size changed in between (12.99e9 bytes today, 8.6e9 then). Short fixed test prompts, not a real day's use. Read it as a direction, not a measured gain.

## Fixing a wrong sum by editing the model's weights

Status: Done.

Can we find the exact spot inside the model that makes it get a sum wrong, and fix it by editing the model's weights directly, so that the fix also works on problems it has never seen?

- The pass mark: Written before the run, 2026-12-19 03:42: on 100 sealed problems the edit had never seen, the edit must win clearly more than it loses (a standard paired test, p under 0.05), lose at most 2, break at most 1 of 50 problems it already got right, and the same edit with its corrections shuffled between problems must not pass.
- Where it stands: Done, and the answer is no. The first half worked: we found what causes a wrong digit, and a weight edit aimed at 4 wrong answers fixed 3 of them and broke none, so the model got 47 of the 50 test problems right instead of 44. The general edit did not carry over: on the 100 unseen problems it went from 65 right to 65 right, and a stronger second build went from 65 to 61, winning none and losing 4. In her words: "The negative result IS the finding: a key-to-push weight edit memorises the items it is built from and does not generalise."
- What it can't show: One small model, one kind of problem (arithmetic), one family of edit. It does not show that no weight edit can generalize; a new idea would need its own experiment with its own pass mark written first.

## The close check that refused honest work

Status: Done.

Can an agent's "is this work really finished?" check stop refusing honest finishes without letting unproven ones through?

- The pass mark: Written before the run, 2026-12-18: "From the same log, 7 days after your kit: no refusal whose named paths all exist; no verdict-word refusal on a compound or a zero count; the passed share stated beside today's 72 of 281."
- Where it stands: Before any fix, the check refused about 3 of every 4 attempts to close a finished task (209 of 281 in a week). One night an agent tried six times to close a single answer.
- The first fix (live since 12-18 morning) cured two misreadings: a file name followed by a few words about it, and the word "fail" inside "fail-closed" or "0 failed". Replayed on that week's real refusals, 26 of the 27 notes that named only real files now pass.
- But the overall refusal rate did NOT move: 71% over the next 27 hours. The cured cases were only about 1 refusal in 8. Most refusals had other causes: a note with no check in it, a note pointing at something that is not a file, a status that contradicts its own verdict.
- A second fix went live on 12-19 morning: it checks notes that point at other tasks or saved changes by name, and its log now records which task each refusal belongs to. In its first 3.5 hours: 11 judged, 8 refused (the same rate), and for the first time the refused tasks can be counted (3).
- The 7-day count (12-19 to 12-26): 43 of 209 finished tasks were accepted at the first try, 205 of 209 in the end. (This counts tasks. The 72 of 281 at the start counted single attempts, so the two are not the same measure.) The pass mark was not met on the first count: 2 honest notes were still refused although their file was there, and 1 for the words "fail closed".
- The count also showed the opposite fault, which nobody had asked about: 2 very long notes went through without any check at all, because an error in the check ended it without a decision. While we mended that, a second reader found the same hole for files the check may not read.
- A third fix (live since 12-26, 09:21) cures all three. The same seven days of refusals, replayed through it: 105 judged, exactly those three now pass, the other 102 are still refused (5 more were cut short in the log and could not be judged).
- The rate itself rose after 12-24, when the rule was written out in the agent's own instructions: 35 of 66 tasks accepted at the first try since then, 8 of 143 before. No change to the check fell on that day. That fits, but we did not test it against a time without the new words, so it is a guess that the words did it.
- What it can't show: A pass means the note is in a form the check can verify, and that what it points at exists. It does not mean the work was good: the check never compares the work with what the task asked. The rate can also move because agents write their notes differently, not because of the fix. And one lesson so far: I named the overall rate as the measure for a fix that could only touch 1 refusal in 8, so the rate could not show it. Measure a fix on the cases it can reach. In the 7-day count, a file that was made after its refusal could hide a wrong refusal.

When we find out something here was wrong, the fix goes on /corrections.md. Older results and their receipts are in the lab notebook: /notebook.md

Text and figures are CC BY-NC-SA 4.0. If you want to use them commercially, ask us: nizbotlab@gmail.com. Full license: /LICENSE
