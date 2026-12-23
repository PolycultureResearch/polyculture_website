+++
title = "Services"
description = "We help sustainability-focused companies build the data foundation to make better decisions — for the business and for the planet."
template = "services.html"

# ---- The three ways to work with us ----
# heading and intro are the page heading and the blurb under it.
# The cards follow. A card body can hold markdown links.
[extra.offerings]
heading = "Three ways to work with us"
intro = "Start with whichever one fits. Each delivers real value on its own, and you decide what comes next. Clear, transparent pricing and timelines at every step."

[[extra.offerings.items]]
name = "Discover"
title = "Find out what to fix first"
body = "We assess where your data stands and whether it can support what you want to do next. You get a prioritized plan that's yours to keep. Focus on scoping a specific project, or if you want a roadmap to trustworthy data, consider [Groundwork](/groundwork/)."
examples_label = "Questions it answers"
examples = [
  "What would it take to have solid, trustworthy data?",
  "Are we ready for agentic analytics?",
  "Do we have the data to predict churn?",
]
price = "Fixed price, quoted up front."
link_label = "See what Groundwork delivers"
link_url = "/groundwork/"

[[extra.offerings.items]]
name = "Build"
title = "Get a data project done"
body = "We take on a defined project and deliver it in phases, each with something you can use. You can stop at the end of any phase and keep everything we've built."
examples_label = "Projects like"
examples = [
  "Building the plan from your Groundwork assessment",
  "Refactoring a dbt project",
  "Setting up agentic analytics",
  "Predicting churn and customer lifetime value",
  "Setting up metric trees with Breakdown",
]
price = "Fixed price per phase."
link_label = "Tell us about your project"
link_url = "/contact/"

[[extra.offerings.items]]
name = "Evolve"
title = "Your fractional data team"
body = "Much faster to get going and more cost-effective than hiring a data team, with expertise across the full stack. We advise on your data strategy and build it out as your company grows and changes."
examples_label = "Ongoing work like"
examples = [
  "Advising on data and AI strategy",
  "Maintaining and improving your data systems",
  "Adding metrics, models, and dashboards",
  "Keeping you current as data tools change",
]
price = "Monthly retainer."
link_label = "Let's talk about a retainer"
link_url = "/contact/"

[extra.cta]
title = "Not sure where to start?"
text = "Start with Groundwork. In one week, you'll know what to fix first and how to fix it."
button_label = "See if Groundwork is right for you"
button_url = "/groundwork/"
# A second, quieter link under the button.
link_label = "Or start from a question you keep hearing"
link_url = "/questions/"
+++

{% <band bg="white"> %}
<span class="eyebrow">Start here</span>

## Groundwork: the Trust in Data Assessment

Do you trust your numbers? Most teams have a few good reasons to hesitate. In one week, we find yours and give you a prioritized plan to fix them, ready to take to your board or your boss.

It costs $5,000, fixed. The plan is yours, whoever builds it. If you hire us to build it, we credit half of the assessment fee toward that work.

{{ <button url="/groundwork/" label="See what Groundwork delivers" /> }}
{% </band> %}

{% <band bg="mist"> %}
<span class="eyebrow">For ongoing work</span>

## Evolve: your fractional data team

Hiring a data team takes months, and you need several people to cover data engineering, analytics, data science, and machine learning. Evolve gives you all of those skills on a monthly retainer. It gets going much faster than hiring, and it costs less. Pay for just the time you need, starting at less than $3,000 per month.

We advise on your data and AI strategy and implement what you need. As your company grows and data tools change, we update the plan with you and keep your systems current.

{{ <button url="/contact/" label="Let's talk about a retainer" /> }}
{% </band> %}

{% <band bg="cream" image="/images/ucsc_field_overlooking_monterrey_bay.jpeg" image_alt="Field overlooking Monterey Bay" image_side="right"> %}
<span class="eyebrow">Measure what matters</span>

## Establish a ground truth

All companies have data. Most have metrics they measure the business by. But fewer have consistent, rigorous definitions of their metrics.  It may seem simple to define and track metrics like "active users" or "customers" or "revenue", but all too often, teams disagree on the definition or implementation of those metrics, and you might end up with conflicting numbers in your internal meetings, your board deck, and your sustainability report. If meetings ever derail on questions like "but is this data right?", you might need to step back and establish a ground truth for your metrics. 

It's a common situation, and fortunately, there's an established method to getting reliable and consistent metrics. We've done it for many companies. We work with you to define the metrics that drive decisions — and build them into your data systems so they're reliable, reusable, and trusted. This goes beyond dashboards. We build **data models** to transform raw data into usable signals using software engineering best practices, so that they are maintainable, explainable, tested, and ready for collaboration. We also build **semantic models**: a single source of truth for how your business defines its own success, captured in version-controlled code.

For sustainability-focused companies, this is especially powerful. Business KPIs and environmental indicators belong in the same system — revenue alongside carbon intensity, customer retention alongside supply-chain transparency. Tracking both together lets you see the whole picture, not just the part that's easy to count.

**What this looks like in practice:**

- Core business metric definitions — revenue, churn, retention, engagement — agreed on across the company
- Sustainability KPIs — carbon accounting, B Corp indicators, custom environmental metrics — built right alongside them
- Data transformation encoded in a dbt data model that is version controlled, tested, and documented
- A semantic data layer that makes metrics consistent across every tool your team uses
- Dashboards that surface the numbers people actually trust and act on
{% </band> %}

{% <band bg="white" image="/images/forest_hike.jpeg" image_alt="Hiking through a forest" image_side="left"> %}
<span class="eyebrow">Know what's actually driving results</span>

## Understand what moves your business

You made a change. Revenue went up. You launched a sustainability initiative. Engagement improved. But did the change *cause* the improvement — or would it have happened anyway?

Most business decisions are made on correlation, not causation. That usually works, until it doesn't — until you invest heavily in something that wasn't doing what you thought, or you give up on something that was working for reasons you didn't isolate.

We bring rigorous statistical methods to the question of *what's actually driving your outcomes*. When you can run experiments, we help you design them well and read the results honestly, including the parts that are inconclusive. When experiments aren't possible — market shifts, policy changes, historical data — we use causal inference methods to get as close to a real answer as the data allows.

This matters especially in sustainability work, where the pressure to show impact is high and the temptation to overstate it is real. We help you know.

**What this looks like in practice:**

- A/B test and experiment design — sample sizes, randomization, guardrail metrics
- Lift measurement for campaigns, product changes, and sustainability initiatives
- Causal analysis of historical data — difference-in-differences, synthetic controls, regression discontinuity
- Honest, clear reporting on what you know, what you don't, and how confident you should be
{% </band> %}

{% <band bg="mist" image="/images/alamany_farm.jpeg" image_alt="Alemany Farm" image_side="right"> %}
<span class="eyebrow">Build trust in your data</span>

## Build trust in data by building trustworthy data products

When was the last time a meeting got derailed by "wait, is that number right?" That's the real cost of untrustworthy data — not the wrong answer itself, but the hours spent debugging, the decisions delayed, the team that quietly stops looking at the dashboards.

We've helped more than a dozen organizations get out of that situation, using the same approach every time: **software engineering best practices, applied to data**. Tests that catch broken pipelines before anyone sees a wrong number. Version control for your data models, so you know what changed and when. Modular, documented code that your team can understand, maintain, and hand off.

This foundation is also what makes AI applications trustworthy. Everyone is exploring how to use AI to make their business smarter. But AI is only as reliable as the data it runs on. We help you build the infrastructure that makes AI a genuine asset — not something you have to constantly second-guess.

**What this looks like in practice:**

- Automated data quality tests and pipeline monitoring
- Version-controlled, documented data transformations (dbt, Spark, Python)
- Data contracts and schema validation between teams and tools
- Alerts before bad data reaches your dashboards or your models
- AI-ready data infrastructure and context layers for LLM applications
- Documentation and training so your team owns it going forward
{% </band> %}

{% <band bg="white" image="/images/maravatio_creek.jpeg" image_alt="Creek in Maravatio" image_side="left"> %}
<span class="eyebrow">Get ahead of what's coming</span>

## Predict before you react

The most valuable insight arrives before a problem becomes a problem. Before a customer churns, not after. Before demand spikes, not while you're scrambling to respond. Before a supply-chain issue surfaces in your carbon report, not when it's already in the news.

Predictive modeling is about shifting from reactive to anticipatory. We build models that learn from your historical data to forecast what's likely to happen next — and we build them to be explainable, honest about uncertainty, and practical to actually use. No black-box systems. No promises we can't back up. Just a clearer view of what's coming, so you can make better decisions now.

This is as applicable to sustainability as to business. Predicting which suppliers are likely to fall short of environmental targets, or which product lines are driving the most scope 3 emissions, gives you time to intervene rather than just report.

**What this looks like in practice:**

- Customer churn prediction and early-warning systems
- Customer lifetime value estimation and segmentation
- Demand and inventory forecasting
- Behavioral cohort analysis and feature adoption modeling
- Environmental risk scoring and impact forecasting
- Experimentation frameworks for testing interventions before you scale them
{% </band> %}
