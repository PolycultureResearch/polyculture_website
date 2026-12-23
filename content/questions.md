+++
title = "Heard this in a meeting lately?"
description = "Twelve data questions that come up in meetings, what's behind each one, and where to start fixing it."
template = "questions.html"

# -------------------------------------------------------------------
# A cloud of questions people ask at work. Picking one shows the data
# problem behind it, what works, and which offer to start with.
# It is not in the main navigation. Each question has its own link:
# /questions/#numbers opens the question whose id is "numbers".
# The homepage, Services and Groundwork pages link here.
# -------------------------------------------------------------------

[extra]
hint = "Sound familiar? Pick a bubble to see what's behind it, and where to start."
back_label = "All the questions"
why_heading = "What's going on"
how_heading = "What works"
start_heading = "Where to start"
related_heading = "Often heard in the same meeting"

# The last bubble in the cloud. It goes straight to the contact page.
[extra.other]
question = "Ours is weirder than all of these."
url = "/contact/"
size = 17

# ---- The four places a path can end ----
# Keep names, prices and links in step with content/services.md.
[extra.offers.groundwork]
name = "Groundwork"
meta = "One week. $5,000, fixed."
cta = "See what Groundwork delivers"
url = "/groundwork/"

[extra.offers.discover]
name = "Discover"
meta = "Fixed price, quoted up front."
cta = "Tell us about your project"
url = "/contact/"

[extra.offers.build]
name = "Build"
meta = "Fixed price per phase."
cta = "Tell us about your project"
url = "/contact/"

[extra.offers.evolve]
name = "Evolve"
meta = "Monthly retainer."
cta = "Let's talk about a retainer"
url = "/contact/"

# ---- The questions, one per bubble ----
# id       the link to this question (/questions/#id). Don't change one that's been shared.
# color    pink | blue | slate | pale
# size     the bubble's type size in the cloud, 17 to 31. Bigger ones sit nearer the middle.
# related  ids of two questions to show under "Often heard in the same meeting"
# start    the two ways in, likeliest first: `if` is the condition, `offer` is a key
#          from the offers above, `body` is what we would do.

[[extra.questions]]
id = "numbers"
color = "pink"
size = 31
question = "Why doesn't my number match your number?"
why = "You're probably both right. Finance counts revenue one way, marketing counts it another, and each definition lives inside a different tool. Nobody ever sat down and picked one."
how = "Agree on one definition for each metric that matters. Write it in version-controlled code, then serve it from a semantic layer, so every dashboard, spreadsheet, and AI tool gives the same answer."
related = ["chat", "quick"]

[[extra.questions.start]]
if = "Not sure how deep the disagreement goes?"
offer = "groundwork"
body = "We find where your definitions and data model disagree, and give you a prioritized roadmap to governed metrics."

[[extra.questions.start]]
if = "Already know which metrics to fix?"
offer = "build"
body = "We settle the definitions with your teams and build the semantic layer, starting with the metrics you argue about most."

[[extra.questions]]
id = "churn"
color = "pale"
size = 25
question = "Can we predict who's going to churn, and reach out to them?"
why = "This is two questions. Who is likely to leave? And who would stay if you reached out? A churn score answers the first one. The money is in the second."
how = "Pin down what counts as churn. Predict it early enough to act. Then hold back a random group from the outreach, so you can measure how many customers it actually saved."
related = ["ltv", "worked"]

[[extra.questions.start]]
if = "Not sure your data can support it?"
offer = "discover"
body = "We check whether your history holds enough signal to predict churn, and scope what it would take."

[[extra.questions.start]]
if = "Have a solid customer history?"
offer = "build"
body = "We build the churn model, put scores where your team works, and set up the test that shows whether outreach pays off."

[[extra.questions]]
id = "chat"
color = "blue"
size = 29
question = "Can we just chat with our data?"
why = "You can, and it will always sound sure of itself. But if three tables each define “customer” differently, the AI picks one and may never mention the other two."
how = "Get the metrics defined, tested, and into a semantic layer the AI has to read from. Then check its answers against questions you already know the answers to, before anyone relies on it."
related = ["numbers", "hire"]

[[extra.questions.start]]
if = "Not sure your data is ready?"
offer = "groundwork"
body = "We assess how ready your data is for AI analytics, and give you a concrete plan to get it there."

[[extra.questions.start]]
if = "Metrics already in good shape?"
offer = "build"
body = "We set up agentic analytics on top of your governed metrics, with testing and monitoring built in."

[[extra.questions]]
id = "ltv"
color = "slate"
size = 21
question = "How do we know what a customer is worth while we can still do something about it?"
why = "True lifetime value takes years to observe. The decisions that shape it, like which channels to fund and how to onboard, happen in the first few weeks."
how = "Predict lifetime value from early behavior, with an honest range around each estimate. Then use it to judge channels and experiments now, before the customers have come and gone."
related = ["channel", "churn"]

[[extra.questions.start]]
if = "Not sure you have enough history?"
offer = "discover"
body = "We look at what your customer data can support, and scope a model that fits the decisions you need to make."

[[extra.questions.start]]
if = "Ready to put it to work?"
offer = "build"
body = "We build the lifetime value model and get its predictions into your warehouse, dashboards, and marketing tools."

[[extra.questions]]
id = "quick"
color = "pale"
size = 22
question = "Quick question: how many customers do we have?"
why = "It's a simple question with a buried answer. “Customer” means three things in three systems, so someone is stitching together exports. Eventually people stop asking."
how = "Do the stitching once, in tested, documented data models. The next quick question gets a quick answer."
related = ["numbers", "sheet"]

[[extra.questions.start]]
if = "Don't know why it takes so long?"
offer = "groundwork"
body = "We trace how your data gets from source to answer, and show you what to fix first."

[[extra.questions.start]]
if = "Just need someone to keep up with the questions?"
offer = "evolve"
body = "We become your fractional data team: answering questions, and improving the systems so there's less to chase."

[[extra.questions]]
id = "why"
color = "blue"
size = 27
question = "Revenue dropped. Does anyone know why?"
why = "Your dashboard tells you a number moved. Finding out why means slicing it by hand until something looks guilty, and the first suspect isn't always the right one."
how = "Map how your metrics add up to revenue. We call that a metric tree. When revenue moves, you can trace which branch moved it, and which customers were behind it."
related = ["worked", "broken"]

[[extra.questions.start]]
if = "Trust the numbers, need the reasons?"
offer = "build"
body = "We map your metric tree and set it up in Breakdown, our root cause analysis tool, so the next drop comes with an explanation."

[[extra.questions.start]]
if = "Not sure the drop is even real?"
offer = "groundwork"
body = "We find out where your numbers can be trusted and where they can't, and plan the fixes."

[[extra.questions]]
id = "sheet"
color = "pale"
size = 20
question = "Don't touch that spreadsheet. Only Sam knows how it works."
why = "A critical piece of your data pipeline is a person. Sam is great. Sam would also like to take a vacation."
how = "Move the logic out of the spreadsheet and into version-controlled, tested code. Everyone can see how the number gets made, and Sam gets to do more interesting work."
related = ["quick", "hire"]

[[extra.questions.start]]
if = "Suspect there's more than one Sam?"
offer = "groundwork"
body = "We map where your data gets transformed today, spreadsheets included, and plan how to bring it together."

[[extra.questions.start]]
if = "Know exactly which spreadsheet?"
offer = "build"
body = "We rebuild it as a tested data model, and run the two side by side until the numbers agree."

[[extra.questions]]
id = "channel"
color = "pink"
size = 21
question = "Which channel brings in the customers who stick around?"
why = "Your ad platforms know who clicked. Your billing system knows who stayed. Nothing connects the two, so budgets follow the clicks."
how = "Bring both into one warehouse and build a single customer record, from first touch to latest renewal. Then compare channels on the customers they keep."
related = ["ltv", "why"]

[[extra.questions.start]]
if = "Data scattered across tools?"
offer = "groundwork"
body = "We review your sources and data model, and show you what it takes to connect them."

[[extra.questions.start]]
if = "Sources already in one warehouse?"
offer = "build"
body = "We build the customer and attribution models, and can send the results back to your ad platforms."

[[extra.questions]]
id = "worked"
color = "slate"
size = 19
question = "We shipped it, and signups went up. So it worked, right?"
why = "Maybe. Signups might have gone up anyway. Without something to compare against, a good week and a good feature look exactly the same."
how = "Run an experiment when you can, with the hypothesis and success metric written down first. When you can't, causal inference methods can get you close to a real answer from historical data."
related = ["why", "churn"]

[[extra.questions.start]]
if = "Want to know before you ship next time?"
offer = "build"
body = "We set up an experimentation program: standard metrics, sound statistics, and guardrails your team can reuse."

[[extra.questions.start]]
if = "Already shipped it to everyone?"
offer = "discover"
body = "We look at the data you have, and tell you whether it can support a trustworthy answer."

[[extra.questions]]
id = "broken"
color = "pale"
size = 23
question = "Wait, how long has this dashboard been broken?"
why = "Data pipelines tend to fail quietly. No error, no alarm, just a wrong number that looks like a right one, until somebody notices in a meeting."
how = "Test data the way engineers test software. Automated checks catch stale, missing, or strange data, and tell the right person before it reaches a dashboard."
related = ["why", "numbers"]

[[extra.questions.start]]
if = "Wondering what else is broken?"
offer = "groundwork"
body = "We check your data systems from sources to reports, and give you a prioritized list of what to fix."

[[extra.questions.start]]
if = "Need someone to keep watch?"
offer = "evolve"
body = "We monitor, maintain, and improve your data systems on a monthly retainer."

[[extra.questions]]
id = "impact"
color = "pink"
size = 19
question = "Can we put our carbon numbers next to revenue in the board deck?"
why = "Impact data often lives in its own spreadsheet, updated once a year, right before the report is due. It's hard to manage something you only see annually."
how = "Give impact metrics the same treatment as revenue: clear definitions, tested pipelines, one shared system. Then they can show up in the same meeting, on the same page."
related = ["numbers", "sheet"]

[[extra.questions.start]]
if = "Not sure what data you have?"
offer = "discover"
body = "We take stock of your impact data, find the gaps, and scope what it takes to report on it with confidence."

[[extra.questions.start]]
if = "Know what you want to track?"
offer = "build"
body = "We build your sustainability metrics right alongside your business metrics."

[[extra.questions]]
id = "hire"
color = "slate"
size = 24
question = "Should we just hire a data person?"
why = "Maybe, eventually. But the job usually covers data engineering, analytics, and data science, which is a lot to ask of one person, especially if they start with a mess."
how = "Work out what you need from your data, and get solid foundations in place. When you do hire, that person can start on the interesting problems in their first week."
related = ["sheet", "quick"]

[[extra.questions.start]]
if = "Need the skills now?"
offer = "evolve"
body = "You get a fractional data team across the full stack, for just the time you need."

[[extra.questions.start]]
if = "Want a plan before you commit?"
offer = "groundwork"
body = "We show you where your data stands and what to fix, so you know what you'd be hiring for."
+++
