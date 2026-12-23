/* Long-form guide pages -----------------------------------------------------------------
   Informational articles that live at their own URL under /blog, so each one is
   indexable, linkable and cited separately from the product pages they support.
   Same entry shape as every other marketing page: path / section / renderer /
   meta / hero / overview / sections / faq. `article` adds Article JSON-LD and
   `og:type=article` via MarketingPage + usePageMeta.
   --------------------------------------------------------------------------------- */

export const GUIDE_PAGES = [
  /* ── WhatsApp automation ────────────────────────────────────────────────── */
  {
    path: "/blog/whatsapp-automation-guide",
    section: "Resources",
    renderer: "standard",
    article: { published: "2026-12-23" },
    meta: {
      title: "WhatsApp Automation Guide — Tools, Triggers & Rules | Madhura",
      description:
        "What WhatsApp automation is, which tasks to automate first, how triggers, templates and the 24-hour window work, and how to choose a WhatsApp automation tool.",
    },
    hero: {
      badge: "Resources · Guide",
      title: "WhatsApp automation, explained for the people who run it.",
      subtitle:
        "Automation on WhatsApp is not a magic reply bot. It is a set of rules about who gets which message, when, and what happens when they answer. This guide covers the message types that decide what you may automate, the tasks worth automating first, how a tool executes a journey, and how to tell whether it is working.",
      points: [
        "What can and cannot be automated on WhatsApp",
        "The 24-hour window, templates and opt-in",
        "Which tasks to automate first",
        "How to measure an automation honestly",
      ],
      primaryCta: { label: "Explore WhatsApp automation", to: "/product/automations" },
      secondaryCta: { label: "Book a demo", to: "/demo" },
    },
    stats: [
      { value: "24h", label: "Customer-service window", note: "free-form replies inside it, template outside" },
      { value: "3", label: "Template categories", note: "marketing, utility, authentication" },
      { value: "1", label: "Contact record", note: "shared by inbox, automation and CRM" },
      { value: "0", label: "Opt-ins you may skip", note: "consent comes first, every time" },
    ],
    overview: {
      heading: "What WhatsApp automation actually means",
      paragraphs: [
        "WhatsApp automation is software that sends, receives or routes WhatsApp messages on rules instead of by hand. A rule looks like a sentence: when a new order is created, send the customer an approved order template; if they reply asking about delivery, hand the thread to the support queue. The software executes the sentence, records what happened, and lets a human take over at any point.",
        "That is a narrower definition than the marketing usually implies, and a more useful one. It means an automation is only as good as its trigger, its message, and its escape hatch to a person. Everything else is configuration.",
      ],
      bullets: [
        "Triggers: an inbound message, a webhook event, a tag, a date or a payment status",
        "Conditions: who the contact is, what they bought, their consent state, business hours",
        "Actions: send an approved template, send a free-form reply, tag, assign, branch or wait",
        "Handoff: move the thread to a human with the transcript and context attached",
      ],
    },
    sections: [
      {
        heading: "What can you automate on WhatsApp?",
        paragraphs: [
          "Almost anything that is a repeatable decision. The common starting points are the messages teams already send by copy-paste: order updates, appointment reminders, payment links, welcome messages, abandoned-cart nudges and first-line answers to frequent questions.",
          "The constraint is not imagination; it is WhatsApp's rules. Every automated outbound message is either a free-form reply inside an active customer-service window or an approved template outside one. Marketing messages need opt-in. Opt-outs must be honoured. A platform that enforces those rules at send time is doing you a favour, because a number that sends without consent loses its quality rating and eventually its ability to send at all.",
        ],
        bullets: [
          "Reply and route: instant acknowledgement, FAQ answers, queue assignment",
          "Follow up: drip sequences, reminders, re-engagement, payment recovery",
          "Update: order, delivery, appointment and invoice status messages",
          "Qualify: ask structured questions, score the answers, route the lead",
          "Hand off: escalate to a human when the customer is frustrated or the topic is sensitive",
        ],
      },
      {
        heading: "The two message types decide what you can automate",
        paragraphs: [
          "Inside a 24-hour customer-service window that starts when the customer messages you, you can reply with free-form text, media and interactive buttons. Outside that window you must use a template Meta has approved, filed under a category such as utility, marketing or authentication. This single rule shapes every automation design.",
          "Practically: a journey that reacts to a customer's reply can be conversational. A journey that starts on your own schedule, such as a renewal reminder three days before a due date, must be template-based and consented. Build the template first, get it approved, then wire it into the trigger.",
        ],
        bullets: [
          "Consent first: marketing templates need opt-in, and opt-out must stop every journey",
          "Template first: an automation cannot send wording Meta has not approved",
          "Respect quiet hours and frequency caps so a recovery flow and a promo do not collide",
          "Keep the escape hatch: any reply should be able to reach a person",
        ],
      },
      {
        heading: "Which tasks should you automate first?",
        paragraphs: [
          "Start where volume is high, the answer is stable, and a mistake is cheap to correct. A first automation that resolves 40% of routine questions is worth more than an elaborate journey nobody has audited.",
        ],
        bullets: [
          "1. Instant acknowledgement with a real next step, not just 'we received your message'",
          "2. Order, delivery and appointment updates, driven by webhook events",
          "3. Payment and renewal reminders with a link that survives a failed payment",
          "4. Lead qualification that asks three questions before a human gets involved",
          "5. Abandoned-cart or abandoned-application follow-up with a hard stop on purchase",
          "6. Re-engagement for dormant contacts who still have valid consent",
        ],
      },
      {
        heading: "How a WhatsApp automation tool executes a journey",
        paragraphs: [
          "A robust tool runs the same loop every time: a trigger fires, conditions are evaluated, an action executes, a delay waits, and the run either finishes or branches. Each run should be inspectable afterwards, with the payload at every node, so a wrong message can be traced to a wrong condition instead of a shrug.",
          "Retries matter too. Webhooks fail, APIs rate-limit, and a payment confirmation can arrive twice. Idempotent actions, retry with backoff, and a visible failure queue are the difference between an automation you trust and one you watch manually.",
        ],
        bullets: [
          "Run history per contact: path taken, node timestamps, message IDs",
          "Dry-run or test mode before publishing to a live audience",
          "Versioned drafts so a published journey can be changed deliberately",
          "Alerting when a node starts failing, not when a customer complains",
        ],
      },
      {
        heading: "Automation, chatbot or flow: what is the difference?",
        paragraphs: [
          "The terms overlap, but the shapes differ. An automation is event-driven: something happened, so a sequence runs. A chatbot interprets free text and decides how to answer. A flow is a structured in-chat form, with buttons, lists and input screens, that collects or confirms information. The best WhatsApp stacks combine all three and hand off to a human when none of them should continue.",
          "If you are choosing a platform, ask which of the three it actually ships, and whether they share one contact record. Three separate tools that each keep their own copy of the customer is how teams end up messaging the same person twice.",
        ],
      },
      {
        heading: "How to measure whether it is working",
        paragraphs: [
          "Vanity metrics flatter an automation. The useful ones tell you whether it saved work without costing trust.",
        ],
        bullets: [
          "Delivery, read and reply rates per template, not just per campaign",
          "Containment: share of conversations resolved without a human",
          "Handoff quality: how often the human has to ask for information already collected",
          "Opt-out and block rates, watched per automation, not only per month",
          "Time to first response and resolution time before and after the change",
          "Revenue or saved hours attributed to a specific journey, with the method written down",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Most failures come from skipping the boring parts rather than from bad copywriting.",
        ],
        bullets: [
          "Buying a list or importing contacts without recorded consent",
          "Blasting a marketing template to the whole database on day one",
          "No frequency cap, so four automations message the same person in one day",
          "No human handoff, leaving an angry customer in a loop",
          "No quiet hours, sending payment reminders at midnight",
          "No run history, so nobody can explain what the system did",
        ],
      },
    ],
    faq: [
      {
        q: "Is WhatsApp automation allowed?",
        a: "Yes, through the WhatsApp Business Platform and its official API, provided you follow WhatsApp's Business Messaging Policy: opt-in consent, approved templates for business-initiated messages, honouring opt-outs and respecting the customer-service window. Tools that automate a personal WhatsApp account risk having the number banned.",
      },
      {
        q: "Do I need the WhatsApp Business API to automate?",
        a: "For a business that wants multiple agents, templates, webhooks and reliable automation at scale, yes. The WhatsApp Business app is meant for one phone and one operator, and it does not offer the API that a CRM or automation engine needs. The Business API is the official programmatic route.",
      },
      {
        q: "Can a chatbot and an automation run together?",
        a: "They should. A typical design is an automation that triggers on a new lead, a chatbot that answers the first questions, a flow that collects structured details, and a handoff to a human with everything attached. The shared contact record is what keeps the pieces from contradicting each other.",
      },
      {
        q: "How long does it take to launch the first automation?",
        a: "A single reply-and-route automation can be live the same day; template-based journeys take longer because each template must be written and approved by Meta first. A common timeline is a week for the first useful journey and a month before the team trusts it without watching.",
      },
    ],
    related: ["/product/automations", "/product/flows", "/product/ai-chatbot"],
  },

  /* ── WhatsApp CRM ───────────────────────────────────────────────────────── */
  {
    path: "/blog/whatsapp-crm-guide",
    section: "Resources",
    renderer: "standard",
    article: { published: "2026-12-23" },
    meta: {
      title: "WhatsApp CRM Guide — What It Is & How to Choose | Madhura",
      description:
        "What a WhatsApp CRM is, how it differs from the WhatsApp Business app and a generic CRM, the features that matter, and how to choose one for one or many branches.",
    },
    hero: {
      badge: "Resources · Guide",
      title: "WhatsApp CRM: what it is, and how to choose one.",
      subtitle:
        "A WhatsApp CRM keeps the customer record, the conversation and the follow-up in the same place. This guide explains what that means in practice, how it differs from the WhatsApp Business app and from a generic CRM with a WhatsApp integration, and the criteria that decide whether a tool will still fit you at five branches.",
      points: [
        "WhatsApp CRM vs the Business app vs a generic CRM",
        "The features that actually matter day to day",
        "Multi-branch and consent considerations",
        "A shortlist you can test in an afternoon",
      ],
      primaryCta: { label: "Explore Madhura CRM", to: "/product/crm" },
      secondaryCta: { label: "Book a demo", to: "/demo" },
    },
    stats: [
      { value: "1", label: "Record per customer", note: "threads, deals and tags on it" },
      { value: "24h", label: "Reply window", note: "the CRM should show it" },
      { value: "2", label: "Things that must never split", note: "conversation and consent state" },
      { value: "9", label: "Columns in the hub", note: "product, solutions, platform, resources and more" },
    ],
    overview: {
      heading: "What a WhatsApp CRM is",
      paragraphs: [
        "A WhatsApp CRM is a customer relationship management system built around WhatsApp as the main channel. Each contact has one record: their number, name, tags, consent state, conversation history, deals and notes. Every message, campaign reply and automation run writes to that record, so agents and managers see the same truth.",
        "The word 'CRM' is doing two jobs here. It is the pipeline and contact database sales teams expect, and it is the inbox support teams live in. A WhatsApp CRM earns the name when those are not two applications glued together.",
      ],
    },
    sections: [
      {
        heading: "WhatsApp CRM vs the WhatsApp Business app",
        paragraphs: [
          "The WhatsApp Business app is designed for one operator on one phone. It can label chats, set quick replies and a catalog, but it has no shared inbox, no roles, no API and no real reporting. When a second person joins, it stops working: two agents on one account means double replies and invisible ownership.",
          "A CRM sits on the WhatsApp Business API instead. Multiple agents work the same number with assignment and collision detection, templates are managed centrally, and webhooks connect orders, payments and other systems. The trade-off is setup: the number must be registered, the business verified, and templates approved.",
        ],
      },
      {
        heading: "WhatsApp CRM vs a generic CRM with a WhatsApp integration",
        paragraphs: [
          "A generic CRM treats WhatsApp as one more channel to log. That works for record-keeping and badly for operations: the inbox is usually thin, template management is bolted on, and the 24-hour window is an afterthought. You end up paying for two systems and reconciling them by hand.",
          "The test is simple. Ask where an agent would reply to a customer, where a template is approved, and where the opt-out is recorded. If the answer is three different products, you have an integration, not a CRM.",
        ],
        bullets: [
          "One system: reply, template, consent and pipeline in the same interface",
          "Permission-aware: a branch manager should not read another branch's threads",
          "Auditable: every export, deletion and assignment in a log",
          "Honest about the window: the composer changes behaviour when it closes",
        ],
      },
      {
        heading: "The features that matter day to day",
        paragraphs: [
          "Feature lists are long and most of them are irrelevant on a Tuesday morning. These are the ones teams actually use.",
        ],
        bullets: [
          "Shared inbox with assignment, internal notes and collision detection",
          "One contact record with tags, custom fields, lifecycle stage and consent history",
          "Template management with variables, media and approval status",
          "Broadcast campaigns with throttled delivery and per-message analytics",
          "Automation and chatbot with a human handoff path",
          "Pipeline and activities attached to the conversation, not a separate tab",
          "Roles and branch scoping with an audit trail",
          "Exports, backups and a documented retention policy",
        ],
      },
      {
        heading: "If you run more than one branch",
        paragraphs: [
          "Multi-branch is where cheap tools break. The questions to ask: can each branch own its numbers, templates, business hours and team? Can a customer be kept in one shared directory without exposing every branch's threads? Does leadership get a consolidated report without logging into each branch? Is billing one invoice or five?",
          "If the answers are no, you will end up with one workspace per branch and a spreadsheet in the middle. That is a legitimate architecture, but choose it deliberately.",
        ],
      },
      {
        heading: "How to choose: a one-afternoon shortlist",
        paragraphs: [
          "Write down the three flows that hurt most today, then test each candidate against them with real data before you sign.",
        ],
        bullets: [
          "Import a real contact list and see whether consent state survives the import",
          "Send one template and read the per-message status report",
          "Reply inside and outside the 24-hour window and watch the composer adapt",
          "Create a second branch and check what it can see",
          "Invite a support agent and a salesperson: do their permissions differ sensibly?",
          "Export everything: contacts, threads, reports. If export is hard, that is a signal",
          "Ask what happens to your data when you leave, and read the answer in the contract",
        ],
      },
      {
        heading: "Pricing, honestly",
        paragraphs: [
          "WhatsApp CRM pricing usually has two layers: the platform subscription (often per seat, branch or conversation volume) and Meta's own WhatsApp message charges, which are separate and passed through. Compare the total, not the headline. A cheaper subscription with poor deliverability can cost more in wasted sends than a higher one that meters properly.",
        ],
      },
    ],
    faq: [
      {
        q: "Is a WhatsApp CRM the same thing as a shared inbox?",
        a: "No. A shared inbox is the conversation surface; a CRM adds the contact record, pipeline, activities and reporting around it. Good products bundle both. If a vendor only ships the inbox, you will still need a system of record for the customer.",
      },
      {
        q: "Can I use a WhatsApp CRM with my existing number?",
        a: "Usually you register a number for the WhatsApp Business API, or migrate an existing Business app number. The exact rules depend on how the number is currently used, so confirm with the vendor before you port the number your customers already know.",
      },
      {
        q: "Does a WhatsApp CRM replace my sales CRM?",
        a: "It can replace the parts that live in the conversation: pipeline, activities, notes and follow-up. Larger companies often keep a heavyweight CRM and sync it through an API. Ask whether two-way sync exists and what the source of truth is for each field.",
      },
      {
        q: "What about consent and data protection?",
        a: "Opt-in must be recorded, opt-out enforced, and the data processing terms agreed before you send. Ask for the DPA, the subprocessor list and the retention policy, and read them. A CRM holds a lot of personal data; the paperwork is part of the product.",
      },
    ],
    related: ["/product/crm", "/product/live-inbox", "/pricing"],
  },

  /* ── WhatsApp Business API ──────────────────────────────────────────────── */
  {
    path: "/blog/whatsapp-business-api-guide",
    section: "Resources",
    renderer: "standard",
    article: { published: "2026-12-23" },
    meta: {
      title: "WhatsApp Business API Guide — Setup, Pricing & Templates | Madhura",
      description:
        "What the WhatsApp Business API is, who needs it, how Cloud API onboarding works, what templates and the 24-hour window change, and how message pricing fits your CRM bill.",
    },
    hero: {
      badge: "Resources · Guide",
      title: "The WhatsApp Business API, without the hand-waving.",
      subtitle:
        "The API is what turns WhatsApp from a phone into a business channel: multiple agents, approved templates, webhooks and automation. This guide covers who needs it, what onboarding involves, and the two rules that shape every integration - template approval and the 24-hour window.",
      points: [
        "What the API is and who actually needs it",
        "Cloud API onboarding in plain steps",
        "Templates, categories and the 24-hour window",
        "How Meta's message charges relate to your CRM bill",
      ],
      primaryCta: { label: "WhatsApp Business API setup", to: "/platform/whatsapp-business-api" },
      secondaryCta: { label: "Talk to sales", to: "/company/contact" },
    },
    stats: [
      { value: "24h", label: "Service window", note: "starts with the customer's message" },
      { value: "3", label: "Template categories", note: "utility, marketing, authentication" },
      { value: "Cloud", label: "API hosting", note: "Meta runs the infrastructure" },
      { value: "1", label: "Number per business phone", note: "plan limits apply" },
    ],
    overview: {
      heading: "What the WhatsApp Business API is",
      paragraphs: [
        "The WhatsApp Business API is the programmatic interface to WhatsApp, built for businesses that need more than one phone. Through it, software can send and receive messages, manage templates, and subscribe to webhooks for delivery status and inbound replies. Meta hosts the Cloud API version; platforms like Madhura connect to it on your behalf.",
        "It is not an app you install. It is infrastructure that a CRM, helpdesk or automation platform uses - which is why the useful question is rarely 'which API?' and usually 'which platform on top of it fits my team?'.",
      ],
    },
    sections: [
      {
        heading: "Who actually needs the API",
        paragraphs: [
          "If one person answers WhatsApp on one phone, the Business app is enough. The API starts paying for itself when any of these are true.",
        ],
        bullets: [
          "More than one agent needs to reply to the same number",
          "You want order, payment or appointment events to send messages automatically",
          "You need approved templates for outbound messages outside the 24-hour window",
          "You want delivery, read and failure data per message instead of a read receipt",
          "You run several branches or brands and need separate numbers and permissions",
          "You need an audit trail for who sent what",
        ],
      },
      {
        heading: "Onboarding: what the process involves",
        paragraphs: [
          "The details change over time, so treat this as the shape rather than the exact clicks. You need a Meta business account, a business that can be verified, a phone number that is not already active on another WhatsApp account, a display name that follows Meta's rules, and a platform that walks the registration. Meta documents each step in its Cloud API docs; your provider should show the same steps inside the product.",
        ],
        bullets: [
          "Business verification with matching legal name and address",
          "A dedicated number, registered and verified by code",
          "A display name that passes review",
          "Payment setup for message charges, where required by your region",
          "Templates submitted for approval, category by category",
          "Webhook subscriptions configured for inbound messages and status",
        ],
      },
      {
        heading: "Templates and categories",
        paragraphs: [
          "Business-initiated messages must use templates Meta has approved. Templates are filed under categories that determine both policy and price: utility for transactional updates such as orders or appointments, marketing for promotions and re-engagement, and authentication for one-time codes. Approval is not permanent - a template can be paused if users block or report it, and your number's quality rating watches the aggregate.",
          "Write templates the way you write a subject line: short, specific, useful. A marketing template disguised as a utility one is a common own goal; review is exactly what Meta does to catch it.",
        ],
      },
      {
        heading: "The 24-hour window, which you must design around",
        paragraphs: [
          "When a customer messages you, a 24-hour customer-service window opens in which you can reply with free-form text, media and interactive elements. When it closes, you may only send an approved template until the customer writes again. Every inbox should show the window state, and every automation should know whether it is sending a session reply or a template.",
          "This is why 'reply fast' is not merely good service - it is the difference between a cheap conversational answer and a template send.",
        ],
      },
      {
        heading: "How WhatsApp message pricing fits your bill",
        paragraphs: [
          "Meta charges for WhatsApp messages, separately from whatever your CRM subscription costs. The exact rate card depends on category, recipient region and current pricing model, and it has changed more than once - check Meta's current pricing page rather than trusting a blog post (including this one) for numbers.",
          "The operational takeaway is stable: keep conversations inside the window, segment by consent, avoid unnecessary template sends, and watch the per-message report. A CRM that meters and reports your sends is how you keep that bill from becoming a surprise.",
        ],
      },
      {
        heading: "Choosing a platform on top of the API",
        paragraphs: [
          "The API is a commodity; the software around it is not. Compare platforms on the work you will do every day.",
        ],
        bullets: [
          "Shared inbox with assignment and collision detection",
          "Template lifecycle: draft, submit, track status, version",
          "Automation with run history and a human handoff",
          "Contact record and consent history in one place",
          "Multi-branch permissions and consolidated reporting",
          "Transparent message pricing and per-message reporting",
          "A documented API of its own, so you are not trapped",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need a developer to use the WhatsApp Business API?",
        a: "Not if you use a platform. The API itself is developer-facing, but a CRM or automation product wraps it in screens: connect the number, write templates, reply from the inbox. You need developers when you build your own integration or connect systems through webhooks.",
      },
      {
        q: "Can I keep my existing WhatsApp number?",
        a: "Often, but not always - a number already active on WhatsApp cannot simply be reused everywhere, and the exact migration rules depend on how it is currently used. Confirm with your platform before you move the number your customers already know.",
      },
      {
        q: "Is the WhatsApp Business API free?",
        a: "The API itself is free to connect, but messages are charged by Meta under its current pricing model, and your CRM platform charges its own subscription. Budget for both layers.",
      },
      {
        q: "What is the difference between the Business app and the API?",
        a: "The app is a single-operator phone client. The API is infrastructure for software: many agents, templates, webhooks and automation. The app suits a small shop; the API suits a team running WhatsApp as a channel.",
      },
    ],
    related: ["/platform/whatsapp-business-api", "/pricing", "/developers"],
  },

  /* ── Bulk WhatsApp messages ─────────────────────────────────────────────── */
  {
    path: "/blog/bulk-whatsapp-messages-guide",
    section: "Resources",
    renderer: "standard",
    article: { published: "2026-12-23" },
    meta: {
      title: "Bulk WhatsApp Messages — How to Send Safely | Madhura",
      description:
        "How to send bulk WhatsApp messages legally: opt-in, approved templates, pacing, quality rating and the mistakes that get numbers blocked, with a practical checklist.",
    },
    hero: {
      badge: "Resources · Guide",
      title: "Bulk WhatsApp messages without losing the number.",
      subtitle:
        "Broadcasts are legitimate when the audience asked for them and the sending respects WhatsApp's rules. They are risky when they do not. This guide covers consent, templates, pacing, quality rating and a checklist to run before the first send.",
      points: [
        "What 'bulk' legally means on WhatsApp",
        "Why numbers get blocked or restricted",
        "Pacing, segmentation and quality rating",
        "A pre-send checklist",
      ],
      primaryCta: { label: "Explore broadcast campaigns", to: "/product/campaigns" },
      secondaryCta: { label: "See templates", to: "/product/templates" },
    },
    stats: [
      { value: "1", label: "Rule that matters most", note: "opt-in before every marketing send" },
      { value: "3", label: "Template categories", note: "marketing, utility, authentication" },
      { value: "24h", label: "Free-form window", note: "after that, template only" },
      { value: "0", label: "Excuses for buying a list", note: "quality rating remembers" },
    ],
    overview: {
      heading: "What bulk messaging means on WhatsApp",
      paragraphs: [
        "Bulk messaging is sending one message to many people - a broadcast. Done on WhatsApp's official platform with consent and approved templates, it is a normal business tool for order updates, reminders, announcements and promotions. Done by scripting a personal account or a cracked client, it is spam with a technical wrapper, and the number gets restricted.",
        "The distinction is not volume. It is permission, content and pacing.",
      ],
    },
    sections: [
      {
        heading: "Consent is the whole game",
        paragraphs: [
          "Every recipient must have opted in to receive messages from your business, and marketing consent must be specific enough to be meaningful - a checkbox at checkout beats a phone number harvested from a form. Record when and how consent was given, and enforce opt-out immediately across every automation, not just the campaign that received the STOP.",
        ],
        bullets: [
          "Capture consent with a timestamp, source and the exact wording shown",
          "Honour STOP, UNSUBSCRIBE and any reasonable paraphrase, not just exact keywords",
          "Keep a suppression list that every journey checks",
          "Re-confirm stale consent before a big re-engagement send",
        ],
      },
      {
        heading: "Why numbers get blocked or restricted",
        paragraphs: [
          "WhatsApp watches how recipients behave: blocks, reports and low engagement lower your quality rating, and a number with a poor rating can have its messaging limits cut or template sends paused. The usual causes are buying lists, sending marketing templates to people who never opted in, sudden volume spikes, and ignoring replies.",
        ],
        bullets: [
          "Purchased or scraped lists",
          "Marketing content sent as a utility template",
          "A cold blast to the entire database",
          "No opt-out handling, or opt-outs that only apply to one flow",
          "Ignoring inbound replies while the broadcast continues",
        ],
      },
      {
        heading: "Templates, categories and pacing",
        paragraphs: [
          "Outbound broadcasts outside the 24-hour window use approved templates. Keep them short, name the product or order, and make the call to action obvious. Then pace the send: deliver in waves against your number's limits instead of dumping thousands of messages in a minute, and stop the campaign if failures or blocks spike.",
          "Segmentation is not only a targeting nicety - it is risk control. Smaller, better-matched audiences reply more, report less, and keep the quality rating healthy.",
        ],
      },
      {
        heading: "Before, during and after: a practical checklist",
        paragraphs: [
          "Run this checklist before every large send, and keep the report after it.",
        ],
        bullets: [
          "Before: consent source documented, template approved, audience deduplicated and suppressed against opt-outs",
          "Before: a test send to internal numbers, including the reply path",
          "During: delivery, read, failure and block rates watched in near real time with a stop rule",
          "During: replies routed to a queue with people in it",
          "After: opt-out rate per segment compared with the previous send",
          "After: revenue or outcomes attributed with a stated method, not a screenshot",
        ],
      },
      {
        heading: "How much WhatsApp bulk messaging costs",
        paragraphs: [
          "Two layers, as always: Meta charges per message under its current rate card, and your platform charges for seats, branches or volume. Marketing templates typically cost more than utility ones, and rates vary by country. Check Meta's current pricing directly; the only durable advice is to send less, better, to people who asked.",
        ],
      },
    ],
    faq: [
      {
        q: "Is bulk WhatsApp messaging allowed?",
        a: "Yes, with consent and approved templates on the WhatsApp Business Platform. No, without them - sending unsolicited bulk messages violates WhatsApp's Business Messaging Policy and risks the number being restricted.",
      },
      {
        q: "How many messages can I send at once?",
        a: "It depends on your number's messaging limits, which Meta sets and adjusts based on usage and quality. A platform that meters and throttles delivery is doing you a favour; ask what your current limit is rather than assuming.",
      },
      {
        q: "Will a broadcast get my number banned?",
        a: "Not if recipients opted in, templates are approved and categories are honest, pacing is sensible and opt-outs are honoured. The numbers that get restricted are usually the ones that skipped consent or ignored behaviour signals.",
      },
      {
        q: "What about WhatsApp groups or a personal account?",
        a: "Groups are limited in size and are not a business broadcast channel; automating a personal account with unofficial libraries is the fastest way to lose the number. Use the official platform and a CRM built on it.",
      },
    ],
    related: ["/product/campaigns", "/product/templates", "/industries/ecommerce"],
  },
];
