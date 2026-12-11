---
date: 2026-12-11
authors:
  - john-berryman
draft: true
title: "How Companies Fine-Tune Large Language Models to Get Good at Every Task"
description: "How companies fine-tune large language models to become good at absolutely every task."
---

# How Companies Fine-Tune Large Language Models to Get Good at Every Task

[image - compounding intelligence in every field ... maybe the side eye monkey meme, but instead of a monkey it's a human that looks like the monkey with it's arm over the shoulder of an AI robot]

I believe AI will become expert in every field that's legible to AI. I also believe that increasingly, every field _is_ legible to AI. Ergo[is this a word?]... AI will become expert in _everything_.

In this post I'll build the argument. It rests on how reinforcement learning (RL) is likely to become _increasingly_ more effective.

I'm sure I'm wrong in the details of my argument, but not in the direction. My goal is to challenge the reader to think through my argument and determine it's plausibility for yourself.

## How Reinforcement Learning Falls Short

Here's the basic loop. An agent works on a task. At each step it picks among N choices, weighted by how likely each is to be correct. The choice leads to an update in the environment. This repeats for many steps until there's a final outcome – a win or a loss. Then every decision in the chain gets a reward or a penalty, and backpropagation nudges the weights so that good decisions become more likely and bad ones less likely.

The historic problem: you can't really know which of those decisions caused the win or the loss. In a board game, the payoff of a move might not show up until many moves later. So we've traditionally done something heavy-handed, like slapping the same reward or penalty on the whole chain. That means we can scold the model for good decisions that landed in a losing chain, and praise it for bad decisions that landed in a winning one.

Andrej Karpathy [put it memorably](https://www.dwarkesh.com/p/andrej-karpathy) ,"[with RL] you're sucking supervision through a straw." On average the noise cancels out, but it's still a thin signal to improve a model with.

With LLMs the problem can be far worse. Each "choice" is picking a token out of a _couple hundred thousand_ possible tokens, and a single response may take thousands of token choices. You rarely know if a response was any good when it ends. Instead, you wait for the environment to respond, and only after a few rounds of generation, tool calls, and user replies do you get hints – the code won't compile, or the user says "dammit, this is all wrong" and demands rework.

So when the outcome is fuzzy _and_ delayed, how do you hand out credit and blame across thousands of decisions, each made among hundreds of thousands of choices?

## How Reinforcement Learning Just Got a Lot Better

Today, we have some new tools at our disposal – the models themselves.

Consider `muse-spark-1.3`, the most recent model from Muse. It's not a bad model! I will often turn to it when I hit a usage limit on my other frontier models. Furthermore, the "contributor" variant, `muse-spark-1.3-contributor`, is exceptionally cheap. The reason it's so cheap is that Muse explicitly records all the traffic from that usage and uses the data for training.

So what are they doing with all that data? Here's how they're doing it.

Early RL algorithms had to algorithmically determine whether or not a run was successful. When I was at GitHub Copilot, we would evaluate code completion by running the generated code through unit tests to see if it actually worked. But having to be algorithmically decided means that we have to wait until something concrete is delivered. In an agentic software session, a testable output is often _way_ on down the line from the decisions that caused it to pass or fail.

But now the space where AI agents work is _language_, and the very same models that are being evaluated can read the text and be the evaluators. Rather than waiting for the final end product, the models can read the session transcript and judge how it's going. Is there incremental code that won't compile? Is the human user asking for rework?

Better still, once a moment in the conversation is judged "good" or "bad", you don't have to hand a single reward or penalty to every token that came before it. The model can reason through the whole conversation and identify which parts contributed to the good or bad outcome. So when we backpropagate from this data, it's far more nuanced, we can specifically encourage the good behavior and discourage the bad.

When the decisions are language and agents are reading the transcripts, the feedback can be richer than a single good/bad bit, and the attribution can be applied with much greater accuracy. [can we make this a quote in a big box - let's figure out at the end how to make big box quotes - this has no images and it needs some to break up the text - lets add that to the skill too]

What's more, this effect _compounds_ once models cross a certain threshold of intelligence. A dumb model will misjudge outcomes and blame the wrong parts of a session – the training would be terribly noisy. But once models are beyond a threshold of intelligence, they can read the transcript, reason through the situation, and figure out where things went wrong. The better they get at this, _the better they get_.

## From Software to Anything

Since my audience is technical, we tend to think of agents doing software tasks. (And boy howdy, hasn't AI shaken up our field!) But AI is increasingly used for business tasks too. We're even seeing an early trickle into consumer markets (again, Muse). Surely this approach can't apply to every domain, right?

Nope, it can. When people do non-technical business work, they talk to their agent, and the agent does things in the background – running tools, calling APIs – on the employee's behalf. When consumers plan a trip, line up entertainment, or sort out their day, it's the same story: they talk to their agent, and the agent does the legwork. All of this happens in the space of language (either human or machine), which makes it very legible to the evaluator model. The same judgement of outcome and attribution of cause works fine here.

"Okay, but that only works for word stuff. Agents can't use this for tasks in the real world." Not true! Most important models now take images and even video and audio as input. In every case, the input is chunked into vectors that are just as legible to a frontier model as a stream of words. (Generated images, video, and audio are a little trickier, but not in a way that's hard to overcome.) So someday an AI will be walking around in a robot body, piping what it senses into `muse-supernova-1.3-contributor` or whatever we have by then. It will get the exact same RL training on data in "language" space, or at least a close facsimile. This isn't a huge techinical leap.

## From Anything to Everything

So what field is off limits? Any field that involves language, human or computer, is fair game. Today that's software. Since we use AI every day, we are handing frontier companies _tons_ of high-quality training data.

But these days we're doing less and less software writing and reading (you've got to admit the agents have gotten quite good), and more and more product management. We feed context into the session by telling the agent where to look (the agent accesses it by tool or script or API). We brainstorm with the agent and steer it toward better ideas. _We correct it's bad ideas._ Then we get it to act on our jointly defined ideas and deploy our products. All of this happens in language space, and the models are watching it play out over and over again every day. They are getting better at it in just the same way they were getting better at software.

Humans are adaptive, so we'll keep moving to more abstract spaces. But when we get there, those spaces will also be communicated and evaluated in _language_. And AI will follow us on up (_...relentlessly_).

All the while, this isn't happening in one field. It's happening in every field at once, and within each frontier company, the improvements accrue to one flagship model that is watching _all_ of the sessions and learning from each. So your AI isn't just getting good at software. It's getting good at every aspect of your business – product, sales, marketing, finance, legal, HR, operations, customer support... And not only in your industry, but in every industry at once – healthcare, finance, retail, education, government, media...

# outline
  


## From Anything to Everything

- But what field is off limits here! Any field that involves language (human or computer) - so today that is software because all of us developers use AI every day and we're giving frontier companies TONS of high quality data points. But as we do less and less actually software writing and reading (you've gotta admit that the agents have gotten quite good) we are fullfilling roles of product managers. as product managers we feed the context into the session by telling the agent where to look, we brainstorm with the agent and direct it toward better and better ideas, and then we get it to act on those ideas and deploy them. All of this takes place in language space – the models will see this played out over and over and will get better. So humans, being adaptive, will move to more and more abstract spaces, but when we get to those spaces, they will also be communicated and interrogated in the domain of language. AI will be [tenacious, inexorable, irascible - won't give up, insidius - ... whats the word]
- All the while, this isn't happening in one field - but in every single field simultaneously. And the improvements are being accrued to that one model that is watching _all_ of the sessions and learning from each. This means that your AI is not just good at software, but also product and finance and marketing and... – not only in your domain, but in every other domain. It's good at science, math, [need a short laundry list of fields here]

## And Accelerating Improvement on Top of That!

- There's one very important domain that will improve in all of this, and it's become obvious that the foundation companies are depending upon it – AI research. Having good "research taste" means choosing the right paths to explore and not mindlessly exploring paths that are unlikely to bear fruit. The AI workers today are collaborating heavily with AI – _in language space_ – and for the explicit reason of making the AI better at AI research. This means that not only will the rate of improvement continue to increase, but also the rate of the rate – we're in a double exponential baby! that is currently being damped by the scarcity of hardware and the funds to buy it.


## How Do I Know All This?

- How do I know all of this? Simple - I went running this morning and it occurred to me. Could I be wrong? Sure, but my claims are at least quite plausible and I suspect even likely.
- Many of the ingredients are published [the ones you know about as a bulleted list]
- Here are holes
  - AIs can read transcripts and determine "good" or "bad" results. - sometimes these are black and white, like failing to compile or generating an unexpected error - other times we are looking at the sentiment of the user, and basing too much importance on sentiment has lead to sycophancy -- with a sufficiently sophisticated model you could probably show it research on sycophancy and have it _better_ understand how to judge the facts of the matter rather than emotions.
  - Attributing blame (good and bad) in hindsight without counterfactuals. Humans are bad at this, models are too. They will get it wrong - but in evaluating the sessions, you can instruct teh evaluators to think deeply and determine if attribution is certain or not - if attribution is uncertain, then we don't reward or penalize the model for those tokens.
  - In the above cases, it doesn't have to be perfect - it just has to lead to a gradient that is generally pointing in the right direction. This is hand-wavy in terribly imprecise, but if the models are good enough that they are _more right than they are wrong_ on outcome labeling and blame attribution, then the models will improve. ... There are other tricks too – in the same session you can see the user correcting the model and having it specifically rewrite a document or change an approach. This happens often enough that there is signal there that can be used for training. 
- The thing I'm pointing out here is the plausibility (and I maintain _likelihood_) of compounding continual improvement and the fact that it will be available in any field that is legible to the models... which is all of them.
- (an aside - some of my readers that are deepest into this field will spot problems in my arguments - I hope you'll tell me about them because I want to learn more about all of this - please find me on LinkedIn https://www.linkedin.com/in/john-berryman-864b1713)



## So What Do We Do?

- Conclusions: What to do? I would say you should just know that this is a dynamic that is in play. Perhaps you can take advantage of it if you know it's coming. What would you build to help the world if you truly believed that anything was possible? Some people will aim the beam of intelligence in the right directions and we will see unprecedented developements in coming years – physics, biology, medicine, engineering, energy [what's good here?]

In any case, it's going to be ... an interesting next few years. Buckle up!


## Subscribe [don't make this a heading, just a sentence will do]

- Make recommendation to subscribe and point them toward subscription [(probably when they click there's a popup) - do this for the previous post too and make the subscribe pop-up a widget that is reusable and save this in my blogging skill /Users/johnberryman/projects/github/arcturus-labs/content-production/.agents/skills/arcturus-labs-content] 


# TODOS
- Deal with all []
-  let's figure out at the end how to make big box quotes - this has no images and it needs some to break up the text - lets add that to the skill too