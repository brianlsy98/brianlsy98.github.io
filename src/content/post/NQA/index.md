---
title: "Towards Data- & Compute-Efficient Reinforcement Learning"
description: "Distributional RL with FAN and adjoint matching."
publishDate: "2026-12-30"
tags: ["RL", "Diffusion"]
showOnSite: true
draft: false
---

## TL;DR

<blockquote class="nqa-quote">
  <strong>We propose <a href="https://arxiv.org/abs/2612.35966">Noise-conditioned Q-Adjoint Anchoring (NQA)</a>:<br>
  a <u>Data- & Compute-Efficient</u> Offline-to-Online RL algorithm<br>
  that solves ultra long-horizon humanoid navigation tasks.</strong>
</blockquote>

<div id="nqa-viewer" class="post-viewer not-prose">
  <img class="mx-auto w-full max-w-md" width="320" height="320" src="/post/NQA/previews/nqa-humanoidmaze-giant-task4.webp" alt="humanoidmaze-giant, task 4" loading="lazy" />
  <div class="nqa-controls">
    <fieldset>
      <legend class="metadata normal-case">OGBench Env</legend>
      <button type="button" aria-pressed="false">puzzle-4x4</button>
      <button type="button" aria-pressed="true">humanoidmaze-giant</button>
      <button type="button" aria-pressed="false">cube-quadruple</button>
    </fieldset>
    <fieldset>
      <legend class="metadata normal-case">Task</legend>
      <button type="button" aria-pressed="false">1</button>
      <button type="button" aria-pressed="false">2</button>
      <button type="button" aria-pressed="false">3</button>
      <button type="button" aria-pressed="true">4</button>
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
  .nqa-loss {
    container-type: inline-size;
    padding: 0 0.6rem 0.25rem;
  }
  .nqa-loss + .nqa-loss {
    margin-top: 0.375rem;
  }
  .nqa-loss .katex-display {
    margin-block: 0;
  }
  /* Size all three formulas to fit the longest one. */
  .nqa-loss .katex {
    font-size: 3.1cqw;
  }
  article:has(#nqa-viewer) :is(.article-copy, .page-heading) a:not(.not-prose) {
    color: #686f4c;
    text-decoration: none;
    text-underline-offset: 0.15em;
  }
  article:has(#nqa-viewer) :is(.article-copy, .page-heading) a:not(.not-prose):is(:hover, :focus-visible) {
    text-decoration: underline;
  }
  .article-copy .nqa-quote {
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
    font-size: inherit;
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
    padding: 0.45rem 0.6rem 0.6rem;
  }
  #nqa-viewer fieldset,
  .nqa-loss {
    min-width: 0;
    border: 2px solid var(--color-divider);
  }
  #nqa-viewer legend,
  .nqa-loss legend {
    font: 700 var(--text-reading) var(--font-sans);
    padding-inline: 0.35rem;
  }
  .nqa-loss legend {
    line-height: 1.3;
  }
  #nqa-viewer button {
    cursor: pointer;
    border: 1px solid var(--color-divider);
    padding: 0.45rem 0;
    font: var(--text-reading) var(--font-sans);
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


## Robotics is Improving Chaotically Fast

It's amazing to see rapid breakthroughs in recent robotics.
Frontier models can zero-shot complex manipulation tasks (e.g., [GPT-ADA](https://x.com/OpenAI/status/2135014457265009092), [Opus-5.6](https://x.com/claudeai/status/2135145197570859121), ...), and autonomous humanoids are emerging more and more (e.g., [GR00T 2](https://x.com/yukez/status/2119880324075377094), [F.03](https://x.com/adcock_brett/status/2135405574384984472), [The Blind Skateboarder](https://x.com/aditya_bhatt/status/2135065536379666842), [SuperMimic](https://supermimic.github.io/), ...).
However, I also see chaos in how new important problems are defined.
**<u>The ability to learn quickly has become more important than ever</u>**, and I was curious about how autonomous agents can acquire it.

## How to make Autonomous Agents Learn Quickly

Quick learning should be done "efficiently" in two axis:

### (1) Compute Efficiently

Time is gold. Both training and inference can benefit from **<u>high-throughput, low-latency</u>** mechanisms.
These can be achieved with parallel computing units such as GPUs (e.g., [Flash Attention](https://arxiv.org/abs/2205.14135), [Mixture-of-Kittens](https://x.com/stuart_sul/status/2084670945713893725), ...), or algorithms that are mathematically well-crafted (e.g., [PPO](https://arxiv.org/abs/1707.06347), [Mamba](https://arxiv.org/abs/2312.00752), [Gated Delta Net](https://arxiv.org/abs/2412.06464), [Score Centering](https://x.com/mrtnm/status/2100997113903477121), ...).
Using small models also plays a big role.

### (2) Data Efficiently

One may say that time is the only thing that matters.
However, there is a limit to the amount of data available, so we should also be able to **<u>make the most of the data we have</u>**.
This is not limited to physical intelligence; it is also gaining traction in foundation models (e.g., [Muon Optimizer](https://kellerjordan.github.io/posts/muon/), [Flapping Airplanes](https://flappingairplanes.com/), [Language Model Sleep](https://x.com/sang_yun_lee/status/2060083653380816933), ...).


## What to target in Reinforcement Learning (RL)

At the moment you need to adapt, prior data may not be effective anymore.
In this case, we need to quickly collect good-enough data, and RL can play a key role here ([e.g., $\pi_1$ training](https://x.com/kvablack/status/2133374822013092350?Yg=Jg6n7gkvChSYOrm2gcg&s=20)).
Specifically, for continuous control, it is worth considering the following two:

<figure class="not-prose">
  <img class="block w-full h-auto" width="1680" height="524" src="/post/NQA/figures/NQA-Straight-Flow-Offline-to-Online-light.svg" alt="A straight flow policy maps noise to an action in a single step. Offline-to-online RL trains a policy on prior data, then refines it through interaction with the environment." />
</figure>

### (1) Straight Flow Policy

**<u>is compute efficient</u>**.
What I mean by straight flow policy here is a generative policy without iterative ordinary differential equation (ODE) solving.
I named it since direct flow policy sampling from t=0 to 1 in a single-step forms a straight trajectory within the flow ODE.

In short, straight flow policies can theoretically represent any probability distribution with minimal inference overhead. Gaussian policies are inference-efficient but cannot model various other distributions, and standard diffusion and flow policies are inference-inefficient despite their theoretical advantage.
Straight flow policies improve RL compute efficiency since many algorithms require policy sampling during both training and inference.

### (2) Offline-to-Online RL

**<u>is data efficient</u>**.
We don't need to explore from scratch when we already have a good set of trajectories.
Highlighting successful cases (offline) and improving upon them (online) can lead to a performance boost with less data.

<blockquote class="nqa-quote">
  <strong>Then, how should we best train the <u>Straight Flow Policy</u> with <u>Offline-to-Online RL</u>?</strong>
</blockquote>

## The Magic Black Box Should Model "Distributions"

We need neural networks to model the actor and the critic.
First, we can easily define the straight flow actor with $a_\theta=\pi_\theta(s,\epsilon)$.
Here, $s$ is the current state and $\epsilon\sim \mathcal{N}(0,I_m)$ with $m$ being the action dimension.
This is enough to model complex action distributions.

Next, how should we model the critic?
The standard way is to model "expected" returns, but there can be a loss of information.
For example, the expected return is the same when the policy obtains rewards of +10 and -10 with 50% probability each, as when it obtains +1 and -1 with 50% probability each.
**<u>However, we want to know how to consistently get the reward of +10</u>**.
This is why we need to model the distribution of returns and extract the best possible outcomes.

## NQA Completes the Magic!

This was the main motivation of our previous work [FAN](https://brianlsy98.github.io/posts/fan/).
Building upon FAN, we found that [adjoint matching](https://arxiv.org/abs/2409.08861) and [Q-chunking](https://arxiv.org/abs/2507.07969) can further improve the algorithm, and named it:

<blockquote class="nqa-quote">
  <strong>"Noise-conditioned Q-Adjoint Anchoring (NQA)"</strong>
</blockquote>

### Insights

<figure class="not-prose">
  <div class="overflow-hidden">
    <img class="block w-full -my-[3%]" src="/post/NQA/figures/NQA-Overview.svg" alt="NQA overview" />
  </div>
  <figcaption class="text-center text-accent text-balance">(Left) QAA applies Flow Anchoring to the Straight Flow Policy towards the tilted distribution.<br>
  (Right) NQC extracts the maximum of Q-chunking critics that model distributional returns.</figcaption>
</figure>

NQA combines **<u>Noise-conditioned Q-Chunking (NQC)</u>** and **<u>Q-Adjoint Anchoring (QAA)</u>**.
NQC highlights rewards of +10 over +1 using $Z^\pi$, which tracks the maximum over our distributional critic $Q^\pi$.
QAA applies Flow Anchoring (from [FAN](https://brianlsy98.github.io/posts/fan/)) to our Straight Flow Policy, steering it toward the tilted distribution rather than the behavior distribution.

<fieldset class="nqa-loss not-prose">
  <legend class="metadata normal-case">NQC</legend>

$$
\mathcal{L}_Q(\phi)
= \mathbb{E}\left[
\left(
Q_\phi(s_0,a_{0:H-1},\epsilon')
- \left(
\sum_{i=0}^{H-1}\gamma^i r_i
+ \gamma^H Z_\psi\bigl(s_H,\mu_\theta^\pi(s_H,\epsilon')\bigr)
\right)
\right)^2
\right]
$$

$$
\mathcal{L}_Z(\psi)
= \mathbb{E}_{\substack{\epsilon\sim\mathcal{N}(0,I_m)\\ (s,a_{0:H-1})\sim\mathcal{D}}}
\Bigl[
\mathcal{L}_2^\kappa\bigl(
Q_{\hat{\phi}}(s,a_{0:H-1},\epsilon) - Z_\psi(s,a_{0:n-1})
\bigr)
\Bigr]
$$

</fieldset>

<fieldset class="nqa-loss not-prose">
  <legend class="metadata normal-case">QAA</legend>

$$
\mathcal{L}_{\mathrm{AA}}(\theta)
= \mathbb{E}_{\substack{s\sim\mathcal{D},\,\epsilon\sim\mathcal{N}(0,I_m)\\ t\sim\operatorname{Unif}([0,1])}}
\Bigl[\bigl\|(\mu_\theta^\pi(s,\epsilon)-\epsilon)
- \hat{v}_\beta^*\!\bigl((1-t)\epsilon+t\mu_{\bar{\theta}}^\pi(s,\epsilon),\,t;\,s\bigr)
\bigr\|_2^2\Bigr]
$$

</fieldset>

### Performance

<figure class="not-prose">
  <img class="block w-full" src="/post/NQA/figures/NQA-Performance.svg" alt="Average task success versus training and inference runtime, alongside NQA learning curves for five humanoid navigation tasks." />
  <figcaption class="text-center text-accent text-balance">(Left) NQA's average success rate on OGBench is astonishing.<br>
  (Right) NQA reaches >90% success on all five 100M humanoid navigation tasks in OGBench.</figcaption>
</figure>

<blockquote class="nqa-quote" style="quotes: none;">

**Surprisingly, Straight Flow Policies trained with NQA can solve one of the hardest tasks in OGBench ($\texttt{hmg-navigate}$) using only 1M offline and 0.5M online training steps!**

</blockquote>

<figure class="not-prose">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="/post/NQA/previews/nqa-humanoidmaze-giant-article-still.webp" />
    <img class="block w-full" width="595" height="89" src="/post/NQA/previews/nqa-humanoidmaze-giant-article.webp" alt="Five maze trajectories in yellow, each reaching its red goal." loading="lazy" />
  </picture>
  <figcaption class="text-center text-accent text-balance">NQA achieves <strong>&gt;90% average success</strong> on hmg-navigate. Tasks 1–5 appear from left to right.</figcaption>
</figure>

Sounds promising, right? Please check out our full [paper](https://arxiv.org/abs/2612.35966) for more details. Happy Holidays! 🎄🎅
