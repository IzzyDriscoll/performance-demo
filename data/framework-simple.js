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
  }
 }
};
