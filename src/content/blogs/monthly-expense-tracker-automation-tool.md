---
title: Monthly Expense Tracker Automation Tool
slug: monthly-expense-tracker-automation-tool
excerpt: How I built a free Telegram-to-Notion expense tracker using Make.com, OpenRouter, and Groq.
date: 2026-12-17
readTime: 4 min read
category: Technology
image: https://res.cloudinary.com/yfhun3wh/image/upload/v1797530859/make_automation_ln0jee.jpg
featured: true
---
Hey everyone!

Welcome to another blog post! This time, I've built something you'll definitely want to implement in your daily routine, too.

It’s a monthly expense tracker automation tool!

First, let me explain the problem: I track my expenses to manage my finances easily. Trust me, it helps improve spending habits and prevents unnecessary expenses so I can direct money toward useful things. I used to manually write down every expenditure in my Notion tables (database) at the end of every week. You might think this process sounds tedious, and I felt the same for a long time—almost a year! 😅 Because of this, I would sometimes forget or delay writing down my expenses. Plus, the Notion mobile app is quite slow, which gave me another reason to procrastinate.

![Notion expense tracker table](https://res.cloudinary.com/yfhun3wh/image/upload/v1797530330/notion_ss_aovecz.png)

With the rise of free AI tools over the past few months, I thought: why not build a system where I can text or send a voice message and automatically store it in Notion without the hassle of typing?

And guess what? I built that exact feature for free!

Let’s see how.

First, I needed a decent automation tool with a solid free tier to run the system. I checked options like n8n, Zapier, and [Make.com](https://www.make.com/). Among these, I found [Make.com](https://www.make.com/) offered a generous free tier of 1,000 credits per month—more than enough to run our setup.

Automation tool: [Make.com](https://www.make.com/) (checked ✅)

We have two requirements: Text message -> Notion flow, and Voice message -> Notion flow.

We required free AI API keys for both.

So, I looked into several options. Many were decent, but OpenRouter and Groq provided generous free credits alongside a straightforward setup.

Note: I also tried Google AI Studio, but its response times were quite slow on the free models.

I decided to use:

OpenRouter for text AI, and Groq for voice-to-text translation. Remember, for voice messages, we must first convert the audio into text before converting it into structured data for Notion.

With the primary decisions made, I started building the workflow. After figuring everything out, I set up the entire flow in just an hour (I’ll talk more about this below).

![Make.com automation workflow](https://res.cloudinary.com/yfhun3wh/image/upload/v1797530330/make_ss_ziplng.png)

To briefly explain this workflow:

- Telegram watches for Update
- An if/else block checks whether the received message is text or voice.
- Text messages go straight to OpenRouter. For voice messages, Telegram downloads the file, an HTTP module sends it to Groq AI for voice-to-text conversion, and the resulting text forwards to OpenRouter.
- OpenRouter interprets the input and converts it into structured fields: Expense Item, Amount Spent, Expense Date, and Payment Method.
- We ensure that the data is parsed in JSON format.
- The JSON data passes to an Iterator module to format items for Notion fields.
- The formatted data gets sent to Notion.
- Once completed, Telegram replies with "Saved Successfully" for each saved row.

![Telegram expense logging messages](https://res.cloudinary.com/yfhun3wh/image/upload/v1797530330/tele_ss_p66nwr.png)

I also added error fallback modules so that if an issue occurs, Telegram notifies me so I can inspect it later.

Since Make.com updates its modules frequently, I had to consult ChatGPT, Make documentation, and YouTube videos to configure the flow. If you want to replicate this setup, the easiest approach is to upload a screenshot of this workflow to an AI chat like ChatGPT or Claude, and ask it to guide you step by step using the latest Make.com documentation.

On average, each flow execution consumes about 8–10 credits, allowing for roughly 100 logged expenses per month under the free tier. You can also send multiple expenses in a single text or voice message to save them together in one execution. Why use two separate AI API keys instead of just Groq? While you could use just one, splitting the workload between two services prevents hitting daily free-tier rate limits.

Now, wherever I am, I simply text or send a quick voice message on Telegram to log my expenses effortlessly.

Next, I am planning to automate my entire finance management system. This AI space is getting really exciting! Stay tuned for more blogs and grow along with me. Thank you for reading!

Until next time, stay focused and keep growing. 😉
