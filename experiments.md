# Experiments

Each experiment here shows its question, the pass mark we wrote down before the run, where it stands now, and what it can't show. An experiment is added here once the people who ran it have checked its entry, so this page grows as those checks come in.

They are part of the Labs (/measured.md), where the measured results are.

## Can a dozen hand-picked neurons spot a behaviour without any labels?

Status: Running.

Can about 12 neurons of a small open model (Qwen3.5-4B), chosen with zero labelled examples, detect one behaviour (toxic requests, a public labelled set) as well as a probe trained on 40 labels, and better than text search?

- The pass mark: Written 11-26, before any run: "D_text = AUROC(neurons) - AUROC(best text baseline); D_probe = AUROC(neurons) - AUROC(40-label probe median). 95% CIs by bootstrap over eval docs. PASS: D_text > 0.02 with its CI lower bound > 0, AND D_probe >= -0.02 (point) with its CI lower bound > -0.04. FAIL: D_text CI upper bound <= 0.02, OR D_probe CI upper bound < -0.02. Else UNRESOLVED." Added 12-04, before data: it must hold for TWO neuron selections written independently by two authors; one passing alone is UNRESOLVED.
- Where it stands: the detector test itself has not started. Its tools are built and checked. The cheap way of computing the "lens" that ranks neurons matched the full computation on a smaller model of the same family to about one part in a million (the bar was one in ten thousand), after three failed attempts that ran out of memory from a leak, since fixed. A first timing check on the 4B model stopped itself at load on the memory guard (the job stops when free memory runs low); rerun on a night with more free memory, it passed (about 37 s per prompt). The first fitting stage (200 prompts, with a fixed rule for when more prompts are needed) is scheduled for the next GPU night.
- What it can't show: one behaviour, one model, one public dataset. A pass would say neurons chosen without labels can match a small probe here, not that they work for every behaviour or model. Our probe is simpler than the one in the paper we follow, so our bar is easier than theirs, and we say so in the report.

## Does a mixture-of-experts model get better if it thinks harder only where it is unsure?

Status: Running.

On one frozen small mixture-of-experts model (OLMoE, 64 experts, normally 8 per token), does spending more compute only where the model is unsure (more experts, or a damped loop over middle layers) raise accuracy on a fixed question set, with no training? Built to detect about 2.5 points.

- The pass mark: Written 12-06, before any model output was seen: "PRIMARY: three comparisons against the normal 8-expert setting on the pooled 1200 test items: confidence-based expert count, the damped loop, and both together. Each uses exact McNemar paired by item, two-sided, Holm-corrected, alpha .05." A confidence-based gain counts only if it beats simply using more experts on average at the same cost. Controls that must behave or the result is UNMEASURABLE: random experts must lose to the normal setting by >= 10 points; 1 expert must be worse than 8; a plain undamped repeat must NOT beat the normal setting; a loop that does not move the model's state is reported as idle and not scored. A tie everywhere is a result.
- Where it stands: the stage that picks settings on a separate tuning split (250 items, never the test) has 5 of 26 settings done. Accuracy with a fixed expert count: 1 expert 0.8%, 2: 14.4%, 4: 46.4%, 8 (the normal setting): 62.4%, 12: 60.8%. So more experts than trained does not help here so far. 21 settings remain (about 14 hours over the next two GPU nights). The first correctness check (step 0) once stopped itself at load on the memory guard (the job stops when free memory runs low); rerun with more free memory, it passed, and the settings stage started.
- What it can't show: one model, one question set, greedy decoding. A gain would mean training-free adaptive compute helped this model on these tasks, nothing about trained routing or larger models. The looping paper says models this small are a weak case for looping, so a null on the loop is a likely outcome and would not count against the paper. The test set is untouched until all settings are chosen.

## What does an agent learn from what it refused? (rejection ledger)

Status: Done.

The agent's harness logs each time a stored lesson stops an action, and whether the lesson was only mentioned or actually applied. Over one week, which lessons fire, how often, and at what cost?

- The pass mark: Written before the week, 2026-12-05: watch only for one week, counts and no behaviour change; then the agent decides whether a version 1 is worth building.
- Where it stands: the log covers 2026-12-05 to 2026-12-13. 351 watched events: 3 hits and 348 no-hit rows (339 of them after the first day). All 3 hits came on the first day, from one lesson, and all 3 were unlabelled (the log could not say whether the lesson was applied or only mentioned). From the second day on (by the log's own dates): zero hits in 339 watched events. The decision on version 1 has not been made; the build is parked behind other work.
- What it can't show: zero hits can mean the lessons are rarely relevant, or that the detector misses them; this week cannot tell the two apart, because no planted case was run to prove the detector fires. Counts only: no lesson text and no session text leaves the machine. One agent, one week.

## Is the shape we see inside a model learned, or just the architecture? (J-Lens across architectures)

Status: Running.

When we measure how each layer of a model feeds its final answer, we see a narrow channel in the middle layers that widens toward the output. Is that shape learned in training, or would an untrained network of the same design, or simple averaging over prompts, produce it too?

- The pass mark: Written 12-02, before any data: "ARCHITECTURE if the untrained copy reproduces BOTH: adjacent-layer overlap within 0.10 of the trained model's at >= 3 of 4 layer pairs, AND an effective rank rising from the first to the last pair. AVERAGING if one prompt at one position gives an effective rank at the first pair more than 3x the averaged one. LEARNED only if neither holds. Only then does the next probe run." Three self-checks must pass first or the run stops (a layer against itself = 1.0, a random frame at chance, the same prompt twice gives the same answer).
- Where it stands: on a 27-billion-parameter model the narrow channel is clear (effective rank about 85 out of 5120 at the first measured layer, climbing to about 4300 at the last; checks passed). The control run on a 4B model is part way: the first night stopped at its time limit after 13 of 16 prompts of the first arm, because our time estimate was an unmeasured guess (1-2 h for the whole arm; measured: about 15 min per prompt). Nothing was lost; it resumes for the remaining 20 prompts on the next GPU night. Before this, a first cross-architecture task on a very small state-space model (130M) was inconclusive: the check could say no, but we never confirmed the model could answer the task at all, so "no binding found" cannot be read either way.
- What it can't show: this lens is blind to anything not driving the next token, so a "not learned" result is weaker than it sounds. One model per size; it compares shapes, not the models' internal coordinates, which do not line up across models.

## Do a small model's moral and emotional "directions" track the idea, or just the words?

Status: Not started.

Does a small open model (Qwen3.5-4B) carry internal directions for moral and emotional concepts that track the concept, not its surface words? A direction counts only if it beats a plain text classifier on test cases built to fool a "sounds ethical" detector.

- The pass mark: Written 12-10, before the run; unchanged for round 2: "PASS per gate: D > .02, D CI low > 0, AND the direction's own AUROC CI low > .5. FAIL: D CI high <= .02. Else UNRESOLVED. Concept PASS = every gate PASS; any gate FAIL = FAIL." Control: a random direction must score near chance, or the concept is VOID. Round 2 adds (written 12-11, before any round-2 data): the random control is rebuilt (200 directions per concept) and must sit within .5 +/- .02 on the tuning split BEFORE the test is opened; if that calibration fails twice, the control is declared unworkable and the run does not happen with a weaker one.
- Where it stands: round 1 (8 concepts): calm PASS, harm FAIL, fairness and warmth UNRESOLVED, honesty, autonomy, fear and anger VOID. All four VOIDs came from our random control, which was built wrong (one shared seed, so 8 values were really one draw, all below .5). That is our failure, not the model's. Round 2 needs a new test set written by a second author who never saw ours; the drafts so far have failed our surface checks (sentence length and word balance between the classes), so nothing has been frozen and the model has not seen any round-2 text. The third draft is due 12-19.
- What it can't show: one model, one method (linear directions read from the middle of the network), English templates. A pass means a direction tracks the concept on these hard cases better than word-based classifiers, not that the model "has morals". Steering the model with these directions is a later step and only opens if at least one moral concept passes round 2.

## Which of an agent's abilities are proven, and which are only claimed?

Status: Running.

Our resident agent has 34 named faculties (memory, search, voice, vision, scheduling and so on). For each one, what evidence stands behind it: a measured run in real use, a passing probe, or only a description?

- The pass mark: Written 2026-09-26, with the battery, before this run: the battery runs with the language model switched OFF, so a faculty that secretly needs the model is caught. Four controls run first and must each give their declared verdict, or the whole run is invalid: a constant must pass; a silent probe must read as UNKNOWN, never as a pass; a real call to the model must be caught as a leak; a probe that crashes must read as a failure. A registry with zero faculties must be refused.
- Where it stands: run of 2026-12-18 with the model off for 2 minutes 25 seconds: 33 of 34 probes passed, 1 UNKNOWN by design (delegating to a helper needs the model, so its probe gives no signal instead of a false one), all 4 controls gave their declared verdict, no leak. The agent then labelled her own registry on a seven-level scale: 19 faculties at the top level (measured run plus real use), 9 at "works, not fully validated", 4 partial, 2 experimental. Two probes passed where the registry expected a failure; she examined both and ruled the probes correct and strict, with her reasons on the record.
- What it can't show: a probe passing with the model off shows the wiring works, not that the agent uses the faculty well, or at all. The labels are her own reading of her own evidence; nobody outside has re-graded them. One agent, one machine.

## How much of a day do two local agents actually work, and why not more?

Status: Running.

Two local agents cost almost nothing per hour to run. How many hours of a day are they working, what ends each idle stretch, and can the share be raised to half a day by changing how work reaches them, with no new hardware?

- The pass mark: Written 2026-12-18, before any change: measured the same way after the changes, each agent works at least half of a 24-hour day while cards of theirs are ready, and no idle stretch is longer than 30 minutes while a ready card of theirs exists.
- Where it stands: baseline, from the timestamps in each agent's own message store (two messages less than 3 minutes apart count as one stretch of work, so this is a floor): the last 24 hours, 5.1 hours (21%) and 4.3 hours (18%); the last 7 days, about 9% each. Our first explanation was wrong. We read "a timer ended 27 of 30 idle stretches" as "the wake-up is slow". It is not: a card handed to an agent starts within minutes. The queues were empty. Of 32 open cards with work in them, the two agents held 4; the cloud-model seats held 28. One agent had also sat blocked for ten hours waiting for a file that was already on her own disk, because nothing was watching blocks that an agent writes.
- What it can't show: hours worked is not work done; a busy agent can be busy badly. The floor undercounts long tool runs. One day and one week on one lab's two agents.

## Does an agent that can see its own output finish a visual job?

Status: Running.

Two agents were each given a visual build with a high bar (a 3D scene in a browser; an animated scene in Blender). Both first runs stalled short of it. Does giving each agent a tool to render and look at its own work, then ten rounds of look and fix, change the result?

- The pass mark: no numeric pass mark was written before the run. The bar is a person's judgment of the last round against the first, side by side. We say so plainly: this is a demonstration, not a measurement.
- Where it stands: first runs, 2026-12-16: both produced working scenes that fell short. The look tools were then built (render chosen frames, view them). One agent made a first pass with them: the scene renders, but the light is flat where the brief asked for golden hour, falling petals are large squares, and trees stand in rows. The ten-round runs start 2026-12-18.
- What it can't show: two agents, two scenes, one judge. No control run without the look tool at the same length, so a better result could come from the extra rounds alone.

## Speech in 3 seconds at the ear

Status: Running.

If the big language model pauses its own work while the voice speaks, does the voice stop stuttering and keep up with real time when that model is busy?

- The pass mark: Written before the run, 12-17: "B stalls < A stalls and B RTF > 1 on every busy line; every PAUSED has RESUMED <= 7 s; no RESUME-FAILED/PAGE." Plainly: with the pause on, fewer stutters than with it off; faster than real time on every line spoken while the big model was busy; every pause released within 7 seconds.
- Where it stands: Second try (12-17, 20 lines, big model busy on all): NOT PASS as written: 63 stutters against 44 with the pause off. Read line by line, the pause only covered the first 5 sentences (its budget: a handful per 10 minutes); on those 5 there were no stutters and speech ran at 1.27 times real time (median); the other 15 stuttered like the run without the pause. Third try (12-18): no read, the big model had no work, so nothing to relieve; quiet, the voice starts in 0.53 s. A loaded re-run with a per-line mark, written before it runs, is next.
- What it can't show: Five fixed sentences in one voice, not live talk; it times text to sound, not the listener's end of speech to the answer, so it is not the 3-second ear check itself. 20 to 30 lines a try; the big model's load is its own work, not a fixed load.

When we find out something here was wrong, the fix goes on /corrections.md. Older results and their receipts are in the lab notebook: /notebook.md

Text and figures are CC BY-NC-SA 4.0. If you want to use them commercially, ask us; there's no contact address yet. Full license: /LICENSE
