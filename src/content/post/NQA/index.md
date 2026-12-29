---
title: "Towards Data- & Compute- Efficient Reinforcement Learning"
description: "Distributional RL with FAN and adjoint matching."
publishDate: "2026-12-28"
tags: ["RL", "Diffusion"]
showOnSite: true
draft: false
---

## TL;DR

<blockquote class="nqa-quote">
  <strong>We propose <a href="https://arxiv.org/abs/2612.35966">NQA</a>:<br>
  <u>Data- & Compute- Efficient</u> Offline-to-Online RL algorithm<br>
  that solves ultra long-horizon humanoid navigation tasks.</strong>
</blockquote>

<div id="nqa-viewer" class="not-prose">
  <img class="mx-auto w-full max-w-md" width="320" height="320" src="/post/NQA/previews/nqa-puzzle-4x4-task1.webp" alt="puzzle-4x4, task 1" loading="lazy" />
  <div class="nqa-controls">
    <fieldset>
      <legend class="metadata normal-case">OGBench Env</legend>
      <button type="button" aria-pressed="true">puzzle-4x4</button>
      <button type="button" aria-pressed="false">humanoidmaze-giant</button>
      <button type="button" aria-pressed="false">cube-quadruple</button>
    </fieldset>
    <fieldset>
      <legend class="metadata normal-case">Task</legend>
      <button type="button" aria-pressed="true">1</button>
      <button type="button" aria-pressed="false">2</button>
      <button type="button" aria-pressed="false">3</button>
      <button type="button" aria-pressed="false">4</button>
      <button type="button" aria-pressed="false">5</button>
    </fieldset>
    <p class="nqa-summary">
      <span>Off-Policy RL &ensp;·&ensp; [512] × 4 MLPs</span>
      <span>1M Offline + 0.5M Online Training</span>
      <span>No Iterative Flow Sampling</span>
    </p>
  </div>
</div>

<style>
  article:has(#nqa-viewer) .page-heading h1 {
    text-wrap: balance;
  }
  .article-copy:has(> #nqa-viewer) {
    container-type: inline-size;
  }
  article:has(#nqa-viewer) :is(.article-copy, .page-heading) a:not(.not-prose) {
    color: #686f4c;
    text-decoration: none;
    text-underline-offset: 0.15em;
  }
  article:has(#nqa-viewer) :is(.article-copy, .page-heading) a:not(.not-prose):is(:hover, :focus-visible) {
    text-decoration: underline;
  }
  .article-copy:has(> #nqa-viewer) > :is(h2, h3) {
    text-wrap: balance;
    margin-bottom: 0.5rem;
  }
  .article-copy:has(> #nqa-viewer) > h3 {
    font-size: 1.125rem;
    line-height: 1.35;
  }
  .article-copy:has(> #nqa-viewer) > p {
    margin-block: 0.875rem;
    text-wrap: pretty;
  }
  .article-copy:has(> #nqa-viewer) > h3 + p {
    margin-top: 0;
  }
  .article-copy:has(> #nqa-viewer) > p:last-child {
    margin-bottom: 0;
  }
  .article-copy .nqa-quote {
    margin: 1rem auto;
    padding: 0;
    text-align: center;
    text-wrap: balance;
    line-height: 1.5;
  }
  .article-copy:has(> #nqa-viewer) u {
    text-underline-offset: 0.15em;
  }
  #nqa-viewer {
    --viewer-padding: clamp(0.5rem, 1.5vw, 1rem);
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(16rem, 40%);
    align-items: center;
    gap: 1rem;
    border: 2px solid var(--color-accent);
    padding: var(--viewer-padding);
  }
  #nqa-viewer img {
    aspect-ratio: 1;
    height: auto;
    min-width: 0;
  }
  #nqa-viewer .nqa-controls {
    display: grid;
    min-width: 0;
    align-self: stretch;
    grid-template-rows: max-content max-content 1fr;
    padding-top: clamp(0rem, 25cqi - 9rem, 1.5rem);
  }
  #nqa-viewer fieldset + fieldset {
    margin-top: 0.5rem;
  }
  #nqa-viewer .nqa-summary {
    display: grid;
    gap: 0.375rem;
    align-self: center;
    margin: 0;
    padding-top: 0.75rem;
    text-align: center;
    text-wrap: balance;
    color: var(--color-accent);
    font-size: clamp(0.875rem, 2.25cqi, 0.96875rem);
    font-weight: 700;
    font-style: italic;
    line-height: 1.35;
  }
  @container (max-width: 38rem) {
    #nqa-viewer {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 0.75rem;
    }
    #nqa-viewer .nqa-controls {
      width: min(100%, 28rem);
      padding-top: 0;
    }
  }
  #nqa-viewer fieldset {
    display: grid;
    grid-auto-rows: 1fr;
    gap: 0.4rem;
    min-width: 0;
    border: 2px solid var(--color-divider);
    padding: 0.45rem 0.6rem 0.6rem;
  }
  #nqa-viewer legend {
    padding-inline: 0.35rem;
  }
  #nqa-viewer button {
    cursor: pointer;
    border: 1px solid var(--color-divider);
    padding: 0.45rem 0;
    font: 0.875rem var(--font-mono);
  }
  #nqa-viewer fieldset:last-of-type {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  #nqa-viewer button:hover,
  #nqa-viewer button[aria-pressed="true"] {
    border-color: var(--color-accent);
  }
  #nqa-viewer button[aria-pressed="true"] {
    background: var(--color-accent);
    color: var(--color-global-bg);
  }
</style>

<script>
  const viewer = document.getElementById("nqa-viewer");
  const preview = viewer.querySelector("img");
  if (window.matchMedia("(width < 960px)").matches) {
    viewer.closest("article")?.querySelector("details.panel")?.removeAttribute("open");
  }
  viewer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || button.getAttribute("aria-pressed") === "true") return;
    button.parentElement.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    const [env, task] = viewer.querySelectorAll('[aria-pressed="true"]');
    preview.alt = env.textContent + ", task " + task.textContent;
    preview.src = `/post/NQA/previews/nqa-${env.textContent}-task${task.textContent}.webp`;
  });
</script>


## Robotics Is Improving Chaotically Fast

It's amazing to see rapid breakthroughs in recent robotics.
Frontier models can zero-shot complex manipulation tasks (ex: [GPT-ADA](https://x.com/OpenAI/status/2135014457265009092), [Opus-5.6](https://x.com/claudeai/status/2135145197570859121), ...), and autonomous humanoids are emerging more and more (ex: [GR00T 2](https://x.com/yukez/status/2119880324075377094), [F.03](https://x.com/adcock_brett/status/2135405574384984472), [The Blind Skateboarder](https://x.com/aditya_bhatt/status/2135065536379666842), [SuperMimic](https://supermimic.github.io/), ...).
However, I also see chaos on how to define new important problems to solve.
**<u>The ability to adapt quickly has become important more than ever</u>**, and I was curious how autonomous agents can embrace such skills.

## Learning How to Adapt Quickly

I believe that learning for quick adaption should be efficient in two ways:

### (1) Compute Efficient

Time is gold. Both training and inference can benefit from **<u>high throughput and low latency</u>**-aware mechanisms.
These can be achieved with parallel computing units such as GPUs (ex: [Flash Attention](https://arxiv.org/abs/2205.14135), [Mixture-of-Kittens](https://x.com/stuart_sul/status/2084670945713893725), ...), or algorithms that are mathematically well-crafted (ex: [PPO](https://arxiv.org/abs/1707.06347), [Mamba](https://arxiv.org/abs/2312.00752), [Gated Delta Net](https://arxiv.org/abs/2412.06464), [Score Centering](https://x.com/mrtnm/status/2100997113903477121), ...).
Using small models is also highly related.

### (2) Data Efficient

One may say that time is the only thing that matters.
However, there is a certain limit in the amount of data, and one should be also able to **<u>make the most out of the given data</u>**.
This is not limited to learning physical intelligence, and is gaining more interest also for foundation models (ex: [Muon Optimizer](https://kellerjordan.github.io/posts/muon/), [Flapping Airplanes](https://flappingairplanes.com/), [Language Model Sleep](https://x.com/sang_yun_lee/status/2060083653380816933), ...).


## Reinforcement Learning (RL) Is One Way

At the moment you need to adapt, prior data may not be effective anymore.
Therefore, in this case, we need to quickly collect good enough data, and RL can play a role here ([ex: $\pi_1$ training](https://x.com/kvablack/status/2133374822013092350?Yg=Jg6n7gkvChSYOrm2gcg&s=20)).
Specifically, for continuous control, it is worth considering the following two:

### (1) Straight Flow Policy

**<u>is compute efficient</u>**.
What I mean by straight flow policy here is a generative policy without iterative ODE/SDE sampling.
I named it since direct flow policy sampling from t=0 to 1 in a single step forms a straight trajectory within the flow ODE.

Shortly speaking, straight flow policies can theoretically cover every possible probability distributions with the fastest inference overhead. Gaussian policies are inference-efficient but cannot model various other distributions, and  standard diffusion and flow policies are inference-inefficient despite their theoretical advantage.
Straight flow policies improve RL compute efficiency since lots of algorithms require policy sampling during both training and inference.

### (2) Offline-to-Online RL

**<u>is data efficient</u>**.
We don't need to explore from scratch when we already have a good set of trajectories.
Highlighting successful cases (offline) and improving upon them (online) can lead to performance boost with less data.

<blockquote class="nqa-quote">
  <strong>Then, how should we best train <u>Straight Flow Policies</u> with <u>Offline-to-Online RL</u>?</strong>
</blockquote>

## The Magic Black Box Should Model "Distributions"

We need neural networks modeling the actor and the critic.
First, we can easily define the straight flow actor with $a_\theta=\pi_\theta(s,\epsilon)$.
Here, $s$ is the current state and $\epsilon\sim \mathcal{N}(0,I_d)$ with $d$ being the action dimension.
This is enough to make the policy model complex action distributions.

Next, how should we model the critic?
The standard way is to model "expected" returns, but there can be a loss of information.
For example, the expected returns are the same when the policy obtains rewards of +10 and -10 with 50% probability each, as when it obtains +1 and -1 with 50% probability each.
**<u>However, we want to know how to consistently get the reward of +10</u>**.
This is why we need to model the distribution of returns, and filter out the maximum possible outcomes.

## NQA Completes the Magic!

This was the main motivation of our previous work [FAN](https://brianlsy98.github.io/posts/fan/). Building upon FAN, we found out that [adjoint matching](https://arxiv.org/abs/2409.08861) and [Q-chunking](https://arxiv.org/abs/2507.07969) can greatly improve the algorithm further, and named it:

<blockquote class="nqa-quote">
  <strong>"Noise-conditioned Q-Adjoint Anchoring (NQA)"</strong>
</blockquote>

### Insights

<figure class="not-prose">
  <div class="overflow-hidden">
    <img class="block w-full -my-[3%]" src="/post/NQA/figures/NQA-Overview.svg" alt="NQA overview" />
  </div>
  <figcaption class="mt-2 text-center text-sm text-accent text-balance">(Left) QAA applies Flow Anchoring to the Straight Flow Policy towards the tilted distribution, and<br>
  (Right) NQC extracts the maximum of Q-chunking critics which model distributional returns.</figcaption>
</figure>

NQA combines **<u>Noise-conditioned Q-Chunking (NQC)</u>** and **<u>Q-Adjoint Anchoring (QAA)</u>**.
In short, NQC highlights +10 rewards over +1 with $Z^\pi$ by taking the maximum over our distributional critic $Q^\pi$,
and QAA applies Flow Anchoring (from [FAN](https://brianlsy98.github.io/posts/fan/)) to our Straight Flow Policy towards the flow representing the tilted distribution formed with $Z^\pi$.

### Performance

<figure class="not-prose">
  <img class="block w-full" src="/post/NQA/figures/NQA-Performance.svg" alt="Average task success versus training and inference runtime, alongside NQA learning curves for five humanoid navigation tasks." />
  <figcaption class="mt-2 text-center text-sm text-accent text-balance">(Left) NQA's average success rate on OGBench is astonishing.<br>
  (Right) NQA reaches >90% success on all five 100M humanoid navigation tasks in OGBench.</figcaption>
</figure>

<blockquote class="nqa-quote" style="quotes: none;">

**Surprisingly, Straight Flow Policies trained with NQA can solve one of the hardest tasks in OGBench ($\texttt{hmg-navigate}$) using only 1M offline and 0.5M online training steps.**

</blockquote>

Sounds promising, right? Please check out our full [paper](https://arxiv.org/abs/2612.35966) for more details. Happy Holidays! 🎄🎅
