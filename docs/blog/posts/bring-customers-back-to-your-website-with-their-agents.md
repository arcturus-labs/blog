---
date: 2026-12-08
authors:
  - john-berryman
categories:
  - Agentic AI
  - User Experience
  - E-commerce
  - WebMCP
  - AI Product
description: "Customers are moving into chat, and a lot of businesses see AI agents as the thing destroying their website. Here's the twist: the way to win customers back is to invite their personal assistants in. See how WebMCP lets customers bring their own agent to your site, with a working real estate search demo to try."
title: "Bring Customers Back to Your Website – With Their Agents"
image: /blog/assets/bring-customers-back-to-your-website-with-their-agents/hero.jpg
---

# Bring Customers Back to Your Website – _With Their Agents_

Your customers are about to stop visiting your website. Not because they found a competitor – because they found a chat window.

![A worried shopkeeper stands in the doorway of his dark, closed shop while a customer and her small robot assistant hurry past toward a glowing CHAT storefront](./assets/bring-customers-back-to-your-website-with-their-agents/hero.jpg){ align=center width=100% }

In the very near future you will have your very own, always-on, personal AI assistant that knows every single thing about you. It will be extraordinarily capable, it will be connected to your personal accounts – calendar, email, notes, financial services, etc., and it will be able to perform all sorts of helpful tasks on your behalf. That's a good thing for you.

For online businesses, though, this could mean dark days. As customers start doing more and more through chat, the internet is going dark. People simply stop showing up to your website.

It doesn't have to be this way. Online businesses need to learn how to accommodate their customers' personal assistants – and in doing so, they can welcome those customers back to an engaging new experience.

<!-- more -->

## Dark Days

Losing the direct interaction with your customers hurts on two fronts. First, when customers interact with your data, _you're_ not part of the conversation. While your customers are chatting with their assistant, all that you see is an AI agent manipulating your web pages and APIs in ways that are not human-like. You are not able to get to know your own customers.

The customer suffers too, but they just don't know it. They end up with a sub-par experience in which information that might be clear on your website is communicated and often mistranslated through an agent that you do not control. Furthermore, chat is text-based, but some information can only be conveyed graphically.

So, dear online business, you are being anonymized and commoditized. Removed from your customers, you are reduced to waiting for a chat experience to somehow find your site and send a customer your way. This is no good!

## A Brighter Alternative

We don't have to go that route. There is a future where people still visit your website – not out of habit, but because your website provides a _better_ experience than chat.

The shift is simple: **Bring Your Own Agent (B.Y.O.A.)**. Build your website to accommodate both your human users and their AI assistants. Users can still type in text boxes and click buttons as they always have, but now they can also interact with your site in a _collaborative conversation_ with their assistant.

For this to work, the assistant has to be three things when it shows up at your site:

- **Environment-aware:** It can see what the user sees and follow along as things change – what's on screen, what got clicked, typed, filtered, or scrolled.
- **Environment-capable:** It picks up the skills and tools to interact with the site – driving the UI for the user, and even running queries in the background.
- **Truly _their_ agent:** Don't provide the users with a chatbot that is locked into your site. Let the users bring their very own assistant (B.Y.O.A. folks!). The user's personal assistant knows their preferences and current goals. It can also engage with resources outside of the website, making it easier for the user to get work done.

When your customers can bring their own assistant, it changes how work gets done. Instead of tossing a request over the fence and hoping the chatbot comes back with something sensible, your customer and their assistant work together on the same surface – _your website_. The customer talks through what they want, watches the agent work, jumps in and clicks around themselves, and the agent notices and adapts. It's faster and more intuitive for the user. And you are back in the loop with your customer!

## Enter WebMCP

So how does an assistant become aware of and capable in your website? With [WebMCP](https://github.com/webmachinelearning/webmcp) – a new browser standard that lets a web page hand its assistant a set of tools. (If you know MCP, this is a similar idea, except it runs in the browser tab instead of on a backend server.)

The standard is simple. Your page registers tools, and each tool has a name, a plain-English description, a schema for the inputs, and a function to run. It's as simple as this:

```js
document.modelContext.registerTool({
  name: "search_properties",
  description: "Search the listings with keywords and filters.",
  inputSchema: { /* JSON Schema for the filters */ },
  async execute(args) { /* do the search – on the page the user is looking at */ }
});
```

When the user's assistant shows up, it sees those tools and can use them. Because the tools run _inside_ your page, they can read and modify the webpage, providing the AI assistant with site-specific capability and awareness. And because WebMCP tools are just JavaScript that you embed into the webpage, you don't have to build and host a separate backend service.

## Example – Real Estate Search

Let's make this concrete with an example real estate site, think Zillow. You type some text in a box, you click facets to narrow things down, and you scroll through the results. That's the traditional website experience.

![A traditional property search page: search box, facets sidebar, and listing cards](./assets/bring-customers-back-to-your-website-with-their-agents/property_search_traditional.png)

This default experience can be frustrating. Without hunting around and experimenting, it's not obvious what control you have or how it works. Does a filter for "3 bedrooms" mean three or more? Does the keyword search look at the description, or just the title? When the filter is labeled "Condo," is it the same definition as yours?

Now imagine telling an expert guide from the site what you want and allowing them to help you navigate the details. With a well-designed agent interface (WebMCP tools), the user's assistant becomes this expert guide. They will be able to ask clarifying questions as necessary and filter the listings down in seconds. That's the power of a _collaborative user experience_.

Here's how it goes. The user tells their assistant what they want:

> I need something for my wife, two kids, and maybe an extra room for a guest. I'm hoping to find something under $750K.

The assistant works out what that means (four bedrooms or more, under $750K), turns it into the right filters, and updates the site right in front of the user.

![The user's request in the assistant, and the site's filters and results updated to match](./assets/bring-customers-back-to-your-website-with-their-agents/assistant_request_to_filters.png)

And because this is a conversation, the agent has an opportunity to explain itself and present its own commentary. _The agent's behavior is something that the site owner can influence with the proper WebMCP definitions._

The conversation continues:

> Actually, I'm looking for something downtown. And I prefer anything that's newer on the market.

The assistant changes the sorting to "Newest First" and adds "downtown" in the search box. This saves the user time, because they might not have noticed the sorting selector at the top right, and they might have been confused about how to search for downtown homes.

![The follow-up request: the assistant sorts by newest and searches "downtown"](./assets/bring-customers-back-to-your-website-with-their-agents/assistant_followup_sort_and_keyword.png)


!!! note "Now You Try"

    Give it a shot yourself! [Copy the prompt](https://demos.arcturus-labs.com/webmcp-home-search){ data-copy-link data-copy-text="Use the built-in browser to open https://demos.arcturus-labs.com/webmcp-home-search and help me find a house." data-copy-message="Paste the prompt into your ChatGPT desktop app to try the demo." } and paste it into the ChatGPT desktop app.

    Be creative. Try something sassy: "Help me find a big ass house." See how the assistant turns _that_ into a set of filters!
    
    The assistant can provide useful analysis as well. Ask it to summarize the types of properties that are available with the current filters.


## How We Built This Demo

The demo is a standard search application of the kind that powers most e-commerce sites: a search box, a facets sidebar, a sort dropdown, and a grid of listing cards. It's a Next.js app with a small search endpoint and fake data. There is nothing agent-specific about it, and that's the point. Your website is already a great place to start. It's the experience your users already know, so don't throw it out. Just augment it by making it accessible to AI.

We do this by giving the assistant tools that help it access the site. The demo exposes three. The first is `search_properties`, which does what the search box and facets do, but with structured inputs. ([full source here](https://github.com/arcturus-labs/blog/blob/main/demo-apps/agentic-web-search/components/SearchTools.tsx#L56))

```tsx
useWebMCP({
  name: 'search_properties',
  description: 'Search the inventory with keywords and filters. Return up to 30 listings and full-search facets; optionally update the user’s page.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Literal keywords, not a natural-language request.' },
      property_type: { type: 'array', items: { type: 'string', enum: ['house', 'condo', 'apartment', 'townhouse'] } },
      bedrooms: { type: 'array', items: { type: 'string', enum: ['0', '1', '2', '3', '4', '5'] } },
      min_price: { type: 'integer', minimum: 0 },
      max_price: { type: 'integer', minimum: 0 },
      min_sqft: { type: 'integer', minimum: 0 },
      max_sqft: { type: 'integer', minimum: 0 },
      sort: { type: 'string', enum: ['relevance', 'price_asc', 'price_desc', 'newest'] },
      update_page: { type: 'boolean', description: 'True to show this search to the user; false for background research.' },
    },
    required: ['update_page'],
    additionalProperties: false,
  },
  annotations: { untrustedContentHint: true }, // listing text is user-generated, so don't trust it
  async execute(args) {
    // Run the same search the UI runs, against the same backend.
    // If update_page is true, push the criteria into the URL so the page re-renders and
    // the user sees exactly what the assistant is looking at.
    // Either way, return up to 30 listings, the total match count, and the facets.
  },
})
```

Two design choices are worth pointing out. First, the schema is the same set of controls your users already have in the UI – the assistant just gets to fill them in directly. Second, the `update_page` flag. When it's `true`, the assistant drives the page in front of the user, allowing them to see the page update. This facilitates the **collaborative experience**. When `update_page` is `false`, the assistant sees the search results, but the page is not updated. This allows the assistant to perform background research without disturbing what the user is looking at.

The second tool is how the assistant remains aware of what the user is doing:

```tsx
useWebMCP({
  name: 'is_dirty',
  description: 'Check whether the user changed the search page since the agent last updated it. When changed, return the current search and results.',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  annotations: { readOnlyHint: true, untrustedContentHint: true },
  async execute() {
    // Compare the page's current search state to the state after the assistant's last search.
    // If nothing changed, return { dirty: false }.
    // If the user changed something, return what they're looking at now.
  },
})
```

That's the "you're both working on the same site" part. The user can click a filter at any time, and the assistant can find out about it. (To be honest, I think there is something lacking in the protocol here though. If the state of the site changes, I would like to push that to the agent. It's just that pushing data to the agent comes with the risk of prompt injection if handled incorrectly. There is ongoing discussion in the WebMCP community to address this.)

The third tool, `get_instructions`, is how the assistant learns the site's manners. It returns the site's `llms.txt` – a plain-text guide to how the site works and how the assistant should behave – and its description tells the assistant to call it first, before anything else.

The whole thing lives in one component that renders nothing. We drop `<SearchTools />` into the page and we're done. ([See where it's added to the page](https://github.com/arcturus-labs/blog/blob/main/demo-apps/agentic-web-search/app/page.tsx#L227) and [the full implementation](https://github.com/arcturus-labs/blog/blob/main/demo-apps/agentic-web-search/components/SearchTools.tsx).)

## Bring Your _Own_ Agent – B.Y.O.A.

Something is missing from this demo – personalization. If your website has a built-in chat assistant, then you place your users in a position where they are required to explain their situation in detail because the site chat assistant has no context. Worse yet, users might resort to copy-pasting context into the chat. _No bueno!_

Fortunately, this comes for free because WebMCP allows your customer to bring their very own personal AI assistant to the page with them – B.Y.O.A. It knows where they live, their preferences, and their current context. So on an actual real estate website, a user might be able to skip the first part of the conversation entirely and say something like:

> Based upon my text messages with my wife this morning, find some houses that you think we might like.

The second benefit of B.Y.O.A. is that when it's your user's agent, it's _their_ token spend and it's their own prerogative to use it how they want – including outside of your website. Imagine searching for a new house and then saying to the assistant:

> That second house looks great. Tell me about the neighborhood. Is it safe? Are there good schools? Is it close to a grocery store?

Your website can't answer any of this. But your user's assistant can track this information down with no problem at all. So now your user stays focused on the experience of your website, and when they have other questions that earlier would have pulled them away, _now_ they don't have to leave!

Go back to the demo and try it again. This time, take advantage of what your own assistant already knows about you. Ask it to find houses based on your family and your preferences. Then pick a listing and ask something the site could never answer on its own.

## What's Next?

Your customers are moving into chat as we speak, but new standards are emerging, and if you act _now_ then you will be an early adopter of the solution. ChatGPT's desktop app supports WebMCP today, and both Chrome and Edge are running it as an origin trial. WebMCP is not an adopted standard yet, but the players behind it are strongly motivated to see it go through. Google, with its advertising business model, _certainly_ doesn't want the internet to go dark to humans, and I'd bet you that the sites that show up early will be rewarded with more attention. Just a guess. Expect WebMCP to be available in browsers in early 2027.

![The same shopkeeper welcomes the customer and her small robot assistant into his now-open shop, where they browse and explore](./assets/bring-customers-back-to-your-website-with-their-agents/resolution.jpg){ align=center width=100% }

This is only the beginning. There's no reason that this **collaborative experience** has to stop at the browser. As AI enters the consumer market, personal assistants will increasingly live on their phones and will follow them into real life. For businesses that blend online and in-person experiences, that is a very interesting future! Imagine extending WebMCP to be geolocation-aware, providing a **collaborative experience** in brick-and-mortar stores and at public events. 

If you're interested in adopting WebMCP, then let's chat! Reach me at [john@arcturus-labs.com](mailto:john@arcturus-labs.com). There are other promising technologies attacking this problem from the opposite direction – MCP Apps allows you to bring your experience into the assistant's chat. I'll be covering MCP Apps in a post coming soon, so subscribe to be the first to know.


And if you want to keep following along, [subscribe](#subscribe) and you'll be the first to know when I post more.
