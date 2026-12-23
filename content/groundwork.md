+++
title = "Groundwork"
description = "A one-week, $5,000 fixed-price review of your data model and data stack, with a prioritized plan to make your data trustworthy."
template = "offer.html"

# -------------------------------------------------------------------
# Landing page for Groundwork, the Trust in Data Assessment. It is not in the main
# navigation: send leads straight to /groundwork/.
# Every section below is plain TOML; the prose under the front matter
# is the "Your roadmap to trustworthy data" band.
# -------------------------------------------------------------------

[extra]
# The blue tagline above the title. It also completes the browser tab
# title: "Groundwork: The Trust in Data Assessment".
kicker = "The Trust in Data Assessment"
lead = "Do you trust your numbers? Most teams have a few good reasons to hesitate. In one week, we find yours and give you a prioritized plan to fix them, ready to take to your board or your boss."

# The price in machine-readable form, for search engines. Keep in step with the facts below.
price_usd = "5000"

[extra.cta]
label = "Book Groundwork"
url = "#book"
secondary_label = "See what you get"

# The three facts under the headline.
[[extra.facts]]
value = "$5,000"
label = "Fixed price"

[[extra.facts]]
value = "One week"
label = "Once access is in place and interviews are scheduled"

[[extra.facts]]
value = "No lock-in"
label = "The plan is yours, whoever builds it"

# ---- Sound familiar? ----
# Each title is something a buyer says. The template adds the quotation marks.
[extra.familiar]
heading = "Sound familiar? You're not alone."
# The link under the three cards.
link_label = "More questions like these"
link_url = "/questions/"

[[extra.familiar.items]]
title = "Why don't these numbers match?"
body = "Too many strategy meetings turn into a debate about whose number is right. You get a clear picture of where your metric definitions and data model disagree, and the steps to a single source of truth that you can defend."

[[extra.familiar.items]]
title = "Can we just chat with our data?"
body = "AI analytics tools are only as accurate as the data model and metric definitions underneath them. You find out how ready your data is, and get a concrete plan to get it there."

[[extra.familiar.items]]
title = "We don't have a data team."
body = "Your team still works with numbers every day, in spreadsheets, marketing tools, and more. You get an outside view of how and where your data gets transformed today, even if that is one person in one spreadsheet, and a roadmap for bringing that work into a unified data model."

# ---- What we look at ----
[extra.inputs]
heading = "What we look at"
intro = "The method is straightforward. The plan is completely yours. We review four parts of your stack ourselves and interview the people who use it to understand its strengths, risks, and pain points. Then we plan fixes that fit your company."

[[extra.inputs.items]]
title = "Data transformation"
body = "A dbt project, SQL scripts, or an orchestrator like Airflow. No transformation layer yet? We map how and where the work happens now, including who wrangles data in spreadsheets or whatever tools your team uses, so the roadmap can show how to move it into a governed transformation layer."

[[extra.inputs.items]]
title = "Data warehouse"
body = "Query history, usage patterns, and samples for data quality checks."

[[extra.inputs.items]]
title = "Data sources"
body = "Event tracking, source systems, and data held in proprietary tools and spreadsheets."

[[extra.inputs.items]]
title = "BI layer and metric definitions"
body = "Looker, Power BI, or similar."

[[extra.inputs.items]]
title = "Interviews"
body = "Up to three one-hour interviews, with a leader and hands-on data users, to understand what is working and what is not."

# ---- What you get ----
[extra.report]
heading = "What you get"
intro = "A written report, then a video call that is all questions and answers."
list_label = "The report covers"
items = [
  "Where your data stands today",
  "What's working",
  "Where it falls short of best practice",
  "The pain points your team described",
  "Whether your data is ready for what you want to do next, and what's missing if it isn't",
  "A prioritized list of fixes, each sized small, medium, or large",
]
call_title = "Then a call that is all Q&A"
call_body = "You read the report first, and we spend the time on what matters to you."

# ---- How it goes ----
[extra.steps]
heading = "How it goes"

[[extra.steps.items]]
title = "You set up access and interviews"
body = "The week starts the day access is in place and interviews are scheduled."

[[extra.steps.items]]
title = "We review and interview"
body = "We go through your data systems, from sources to reports, and hold the interviews."

[[extra.steps.items]]
title = "You get the report"
body = "Read it on your own time, before we talk."

[[extra.steps.items]]
title = "We answer your questions"
body = "A video call that is all questions and answers."

# ---- The terms ----
[extra.terms]
heading = "The terms"
intro = "No sales process and no scoping meetings. Book directly or [grab 20 minutes with a senior scientist](https://calendar.app.google/u3wonXS2EwfGp358A) if you have questions first."

[[extra.terms.items]]
title = "Price"
body = "$5,000, fixed."

[[extra.terms.items]]
title = "Timeline"
body = "One week from the day access is in place and interviews are scheduled."

[[extra.terms.items]]
title = "Scope"
body = "Up to one warehouse, one transformation layer, one BI tool, and about five main data sources. You don't need all of these in place to start. Larger organizations can scope a single business domain, with more domains available as add-ons."

[[extra.terms.items]]
title = "Deliverables"
points = [
  "A detailed report on your data systems, including current strengths, weaknesses, and risks.",
  "A tailor-made plan for trustworthy data, including a prioritized list of fixes, complete with effort estimates to help you plan for costs.",
  "A video call with a senior scientist to answer all your questions.",
]

[[extra.terms.items]]
title = "No lock-in"
body = "The plan is yours. Build it in-house, put it out to bid, or hire us to build it."

[[extra.terms.items]]
title = "Credit toward implementation"
body = "If you hire us to build the plan, we credit half of the assessment fee toward that work."

# ---- Why Polyculture Research ----
[extra.why]
heading = "Why Polyculture Research"
paragraphs = [
  "Devon Sampson Wills, PhD, has led dbt implementations at nine companies, built data functions from scratch, and managed data teams working with tables in the tens of billions of rows.",
  "Polyculture Research builds trustworthy data systems for companies that want to do more with their data. If you want the plan built after the assessment, we take on builds and work as a fractional data team on retainer, and half of the assessment fee counts toward that work. Hiring us is optional.",
]
link_label = "See our other services"
link_url = "/services/"

# ---- Closing band ----
[extra.closing]
title = "Know what it takes to trust your data"
text = "In one week, for $5,000, you get a plan you can defend. Tell us who you are, and we'll reply with next steps, typically within one business day."

# ---- Booking form (in the closing band) ----
[extra.form]
# Where submissions go: Web3Forms, which emails them to the address the key was made with.
# The key is public by design. Keep it out of the endpoint URL: their firewall blocks that form.
# While this is empty, the button opens the visitor's email app with their
# answers filled in, addressed to the email below.
endpoint = "https://api.web3forms.com/submit"
access_key = "38a9e96d-d5f3-4807-b8b8-1252b844bb8b"
email = "hello@polycultureresearch.com"
subject = "Book Groundwork"
button_label = "Book Groundwork"
note_label = "Your data stack, or what you want to do with your data"
call_label = "Call me to talk it over"
success = "Thanks, we have your request. We'll reply with next steps, typically within one business day."
# Google Calendar page for a 20-minute call about Groundwork. Also linked in the terms intro above.
call_url = "https://calendar.app.google/u3wonXS2EwfGp358A"
questions = "Questions first? Book 20 minutes with a senior scientist."
# Replaces the line above once the form has been sent.
after_sending = "Want to talk sooner? Pick a time for a 20-minute call."
+++

## Your roadmap to trustworthy data

If you trust your data, great. You don't need this.

If you don't, if you're always asking analysts to double-check the numbers, if meetings get sidetracked with questions like "but is this data right?", if answering questions takes a lot of spreadsheet wizardry and hoping you didn't miss something, we can help.

The bad news is that you need solid fundamentals before you can do the exciting things, like agentic analytics, forecasting, and building data products.

The good news is that there is a standard playbook of analytics engineering best practices, and we have used it many times. It takes work, and it is not magic. Once you have dependable data, we can help with the exciting things too.
