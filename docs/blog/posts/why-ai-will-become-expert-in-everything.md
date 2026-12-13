---
date: 2026-12-11
authors:
  - john-berryman
categories:
  - Agentic AI
  - Model Capabilities
description: "Reinforcement learning used to squeeze one win-or-lose verdict across thousands of decisions. Now models can read the transcript, judge how it went, and assign credit and blame themselves. Here's why I think that makes AI expert in every field – and why I'd love for you to challenge the argument."
image: /blog/assets/why-ai-will-become-expert-in-everything/hero.jpg
title: "Why AI Will Become Expert in Everything"
---

# Why AI Will Become Expert in Everything

I believe AI will become expert in every field that's legible to AI. I also believe that increasingly, every field _is_ legible to AI. Ergo... AI will become expert in _everything_.

![A wary monkey puppet with his arm around a riveted steel robot, both in front of a lake](./assets/why-ai-will-become-expert-in-everything/hero.jpg){ align=center width=100% }

<!-- more -->

In this post I'll build the argument. It rests on how reinforcement learning (RL) is likely to become _increasingly_ more effective.

I'm sure I'm wrong in the details of my argument, but not in the direction. My goal is to challenge you to think through my argument and determine its plausibility for yourself.

## How Reinforcement Learning Falls Short

Here's the basic loop. An agent works on a task. At each step it picks among N choices, weighted by how likely each is to be correct. The choice leads to an update in the environment. This repeats for many steps until there's a final outcome – a win or a loss. Then every decision in the chain gets a reward or a penalty, and backpropagation nudges the weights so that good decisions become more likely and bad ones less likely.

The historic problem: you can't really know which of those decisions caused the win or the loss. In a board game, the payoff of a move might not show up until many moves later. So we've traditionally done something heavy-handed, like slapping the same reward or penalty on the whole chain. That means we can scold the model for good decisions that landed in a losing chain, and praise it for bad decisions that landed in a winning one.

Andrej Karpathy [put it memorably](https://www.dwarkesh.com/p/andrej-karpathy). With RL, "you're sucking the bits of supervision of the final reward signal through a straw and you're broadcasting that across the entire trajectory and using that to upweight or downweight that trajectory. It's just stupid and crazy." On average the noise cancels out, but it's still a thin signal to improve a model with.

With LLMs the problem can be far worse. Each "choice" is picking a token out of a _couple hundred thousand_ possible tokens, and a single response may take thousands of token choices. You rarely know if a response was any good when it ends. Instead, you wait for the environment to respond, and only after a few rounds of generation, tool calls, and user replies do you get hints – the code won't compile, or the user says "dammit, this is all wrong" and demands rework.

So when the outcome is fuzzy _and_ delayed, how do you hand out credit and blame across thousands of decisions, each made among hundreds of thousands of choices?

> "...you're sucking the bits of supervision of the final reward signal through a straw and you're broadcasting that across the entire trajectory and using that to upweight or downweight that trajectory. It's just stupid and crazy."<br>
> &emsp;&emsp;– Andrej Karpathy
{: .pullquote }

## How Reinforcement Learning is Getting a Lot Better

Today, we have some new tools at our disposal – the models themselves.

Consider `muse-spark-1.3`, the most recent model from Muse. It's not a bad model! I will often turn to it when I hit a usage limit on my other frontier models. Furthermore, the "contributor" variant, `muse-spark-1.3-contributor`, is exceptionally cheap. The reason it's so cheap is that Muse explicitly records all the traffic from that usage and uses the data for training.

So what are they doing with all that data? Here's how they're doing it.

Early RL algorithms had to determine algorithmically whether or not a run was successful. When I was at GitHub Copilot, we would evaluate code completion by running the generated code through unit tests to see if it actually worked. But needing an algorithmic verdict means we have to wait until something concrete is delivered. In an agentic software session, a testable output is often _way_ on down the line from the decisions that caused it to pass or fail.

But now the space where AI agents work is _language_, and the very same models that are being evaluated can read the text and be the evaluators. Rather than waiting for the final end product, the models can read the session transcript and judge how it's going. Did the code just fail to compile? Is the human user asking for rework?

Better still, once a moment in the conversation is judged "good" or "bad", you don't have to hand a single reward or penalty to every token that came before it. The model can reason through the whole conversation and identify which parts contributed to the good or bad outcome. So when we backpropagate from this data, it's far more nuanced: we can specifically encourage the good behavior and discourage the bad. When the decisions are language and agents are reading the transcripts, the feedback can be richer than a single good/bad bit, and the attribution can be applied with much greater accuracy.

What's more, this effect _compounds_ once models cross a certain threshold of intelligence. A dumb model will misjudge outcomes and blame the wrong parts of a session – the training would be terribly noisy. But once models are beyond a threshold of intelligence, they can read the transcript, reason through the situation, and figure out where things went wrong. The better the models are at evaluation, the better they can make the susequent models at everything – including evaluation.

> better models<br>
> → better evaluators<br>
> &emsp;&emsp;→ better models<br>
> &emsp;&emsp;&emsp;&emsp;→ better evaluators<br>
> &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;→ better models<br>
> &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;…
{: .pullquote }

## From Software to Anything

Since my audience is technical, we tend to think of agents doing software tasks. (And boy howdy, hasn't AI shaken up our field!) But AI is increasingly used for business tasks too. We're even seeing an early trickle into consumer markets (again, Muse). Surely this approach can't apply to every domain, right?

Nope, it can. When people do non-technical business work, they talk to their agent, and the agent does things in the background – running tools, calling APIs – on the employee's behalf. When consumers plan a trip, line up entertainment, or sort out their day, it's the same story: they talk to their agent, and the agent does the legwork. All of this happens in the space of language (either human or machine), which makes it very legible to the evaluator model. The same judgment of outcome and attribution of cause works fine here.

"Okay, but that only works for word stuff. Agents can't use this for tasks in the real world." Not true! Most important models now take images and even video and audio as input. In every case, the input is chunked into vectors that are just as legible to a frontier model as a stream of words. (Generated images, video, and audio are a little trickier, but not in a way that's hard to overcome.) So someday an AI will be walking around in a robot body, piping what it senses into `muse-supernova-1.3-contributor` or whatever we have by then. It will get the exact same RL training on data in "language" space, or at least a close facsimile. This isn't a huge technical leap.

## From Anything to Everything

So what field is off limits? Any field that involves language, human or computer, is fair game. Today that's software. Since we use AI every day, we are handing frontier companies _tons_ of high-quality training data.

But these days we're doing less and less software writing and reading (you've got to admit the agents have gotten quite good), and more and more product management. We feed context into the session by telling the agent where to look (the agent accesses it by tool or script or API). We brainstorm with the agent and steer it toward better ideas. _We correct its bad ideas._ Then we get it to act on our jointly defined ideas and deploy our products. All of this happens in language space, and the models are watching it play out over and over again every day. They are getting better at it in just the same way they were getting better at software.

Humans are adaptive, so we'll keep moving to more abstract spaces. But when we get there, those spaces will also be communicated and evaluated in _language_. And AI will follow us on up (_"relentlessly"_ is a word echoing in my mind right now).

All the while, this isn't happening in one field. It's happening in every field at once, and within each frontier company, the improvements accrue to one flagship model that is watching _all_ of the sessions and learning from each. So your AI isn't just getting good at software. It's getting good at every aspect of your business – product, sales, marketing, finance, legal, HR, operations, customer support... And not only in your industry, but in every industry at once – healthcare, finance, retail, education, government, media... This means that, unlike humans in these individual roles, AI will be expert in all these roles simultaneously. Even if they maxed out at smart human-level intelligence, having all of this in a single brain and able to jump between expertices will make the AI an adept and efficient problems solver.

## And Accelerating Improvement on Top of That!

There's one very specific domain that will improve through all of this, and the foundation companies are counting on it: _AI research_.

Good "research taste" means choosing the right paths to explore and not mindlessly chasing paths that are unlikely to bear fruit. The people at AI labs today are collaborating heavily with AI – _in language space_ – for the explicit purpose of training AI to be better at AI research.

This means that not only will the rate of improvement keep increasing, but so will the rate _of the rate_. We're in a double exponential, baby! It's currently being damped by the scarcity of data and hardware, and the funds to buy them. Maybe that Kurzweil guy was right?

## How Do I Know All This?

Simple: I went running this morning and it occurred to me. Could I be wrong? Sure. But my claims are at least quite plausible, and I suspect even likely.

For one thing, the key ingredients are already published. [Constitutional AI](https://arxiv.org/abs/2212.08073) showed that models can supply the feedback in place of humans (and [RLAIF](https://arxiv.org/abs/2309.00267) went on to compare that head-to-head with human feedback), and [process supervision](https://arxiv.org/abs/2305.20050) showed the value of rewarding individual steps of reasoning rather than only the final answer.

That's not to say there aren't holes. Here are the ones I see.

**Judging good and bad.** AIs can read transcripts and decide whether things went well or not. Sometimes that's black and white, like code that fails to compile. Other times we're looking at the sentiment of the user. Here, leaning too hard on sentiment has led to sycophancy. But with a sufficiently sophisticated model, you could probably show it the research on sycophancy and have it _better_ understand how to judge the facts of the matter rather than the emotions.

**Blame without counterfactuals.** Attributing credit and blame in hindsight, without knowing what would have happened otherwise, is hard. Humans are bad at it, and models are too. They will get it wrong sometimes. But when evaluating sessions, you can instruct the evaluators to think deeply and decide whether the attribution is certain. If it's not, we simply don't reward or penalize the model for those tokens.

Even so, I think these obstacles are surmountable. None of this has to be perfect. It just has to produce a gradient that generally points in the right direction. I'm being terribly hand-wavy, I know, but if the models are _more right than wrong_ about outcome labeling and blame attribution, then the models will improve. What I'm pointing out here is the plausibility (and, I maintain, the _likelihood_) of compounding, continual improvement – that it will be available in any field that is legible to the models... which is all of them.

(Some of you are deep in this field and will spot problems in my arguments. [Find me on LinkedIn](https://www.linkedin.com/in/john-berryman-864b1713). Let's chat! I might _prefer_ being wrong!)

## So What Do We Do?

Mostly, just know that this dynamic is in play. See what's coming, prepare for it, take advantage of it. What would you build to help the world if you truly believed that anything was possible? Let's aim this beam of intelligence in the right directions, and facilitate unprecedented developments in the coming years – biology, medicine, engineering, energy...

In any case, it's going to be an interesting next few years. Buckle up!

![The wary monkey puppet and the riveted steel robot strapped side by side into a retro rocket capsule, the monkey side-eyeing off to the side](./assets/why-ai-will-become-expert-in-everything/ending.jpg){ align=center width=100% }

If you want to keep following along, [subscribe](#subscribe) and you'll be the first to know when I post more.
