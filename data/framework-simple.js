// SIMPLIFIED scorecard — shorter, plain-English version of the original (data/framework-original.js).
// Overlapping lines are merged; each merged line keeps the id of one original line,
// so answers carry over if you switch back. Same levels and talent bar as the original.
window.FRAMEWORKS = window.FRAMEWORKS || {};
window.FRAMEWORKS.simple = {
 "levels": [
  "Poor",
  "Basic",
  "Intermediate",
  "Advanced",
  "Exceptional"
 ],
 "areas": [
  "Culture",
  "Deliverables",
  "Skills"
 ],
 "talentBar": {
  "Junior": {
   "Skills": 1,
   "Deliverables": 1,
   "Culture": 1
  },
  "Mid": {
   "Skills": 2,
   "Deliverables": 1,
   "Culture": 1
  },
  "Senior": {
   "Skills": 2,
   "Deliverables": 2,
   "Culture": 2
  },
  "Lead": {
   "Skills": 3,
   "Deliverables": 2,
   "Culture": 2
  }
 },
 "companySections": [
  {
   "id": "thoughtful",
   "area": "Culture",
   "name": "Thoughtful",
   "traits": [
    {
     "id": "presence",
     "name": "Present and attentive",
     "levels": [
      "Distracted; doesn't really listen; unaware of how they affect others",
      "Listens and pays attention when the topic matters to them",
      "Fully engaged; listens before speaking; aware of their own habits",
      "Notices what others miss; people feel genuinely heard by them",
      "Their attention lifts the quality of every conversation they're in"
     ]
    },
    {
     "id": "non-duality",
     "name": "Open, clear thinking",
     "levels": [
      "Sees things as black and white; overcomplicates; misses what matters",
      "Considers other views when asked; simplifies when pushed",
      "Weighs several views; comfortable with uncertainty; goes for the simplest solution",
      "Holds different views without forcing an answer; cuts straight to what matters",
      "Their clear thinking produces ideas no one else had thought of"
     ]
    },
    {
     "id": "impermanence",
     "name": "Lets go",
     "levels": [
      "Stuck on old ways and their own ideas; takes rejection personally",
      "Accepts change when it's explained; moves on when an idea is turned down",
      "Welcomes change; drops ideas that aren't working without fuss",
      "Leads change before others are ready; little ego; helps others let go",
      "Embraces change so naturally that others stop fearing it"
     ]
    }
   ]
  },
  {
   "id": "innovation",
   "area": "Culture",
   "name": "Innovation",
   "traits": [
    {
     "id": "service-to-society",
     "name": "Mission and one team",
     "levels": [
      "Treats it as just a job; works in silos; careless with confidential information",
      "Understands the mission; shares information; respects confidentiality",
      "Driven by impact; treats other teams' problems as their own",
      "Puts the mission first without being asked; brings teams together",
      "Lives the mission; connects the whole company and others follow"
     ]
    },
    {
     "id": "problem-seekers",
     "name": "Curious and rigorous",
     "levels": [
      "Sticks to safe, familiar problems; decides on gut feel",
      "Takes on the problems they're given; tests their main assumptions",
      "Finds important problems unprompted; tests ideas properly and writes up what they learn",
      "Spots problems others miss; their experiments and write-ups guide the team",
      "Redefines what's possible; the team's gold standard for rigour"
     ]
    },
    {
     "id": "freedom-with-ownership",
     "name": "Ownership",
     "levels": [
      "Waits to be told; blames others when things go wrong",
      "Owns their own work and takes responsibility for mistakes",
      "Acts without being asked; judges ideas on merit, not seniority",
      "Builds ownership in others; holds people to account with care",
      "Shapes how the whole team makes decisions and owns outcomes"
     ]
    }
   ]
  },
  {
   "id": "get-it-done",
   "area": "Culture",
   "name": "Get It Done",
   "traits": [
    {
     "id": "get-it-done",
     "name": "Get It Done",
     "levels": [
      "Misses deadlines; gives up when things get hard",
      "Delivers a good volume of useful work; keeps going when it's hard",
      "Delivers complex projects; works hard and goes the extra mile",
      "Achieves goals others thought impossible; makes the plan to get there",
      "Gets remarkable results with almost no resources"
     ]
    }
   ]
  },
  {
   "id": "complexity",
   "area": "Deliverables",
   "name": "Complexity",
   "traits": [
    {
     "id": "complexity",
     "name": "Complexity",
     "levels": [
      "Routine tasks that have been done many times before",
      "A mix of routine and new tasks",
      "Mostly new tasks with little to compare against",
      "Highly complex work with little or no precedent",
      "Exceptionally hard work that needs new methods invented"
     ]
    }
   ]
  },
  {
   "id": "quality",
   "area": "Deliverables",
   "name": "Quality",
   "traits": [
    {
     "id": "quality",
     "name": "Quality",
     "levels": [
      "Quality is not acceptable",
      "Acceptable, but often needs several rounds of changes",
      "High standard; usually needs one round of changes",
      "Always high standard; no changes needed",
      "Sets the quality bar others are measured against"
     ]
    }
   ]
  },
  {
   "id": "speed",
   "area": "Deliverables",
   "name": "Speed",
   "traits": [
    {
     "id": "speed",
     "name": "Speed",
     "levels": [
      "Often late; misses important deadlines",
      "Usually on time; rarely misses a deadline",
      "Always meets deadlines; often beats them",
      "Very fast; regularly beats deadlines",
      "Picks the right priorities and delivers far ahead of deadline"
     ]
    }
   ]
  }
 ],
 "roles": {
  "ops": {
   "name": "Operations & Finance",
   "sections": [
    {
     "id": "financial-management",
     "area": "Skills",
     "name": "Financial Management",
     "traits": [
      {
       "id": "modelling",
       "name": "Modelling and reporting",
       "levels": [
        "No reliable models; reports are late, incomplete or unclear",
        "Builds accurate P&L and cash flow from templates; clean monthly reports",
        "Builds models independently with scenarios; reports give clear recommendations",
        "Spots financial risk 2–3 quarters ahead; writes the story for board and investor updates",
        "Their models and reports shape company direction and are trusted by the board"
       ]
      },
      {
       "id": "controls",
       "name": "Controls",
       "levels": [
        "No approvals, reconciliations or audit trail",
        "Tracks burn and runway reliably; catches errors before sharing",
        "Full controls in place: reconciliations, approvals, audit trail",
        "Audit-ready finance with little founder input",
        "Finance systems that will last through several growth stages"
       ]
      },
      {
       "id": "fundraising",
       "name": "Fundraising and commercial",
       "levels": [
        "Doesn't understand the cap table, runway or how the business makes money",
        "Tracks equity basics and the main revenue and cost drivers; prepares monthly investor updates",
        "Models funding scenarios; builds business cases; understands pricing and unit economics",
        "Runs investor relations proactively; advises on commercial strategy",
        "Investors fully trust their numbers; spots opportunities others miss"
       ]
      }
     ]
    },
    {
     "id": "people-organisation",
     "area": "Skills",
     "name": "People & Organisation",
     "traits": [
      {
       "id": "hiring",
       "name": "Hiring and onboarding",
       "levels": [
        "No clear hiring process; new starters left to figure things out",
        "Clear roles and hiring process; structured first 30 days",
        "Meets hiring goals with fair, structured interviews; new starters get up to speed fast",
        "Builds a pipeline before roles open; onboarding builds the culture",
        "Great people want to join before roles are advertised"
       ]
      },
      {
       "id": "performance",
       "name": "Performance and pay",
       "levels": [
        "Feedback is rare; pay set by feel; no one tracks goals",
        "Reviews run on schedule; pay benchmarked; goals set and tracked",
        "Runs the full review cycle; pay data up to date; holds people to their commitments",
        "Tackles poor performance early; designs pay bands and bonuses that keep top people",
        "The team holds itself to a high standard; top people stay"
       ]
      },
      {
       "id": "culture",
       "name": "Team culture",
       "levels": [
        "Unhappy team; high turnover",
        "Team is stable; no obvious problems",
        "Positive eNPS; people refer friends; values show in daily work",
        "Consistently high eNPS; the culture reinforces itself",
        "A magnet for great people; almost no one leaves"
       ]
      }
     ]
    },
    {
     "id": "operational-systems",
     "area": "Skills",
     "name": "Operational Systems",
     "traits": [
      {
       "id": "process",
       "name": "Process and tools",
       "levels": [
        "Nothing documented; the same problems solved again and again; data lives in people's heads",
        "Key processes documented; one simple set of tools the team uses",
        "Processes that scale; dashboards others rely on",
        "Systems flag problems before they grow; data supports fast decisions",
        "Systems and data become a lasting advantage for the company"
       ]
      },
      {
       "id": "legal-compliance",
       "name": "Legal, compliance and security",
       "levels": [
        "Missing contracts, policies or access controls; payroll errors",
        "Standard contracts, data policies and offboarding checklist in place; payroll runs cleanly",
        "IP, NDAs, GDPR and access controls all up to date; negotiates vendor contracts well",
        "Audit-ready; spots new requirements early; runs regular security checks",
        "No firefighting; the team protects data and IP by instinct"
       ]
      },
      {
       "id": "strategic-thinking",
       "name": "Planning and strategy",
       "levels": [
        "Reactive; no regular board prep or quarterly plans; the founder has to chase",
        "Regular board updates and quarterly goals; takes set tasks off the founder",
        "Runs board prep and OKRs; tackles the biggest problems; makes decisions without the founder",
        "Challenges the founder with evidence; makes good calls with incomplete information",
        "Trusted to represent the company; their judgement holds up when things get hard"
       ]
      }
     ]
    }
   ]
  },
  "software": {
   "name": "Software Engineer",
   "sections": [
    {
     "id": "product-engineering",
     "area": "Skills",
     "name": "Product Engineering",
     "traits": [
      {
       "id": "react",
       "name": "Frontend (React and TypeScript)",
       "levels": [
        "Components work but are messy; ignores or works around types",
        "Clean components and basic hooks; types most code properly",
        "Handles complex state; builds reusable components; precise types",
        "Designs the frontend structure and performance; enforces type safety",
        "Their frontend choices set the standard for years"
       ]
      },
      {
       "id": "graphql",
       "name": "APIs (GraphQL)",
       "levels": [
        "Queries work but fetch too much or too little",
        "Writes correct queries and mutations; understands the schema",
        "Designs schemas and resolvers independently; avoids common performance traps",
        "Designs APIs that scale and change safely over time",
        "Frontend and backend rarely misalign thanks to their API design"
       ]
      }
     ]
    },
    {
     "id": "platform-data",
     "area": "Skills",
     "name": "Platform & Data",
     "traits": [
      {
       "id": "postgresql",
       "name": "Databases (PostgreSQL)",
       "levels": [
        "Queries work but are slow; schema causes problems later",
        "Clean queries and basic schema design; runs migrations safely",
        "Designs solid schemas; fixes slow queries",
        "Designs for scale; reviews data decisions across the codebase",
        "Others build on their data model for years without problems"
       ]
      },
      {
       "id": "aws-ecs-docker",
       "name": "Cloud and infrastructure (AWS, Docker, Terraform)",
       "levels": [
        "Can't deploy or change infrastructure without help",
        "Deploys, reads logs and makes small infrastructure changes with some help",
        "Sets up services and writes infrastructure code independently and safely",
        "Designs the cloud setup; balances cost, security and reliability",
        "Reliability and cost are measurably better because of them"
       ]
      }
     ]
    },
    {
     "id": "engineering-craft",
     "area": "Skills",
     "name": "Engineering Craft",
     "traits": [
      {
       "id": "code-quality",
       "name": "Code quality and testing",
       "levels": [
        "Code is hard to read or change; tests missing or weak",
        "Readable code that follows conventions; tests their own code",
        "Others can easily build on their code; tests edge cases and failures",
        "Raises the standard across the codebase; sets the testing approach",
        "Their way of working becomes the team standard; whole types of bugs disappear"
       ]
      },
      {
       "id": "system-design",
       "name": "Design and debugging",
       "levels": [
        "Can't explain trade-offs; needs help with non-obvious bugs",
        "Designs a feature with guidance; debugs their own code methodically",
        "Designs medium-sized features alone; finds root causes across the stack",
        "Leads complex designs; resolves the hardest production issues",
        "The person the team turns to for the hardest problems"
       ]
      },
      {
       "id": "tech-comms",
       "name": "Communication",
       "levels": [
        "No plan before building; reviews are rubber stamps",
        "Writes a basic spec; gives useful review feedback",
        "Clear specs others can build from; raises issues early",
        "Sets the standard for specs and reviews; bridges engineering and design",
        "Makes the whole team faster through how they communicate"
       ]
      }
     ]
    }
   ]
  },
  "carbon": {
   "name": "Carbon Analyst",
   "sections": [
    {
     "id": "technical-measurement",
     "area": "Skills",
     "name": "Technical Measurement",
     "traits": [
      {
       "id": "standards-frameworks",
       "name": "Methods and standards",
       "levels": [
        "Limited knowledge of key standards (GHG Protocol, ISO 14064, PACT, CBAM)",
        "Understands the main standards; works independently and asks for help when needed",
        "Handles most work alone; applies several standards confidently",
        "Handles complex, unclear measurements; spots gaps in methods",
        "Develops new methods that raise Neutreeno's reputation"
       ]
      },
      {
       "id": "data-analysis",
       "name": "Analysis and accuracy",
       "levels": [
        "Struggles with large datasets; results can be physically unrealistic",
        "Uses emission factors correctly for typical products; catches obvious errors",
        "Analyses independently; picks the right emission factors; checks results against engineering logic",
        "Analysis others rely on; stops errors reaching clients",
        "The company's go-to reference; clients trust their numbers completely"
       ]
      },
      {
       "id": "process-industry",
       "name": "Industry knowledge",
       "levels": [
        "Limited knowledge of clients' industries and processes",
        "Applies existing process models correctly; knows the basics of client industries",
        "Improves process models; solid knowledge of several industries",
        "Knows best and average practice well enough to challenge clients",
        "Industry-leading expertise that clients trust"
       ]
      }
     ]
    },
    {
     "id": "insight-results-delivery",
     "area": "Skills",
     "name": "Insight & Results Delivery",
     "traits": [
      {
       "id": "timely-delivery-quality",
       "name": "Planning and delivery",
       "levels": [
        "Often late; errors reach clients",
        "Meets deadlines with some guidance; checks own work",
        "On time and high quality across several pieces of work; plans measurement work well",
        "Sets the pace and quality bar for the team; delivery is predictable",
        "Trusted to run large, cross-team projects; delivery is never in doubt"
       ]
      },
      {
       "id": "data-storytelling",
       "name": "Communicating results",
       "levels": [
        "Shares raw data or jargon; gets lost in detail with clients",
        "Explains results simply with some help; presents clearly",
        "Turns complex findings into clear, useful insights; keeps clients focused on decisions",
        "Makes complex data easy for anyone; clients act on what they present",
        "Clients see them as a strategic advisor; their framing wins deals"
       ]
      }
     ]
    },
    {
     "id": "product-management",
     "area": "Skills",
     "name": "Product Management",
     "traits": [
      {
       "id": "platform-quality-testing",
       "name": "Product quality",
       "levels": [
        "Bugs regularly reach users",
        "Catches obvious bugs; tests key user flows",
        "Keeps bugs to a minimum; links engineering and product",
        "The product is reliable because of them",
        "Their quality practices become the product team's standard"
       ]
      },
      {
       "id": "user-journey-design",
       "name": "Product design",
       "levels": [
        "Product is confusing; data shown to clients is unclear",
        "Follows existing designs; delivers the expected data to clients",
        "Designs intuitive journeys; delivers strong data and insights",
        "Their design clearly improves the client experience and sets Neutreeno apart",
        "Their product thinking shapes the roadmap and leads the industry"
       ]
      },
      {
       "id": "client-feedback-discovery",
       "name": "Client insight",
       "levels": [
        "Rarely talks to clients about their needs",
        "Gathers client feedback regularly and turns it into ideas",
        "Uses client feedback to shape the roadmap",
        "Balances client feedback and new ideas well",
        "Shapes how clients think about the problem"
       ]
      }
     ]
    }
   ]
  },
  "ceo": {
   "name": "CEO & Founder",
   "sections": [
    {
     "id": "vision-strategy-innovation",
     "area": "Skills",
     "name": "Vision, Strategy & Innovation",
     "traits": [
      {
       "id": "innovation-direction",
       "name": "Vision and direction",
       "levels": [
        "No clear view of where the technology and science should go; direction is reactive",
        "Has a general direction but no roadmap the team can build towards",
        "Sets a clear innovation direction the team understands and builds towards",
        "Direction is ahead of the market; the team trusts their calls",
        "Their vision defines the category; others measure themselves against it"
       ]
      },
      {
       "id": "strategic-prioritisation",
       "name": "Focus and priorities",
       "levels": [
        "Everything is a priority; the company is pulled in many directions",
        "Makes sensible calls when pushed, but chases the loudest problem",
        "Picks what matters most for the company and holds the line",
        "Creates real focus; teams know what to say no to",
        "Their focus is why Neutreeno outpaces better-funded competitors"
       ]
      },
      {
       "id": "technical-co-leadership",
       "name": "Technical leadership and foresight",
       "levels": [
        "Engages with technical decisions only on the surface; surprised by market and policy shifts",
        "Follows technical discussions and big market shifts, but doesn't shape them",
        "Shapes real technical decisions; positions Neutreeno ahead of market, technology and policy shifts",
        "Trusted as a technical peer; spots shifts before the market does",
        "A key reason the company punches above its size and stays ahead"
       ]
      }
     ]
    },
    {
     "id": "commercial-investor-leadership",
     "area": "Skills",
     "name": "Commercial & Investor Leadership",
     "traits": [
      {
       "id": "revenue-commercial-strategy",
       "name": "Commercial strategy",
       "levels": [
        "No clear view of how Neutreeno makes money; leaves it to others",
        "Understands the revenue model but doesn't shape it",
        "Actively shapes how Neutreeno makes money, with the commercial team",
        "Sharpens pricing, packaging and go-to-market; a real strategic partner",
        "Their commercial strategy is why growth outperforms similar companies"
       ]
      },
      {
       "id": "fundraising",
       "name": "Fundraising and investors",
       "levels": [
        "Raises money last-minute; investors are surprised by bad news",
        "Raises adequately; investor updates are irregular or thin",
        "Raises well and builds investor relationships early; honest, regular updates with no surprises",
        "Investors seek them out and back them through hard times",
        "Their investor relationships give access to capital others don't have"
       ]
      },
      {
       "id": "financial-stewardship",
       "name": "Finances and exit",
       "levels": [
        "No clear view of runway, burn or exit options; risks found too late",
        "Basic awareness of runway and burn; rough view of a future exit",
        "Always knows the financial picture; a clear view of a future exit shapes big decisions",
        "Spots financial risk early; the board trusts their read on timing and exit",
        "Trusted completely with the company's finances and long-term outcome"
       ]
      }
     ]
    },
    {
     "id": "external-visibility-storytelling",
     "area": "Skills",
     "name": "External Visibility & Storytelling",
     "traits": [
      {
       "id": "public-speaking-talks",
       "name": "Speaking and presence",
       "levels": [
        "Avoids speaking or shows up unprepared; little visible online presence",
        "Speaks when asked; occasional, inconsistent online presence",
        "Appears at the right events and online, representing Neutreeno credibly and consistently",
        "Sought-after speaker; people find Neutreeno through them",
        "One of the best-known voices for Neutreeno's mission; a growth channel in their own right"
       ]
      },
      {
       "id": "storytelling-craft",
       "name": "Telling the story",
       "levels": [
        "Neutreeno's story is told inconsistently or inaccurately",
        "Tells the story accurately, but it doesn't always land",
        "Tells the story compellingly and keeps improving how they tell it",
        "People remember how they described Neutreeno long afterwards",
        "Their story is a reason people invest, join or buy"
       ]
      },
      {
       "id": "market-positioning",
       "name": "Market positioning",
       "levels": [
        "How the market sees Neutreeno is muddled or left to chance",
        "Visible, but doesn't shape how the market sees Neutreeno",
        "Uses visibility on purpose to shape how the market sees Neutreeno",
        "Shifts how the category talks about Neutreeno; competitors react",
        "Defines how the market understands Neutreeno's category"
       ]
      }
     ]
    }
   ]
  },
  "product": {
   "name": "Head of Product",
   "sections": [
    {
     "id": "product-strategy-pmf",
     "area": "Skills",
     "name": "Product Strategy & PMF",
     "traits": [
      {
       "id": "pmf-stage-thinking",
       "name": "Finding product-market fit",
       "levels": [
        "Iterates slowly; judges fit by feel rather than measurement",
        "Reasonable pace; tracks some usage but not the right signals",
        "Iterates fast; tracks and quantifies the signals that show fit",
        "Finds fit much faster than usual; the team trusts the early signals",
        "A key reason Neutreeno finds and proves fit faster"
       ]
      },
      {
       "id": "customer-industry-expertise",
       "name": "Customer and market insight",
       "levels": [
        "Rarely talks to customers or analysts; direction follows the last conversation",
        "Talks to customers when set up, but a narrow slice; insights not applied",
        "Talks regularly across customer segments and analysts; applies what they learn",
        "Their relationships are a real source of insight; the roadmap is better for it",
        "Their market knowledge and network are a company-wide asset"
       ]
      },
      {
       "id": "roadmap-prioritisation-with-scarcity",
       "name": "Doing more with less",
       "levels": [
        "Plans as if resources were unlimited; burns runway on scope",
        "Sensible trade-offs, but sometimes plans like a bigger company",
        "Ruthless about cutting what isn't needed yet, without slowing down",
        "Their trade-offs prove right and extend runway",
        "Sets the company standard for doing more with less"
       ]
      },
      {
       "id": "sector-expertise-engineering-learning",
       "name": "Technical and sector knowledge",
       "levels": [
        "Makes product decisions without learning from engineering",
        "Learns from engineering now and then, not systematically",
        "Learns from engineering on each sector and uses it to shape the product",
        "Engineering trusts their technical fluency; it shows in the product",
        "Bridges engineering and market better than anyone"
       ]
      }
     ]
    },
    {
     "id": "product-excellence-execution",
     "area": "Skills",
     "name": "Product Excellence & Execution",
     "traits": [
      {
       "id": "best-in-world-ambition",
       "name": "Quality and ambition",
       "levels": [
        "Settles for mediocre because resources are limited; the product is unpleasant to use",
        "Reasonable quality bar; the product is usable with some friction",
        "Aims for the best product in the world; customers and colleagues enjoy using it",
        "Raises what the team believes is possible; customers praise the experience unprompted",
        "Best-in-class product; a reason customers choose and stay"
       ]
      },
      {
       "id": "speed-of-iteration",
       "name": "Speed and AI tooling",
       "levels": [
        "Slow releases; doesn't adopt new AI tools",
        "Normal startup release speed; slow or ad-hoc use of AI tools",
        "Ships fast and iterates faster; builds the latest AI tools into the product and the team's work",
        "Ships far faster than the average startup",
        "Out-ships larger, better-funded competitors"
       ]
      },
      {
       "id": "resource-constrained-prioritisation",
       "name": "Trade-offs",
       "levels": [
        "Over-builds or under-delivers",
        "Makes sensible calls on simple trade-offs",
        "Knows when to push for excellence and when to ship an early version",
        "Their judgement is trusted without checking",
        "Doing more with less becomes a hallmark of the product team"
       ]
      }
     ]
    },
    {
     "id": "team-leadership-founder-partnership",
     "area": "Skills",
     "name": "Team Leadership & Founder Partnership",
     "traits": [
      {
       "id": "leading-with-limited-resources",
       "name": "Leading a small team",
       "levels": [
        "Runs the small team like a large, specialised one",
        "Adapts to a small team with some coaching",
        "The small team performs well above its size",
        "The team clearly reflects their experience of building lean companies",
        "Brings rare company-building skill fully to bear"
       ]
      },
      {
       "id": "founder-proximity-trust",
       "name": "Working with the founder",
       "levels": [
        "Gets defensive or digs in when challenged",
        "Handles most disagreements; sometimes needs help",
        "Open and direct; takes disagreement well and knows when to back down",
        "Disagreements make decisions better",
        "A true thought partner to the founder"
       ]
      },
      {
       "id": "leadership-strategic-thinking",
       "name": "Company strategy and network",
       "levels": [
        "Sticks to product; doesn't help with company direction or bring in contacts",
        "Contributes when invited; makes introductions when asked",
        "Shapes company direction and fundraising; uses their network to help the company",
        "Their advice is sought out; their contacts have brought customers, hires or money",
        "A true co-owner of company direction; their network keeps delivering"
       ]
      }
     ]
    }
   ]
  },
  "research": {
   "name": "Head of Climate Science",
   "sections": [
    {
     "id": "research-innovation-direction",
     "area": "Skills",
     "name": "Research & Innovation Direction",
     "traits": [
      {
       "id": "research-innovation-leadership",
       "name": "Research direction",
       "levels": [
        "No clear view of where research should go",
        "Contributes when asked; supports others' decisions",
        "Owns the research and innovation direction with the models team",
        "Their research is well ahead of competitors",
        "Their direction defines a new approach to decarbonisation"
       ]
      },
      {
       "id": "academic-to-commercial-translation",
       "name": "From research to product",
       "levels": [
        "Research stays academic and never reaches the product",
        "Flags useful research but doesn't shape it into direction",
        "Makes sure cutting-edge research becomes something we can build and ship",
        "Their research leads to an innovative product people love",
        "The reason our science becomes a commercial advantage"
       ]
      },
      {
       "id": "talent-scouting-recruitment",
       "name": "Talent and funding",
       "levels": [
        "Doesn't bring in research talent or grants",
        "Refers candidates and finds grants when prompted",
        "Brings in the right research talent and finds grants independently",
        "Their candidates are consistently strong; grants they win extend our runway",
        "Their reputation attracts talent and funding others can't get"
       ]
      }
     ]
    },
    {
     "id": "engineering-leadership-team-management",
     "area": "Skills",
     "name": "Engineering Leadership & Team Management",
     "traits": [
      {
       "id": "team-leadership-management",
       "name": "Leading the team",
       "levels": [
        "No clear technical direction; the team stalls without them",
        "Some direction; the team relies on them for routine decisions",
        "Clear direction and standards; the team works independently despite their part-time hours",
        "The team handles ambiguity well and performs above its size",
        "The team is fully self-sufficient and a strength of the company"
       ]
      },
      {
       "id": "technical-judgement-at-the-top-level",
       "name": "Big technical decisions",
       "levels": [
        "Absent from the hardest decisions",
        "Weighs in when asked",
        "Weighs in on the hardest decisions where their experience matters most",
        "Prevents costly mistakes; resolves product and engineering disagreements well",
        "Their judgement keeps Neutreeno ahead for years"
       ]
      }
     ]
    },
    {
     "id": "external-voice-thought-leadership",
     "area": "Skills",
     "name": "External Voice & Thought Leadership",
     "traits": [
      {
       "id": "talks-public-representation",
       "name": "Talks and representation",
       "levels": [
        "Talks use outdated language about Neutreeno",
        "Mentions Neutreeno accurately when it comes up",
        "Always represents Neutreeno's latest work accurately in public",
        "Their talks generate interest from talent, partners or customers",
        "One of the best-known voices for Neutreeno's mission"
       ]
      },
      {
       "id": "thought-leadership-output",
       "name": "Papers and credibility",
       "levels": [
        "No papers or webinars; their profile doesn't help Neutreeno",
        "Occasional content when prompted",
        "Drives papers and webinars that make Neutreeno credible to academia, investors and customers",
        "Their work is widely cited and opens doors for Neutreeno",
        "Their work is a reference point; Neutreeno's credibility is tied to their reputation"
       ]
      }
     ]
    }
   ]
  },
  "carbon-data": {
   "name": "Carbon Data Engineer",
   "sections": [
    {
     "id": "data-quality-maintenance",
     "area": "Skills",
     "name": "Data Quality Maintenance",
     "traits": [
      {
       "id": "audit-readiness",
       "name": "Audit readiness",
       "levels": [
        "No audit preparation; references and versions are unreliable",
        "Basic records; can support an audit with help",
        "Databases are audit-ready, with current references and reliable versioning",
        "Could pass an audit at any time without a scramble",
        "Our data integrity becomes a selling point"
       ]
      },
      {
       "id": "data-cleaning",
       "name": "Clean data",
       "levels": [
        "Databases are cluttered with old or unused data",
        "Cleans data when asked",
        "Keeps databases clean and archives old data without being asked",
        "Their standards become the team norm",
        "Our reference data is a company-wide standard because of them"
       ]
      },
      {
       "id": "data-quality-validation",
       "name": "Checking the numbers",
       "levels": [
        "Data isn't checked; nobody owns number quality",
        "Basic checks catch obvious errors",
        "Checks data systematically against mass and energy balances; owns number quality",
        "Catches subtle errors; the numbers are trusted completely",
        "Gives the measurement team industry-leading confidence"
       ]
      }
     ]
    },
    {
     "id": "data-supply-for-measurement-delivery",
     "area": "Skills",
     "name": "Data Supply for Measurement Delivery",
     "traits": [
      {
       "id": "lead-time-minimisation",
       "name": "Getting data in early",
       "levels": [
        "The measurement team waits on data",
        "Gathers data when asked, reasonably quickly",
        "Gets data ahead of need; automates and improves how data is gathered",
        "Finds new data sources; speeds up the whole team and opens new sectors",
        "Nobody can match how fast Neutreeno takes in data"
       ]
      },
      {
       "id": "data-update-channel",
       "name": "Keeping the team informed",
       "levels": [
        "No visibility of available data; changes land unannounced",
        "Shares what's available and big changes when asked",
        "The team always knows what data is available and what has changed",
        "Their updates are a model; trust in the database is high",
        "Makes our data the most transparent and trusted in the field"
       ]
      }
     ]
    },
    {
     "id": "data-pipeline-dev-schema-evolution",
     "area": "Skills",
     "name": "Data Pipeline Development & Schema Evolution",
     "traits": [
      {
       "id": "data-scraping-for-existing-pipelines",
       "name": "Pipelines",
       "levels": [
        "Pipelines break or go stale; new ones only built after something breaks",
        "Maintains pipelines with guidance; builds new ones when scoped for them",
        "Maintains versioned, scheduled pipelines and builds new ones ahead of need with the ML team",
        "Pipelines are so reliable the ML team barely thinks about them; automation cuts manual work",
        "Pipelines are a foundation the company scales on for years"
       ]
      },
      {
       "id": "schema-development-upkeep",
       "name": "Database design",
       "levels": [
        "No ownership of database design; documentation is out of date",
        "Changes the design when told; updates documentation with reminders",
        "The go-to expert on database design; keeps documentation current",
        "Design scales cleanly; documentation is the source of truth",
        "Their database design becomes the company standard"
       ]
      },
      {
       "id": "training-data-expertise",
       "name": "Training data safeguards",
       "levels": [
        "Not involved in safeguarding ML training data",
        "Helps with safeguards when asked",
        "Defines training data safeguards from carbon and data science angles",
        "Catches training data risks others miss",
        "A rare strength in Neutreeno's ML work"
       ]
      }
     ]
    }
   ]
  },
  "climate-systems-lead": {
   "name": "Climate Systems Engineering Lead",
   "sections": [
    {
     "id": "research-innovation",
     "area": "Skills",
     "name": "Research & Innovation",
     "traits": [
      {
       "id": "world-class-model-awareness",
       "name": "Knowing the field",
       "levels": [
        "Limited knowledge of leading models, techniques or competitors",
        "Follows major developments; limited view of competitors",
        "Deep knowledge of the best models, techniques and competitor approaches",
        "Spots opportunities before others; competitor insight shapes strategy",
        "Their knowledge of the field is a cornerstone for Neutreeno"
       ]
      },
      {
       "id": "research-direction-innovation",
       "name": "Research direction",
       "levels": [
        "Follows direction without shaping it",
        "Contributes some ideas",
        "Helps shape the research agenda; separates real techniques from hype",
        "Co-leads the research agenda; their calls are trusted",
        "Shapes research direction as much as the Head of Engineering; their calls pay off"
       ]
      },
      {
       "id": "research-translation",
       "name": "Applying research",
       "levels": [
        "Can't apply current papers; can't manage outside partners",
        "Applies established methods with guidance; supports partner work",
        "Adapts state-of-the-art methods without prompting; runs research partnerships well",
        "Builds new approaches from cutting-edge research; partners deliver better because of them",
        "Brings features into the product the industry didn't think possible"
       ]
      }
     ]
    },
    {
     "id": "engineering-systems-thinking",
     "area": "Skills",
     "name": "Engineering & Systems Thinking",
     "traits": [
      {
       "id": "python-engineering-quality",
       "name": "Code and architecture",
       "levels": [
        "Code is hard to build on; designs pieces in isolation",
        "Clean, working code with guidance; understands the existing system",
        "Clean, maintainable code; designs how models, data and infrastructure fit together",
        "Their code and architecture are the team's reference; they anticipate bottlenecks",
        "Their standards and architecture give Neutreeno a lasting technical lead"
       ]
      },
      {
       "id": "model-quality-verification",
       "name": "Model quality",
       "levels": [
        "Models ship without validation; quality issues reach production",
        "Basic checks against a simple benchmark",
        "Models are tuned, benchmarked and tested before they ship",
        "Rigorous, repeatable validation; a high bar on every metric",
        "Every model that ships can be trusted to be world-class"
       ]
      },
      {
       "id": "technical-judgement",
       "name": "Technical judgement",
       "levels": [
        "Uses the same approach for every problem",
        "Sensible build, adapt or buy calls on simple cases",
        "Knows when to build, adapt or buy",
        "Their calls save time and give better results",
        "Their judgement shapes company technology strategy"
       ]
      }
     ]
    },
    {
     "id": "product-deployment-team-leadership",
     "area": "Skills",
     "name": "Product Deployment & Team Leadership",
     "traits": [
      {
       "id": "model-feature-deployment",
       "name": "From research to product",
       "levels": [
        "Model improvements rarely reach the product cleanly",
        "Oversees the path from research to product features",
        "Owns the model team's features end to end, working closely with product and engineering",
        "Delivery is fast and predictable; connects research, engineering and product",
        "Neutreeno ships model features faster than the market expects"
       ]
      },
      {
       "id": "customer-discovery",
       "name": "Customer insight",
       "levels": [
        "Doesn't talk to customers",
        "Joins customer calls when invited",
        "Runs customer interviews with product; turns needs into model features",
        "Their customer insight shapes the roadmap",
        "Their insights lead to world-leading model features"
       ]
      },
      {
       "id": "team-leadership-ownership",
       "name": "Leading the team",
       "levels": [
        "Does the work themselves; the team doesn't own anything",
        "Assigns work clearly; the team needs regular check-ins",
        "The team delivers reliably and owns its work",
        "Develops the team into stronger engineers who own outcomes",
        "The team owns outcomes fully; the function scales beyond their own hours"
       ]
      }
     ]
    }
   ]
  },
  "ae": {
   "name": "Account Executive",
   "sections": [
    {
     "id": "domain-fluency-solution-selling",
     "area": "Skills",
     "name": "Domain Fluency & Solution Selling",
     "traits": [
      {
       "id": "sustainability-technical-fluency",
       "name": "Sustainability and product knowledge",
       "levels": [
        "Can't talk credibly about carbon, decarbonisation or regulation; relies on others for demos",
        "Holds a basic conversation on the topics; runs standard demos",
        "Credible on every key topic; demos confidently, tailored to the customer, and handles technical questions live",
        "Senior buyers treat them as a peer; demos regularly move deals forward",
        "Their knowledge is a reason big buyers trust Neutreeno"
       ]
      },
      {
       "id": "authentic-thoughtful-selling",
       "name": "Thoughtful selling",
       "levels": [
        "Comes across as pushy or scripted",
        "Asks good questions and builds rapport",
        "Never pushy; builds real trust, as Neutreeno's culture expects",
        "Prospects open up to them more than to a typical rep",
        "Customers say our sales process is unlike any other vendor's"
       ]
      },
      {
       "id": "discovery-differentiation",
       "name": "Discovery and differentiation",
       "levels": [
        "Misses the real problem; can't say why Neutreeno is better",
        "Asks good discovery questions; explains our edge at a surface level",
        "Finds the real problem and how buyers will decide; shows why we beat rivals or an in-house build",
        "Surfaces decision criteria early; competitor comparisons rarely stall deals",
        "Their approach becomes how other AEs are trained"
       ]
      }
     ]
    },
    {
     "id": "hitting-targets-new-logos",
     "area": "Skills",
     "name": "Hitting Targets & New Logos",
     "traits": [
      {
       "id": "target-attainment",
       "name": "Hitting quota",
       "levels": [
        "Regularly misses quota",
        "Hits quota some quarters",
        "Consistently hits and beats quota",
        "A top performer the forecast can rely on",
        "Sets the bar for the rest of the team"
       ]
      },
      {
       "id": "landing-new-logos",
       "name": "Winning new customers",
       "levels": [
        "Relies on warm or inherited pipeline",
        "Wins occasional new customers, mostly from inbound or referrals",
        "Hunts and wins new enterprise customers",
        "Builds their own pipeline in accounts others thought out of reach",
        "Their new wins drive Neutreeno's fast growth"
       ]
      }
     ]
    },
    {
     "id": "deal-execution-discipline-strategy",
     "area": "Skills",
     "name": "Deal Execution, Discipline & Strategy",
     "traits": [
      {
       "id": "deal-value-velocity",
       "name": "Deal size and speed",
       "levels": [
        "Small, slow deals",
        "Negotiates reasonably; average deal speed",
        "Grows deal size and length of contract; closes faster by removing blockers early",
        "Deals are bigger and faster than the team average",
        "Sets the company standard for deal value and speed"
       ]
      },
      {
       "id": "full-ownership-follow-through",
       "name": "Ownership and follow-through",
       "levels": [
        "Deals and contacts go cold",
        "Follows up when reminded",
        "Nothing they own goes cold; keeps the CRM and forecast accurate",
        "A model of pipeline discipline for the team",
        "Trusted with the most important deals"
       ]
      },
      {
       "id": "securing-references-case-studies",
       "name": "References",
       "levels": [
        "Doesn't ask customers for references",
        "Secures an early reference in exchange for something",
        "Wins logos, case studies and references that help future deals",
        "Their references actively help close new deals",
        "Their references open doors competitors can't"
       ]
      },
      {
       "id": "bdr-leadership",
       "name": "Leading BDRs",
       "levels": [
        "Little real support for BDRs",
        "Gives BDRs feedback, with limited results",
        "Coaches BDRs, sets outreach standards and develops them",
        "Their BDRs outperform and credit them for it",
        "BDRs want to work with them; their coaching produces future AEs"
       ]
      },
      {
       "id": "gtm-strategy-icp-pricing",
       "name": "Go-to-market input",
       "levels": [
        "No input on target customers or pricing",
        "Occasional feedback on target customers",
        "Shapes target customers, pricing and packaging from what they hear in the market",
        "Their input sharpens targeting and pricing and opens new pipeline",
        "Shapes company strategy and creates major growth"
       ]
      }
     ]
    }
   ]
  },
  "cs": {
   "name": "Customer Success",
   "sections": [
    {
     "id": "onboarding-value-delivery",
     "area": "Skills",
     "name": "Onboarding & Value Delivery",
     "traits": [
      {
       "id": "onboarding-activation",
       "name": "Onboarding",
       "levels": [
        "Slow or patchy onboarding; customers see little value in the first 90 days",
        "Gets customers set up and live",
        "Customers are live and seeing value fast; a strong first 90 days",
        "Sets the standard for onboarding; some customers grow quickly",
        "World-class onboarding; customers often grow from pilot within 90 days"
       ]
      },
      {
       "id": "product-fluency-enablement",
       "name": "Product and sustainability expertise",
       "levels": [
        "Can't train customers or answer technical or sustainability questions",
        "Trains customers on the basics; spots obvious issues in their approach",
        "Trains customers and drives use of the right features; pinpoints what they're getting wrong and how the platform fixes it",
        "Surfaces gaps customers hadn't seen; changes their sustainability path",
        "Customers see them as the key to their sustainability plans"
       ]
      },
      {
       "id": "delivering-a-killer-story",
       "name": "Telling the story",
       "levels": [
        "Shares raw data with no story",
        "Builds a basic story around the results",
        "Turns results into a story customers remember and act on",
        "Their stories lead customers to grow quickly",
        "Their stories are a reason customers stay, grow and recommend us"
       ]
      }
     ]
    },
    {
     "id": "retention-renewals-growth",
     "area": "Skills",
     "name": "Retention, Renewals & Growth",
     "traits": [
      {
       "id": "retention-churn-prevention",
       "name": "Retention and renewals",
       "levels": [
        "Risks are spotted too late; renewals bring surprises",
        "Catches obvious risks; manages renewals with reminders",
        "Spots risk early and secures renewals with no surprises",
        "Industry-best retention; renewals are smooth and often expanded",
        "Leading retention and renewal rates, even in tough markets"
       ]
      },
      {
       "id": "expansion-upsell",
       "name": "Growing accounts",
       "levels": [
        "Doesn't look for growth in accounts",
        "Spots obvious chances to grow an account",
        "Grows accounts into larger, multi-team, multi-year relationships",
        "Grows accounts beyond expectations",
        "Their growth revenue is a reliable part of company growth"
       ]
      },
      {
       "id": "references-advocacy",
       "name": "References and advocacy",
       "levels": [
        "Doesn't ask happy customers for references",
        "Gets an occasional reference",
        "Turns happy customers into case studies, references and advocates",
        "Their customers actively help close new deals",
        "Their references are our biggest commercial asset"
       ]
      }
     ]
    },
    {
     "id": "relationship-ownership-discipline-voc",
     "area": "Skills",
     "name": "Relationship Ownership, Discipline & VoC",
     "traits": [
      {
       "id": "full-account-ownership-follow-through",
       "name": "Account ownership",
       "levels": [
        "Accounts go cold; follow-up is reactive",
        "Follows up on all accounts",
        "Every account is actively looked after; proactive, not reactive",
        "Their account plans are fully trusted",
        "Accounts need the founder only for light touchpoints"
       ]
      },
      {
       "id": "authentic-thoughtful-relationships",
       "name": "Customer relationships",
       "levels": [
        "Relationships feel transactional",
        "Builds good rapport",
        "Builds real trust; a consultant, not a vendor",
        "Customers see them as a true partner",
        "A big reason customers want to work with Neutreeno"
       ]
      },
      {
       "id": "crm-process-discipline",
       "name": "Data and forecasting",
       "levels": [
        "Messy CRM; unreliable health scores and forecasts",
        "Logs activity and health data well",
        "Clean data, accurate health scores, reliable renewal forecasts",
        "Their forecasts are trusted across the commercial team",
        "Their data shapes leadership strategy"
       ]
      },
      {
       "id": "voice-of-the-customer",
       "name": "Voice of the customer",
       "levels": [
        "Doesn't share customer insight with product or leadership",
        "Shares feedback when it comes up",
        "Feeds structured customer insight to product and leadership; influences the roadmap",
        "Spots product trends that set Neutreeno apart",
        "Their feedback changes the direction of the product"
       ]
      }
     ]
    }
   ]
  }
 }
};
