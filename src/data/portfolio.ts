export interface ScreenshotItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  frame?: "browser" | "plain" | "sheet";
  group?: string;
}

export interface ServiceCategory {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ToolCategory {
  category: string;
  description: string;
  tools: string[];
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string; // Replace placeholder when ready
  context: string;
  highlights: string[];
}

export interface MetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface OptionalScreenshotSlot {
  id: string;
  label: string;
  description: string;
  src: string; // Leave empty string "" until a screenshot is supplied
  alt: string;
  width?: number;
  height?: number;
}

/**
 * Helper to detect unresolved placeholder tokens like "[EMAIL_PLACEHOLDER]"
 * so public visitors never see raw brackets or broken links.
 */
export function isPlaceholder(value: string | undefined | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return trimmed.startsWith("[") && trimmed.endsWith("]");
}

/**
 * Central Portfolio Configuration
 * Edit all personal details, links, media paths, and project data here.
 * Any value formatted as [UPPERCASE_PLACEHOLDER] is safely hidden or shown
 * as an intentional "Available on request" / "Coming soon" state publicly.
 */
export const portfolioConfig = {
  siteUrl: "https://bhuvana-va-portfolio.vercel.app", // Update after deploying to Vercel

  profile: {
    name: "Bhuvana Sri Chikoti",
    shortName: "Bhuvana",
    initials: "BC",
    title: "AI-Powered Virtual Assistant & Business Operations Specialist",
    tagline:
      "Executive Support | Administrative Operations | Client Management | AI Workflow Automation",
    location: "Hyderabad, India",
    availability: "Open to remote roles & international freelance collaborations",
    education: {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Matrusri Engineering College",
      graduationYear: "2026",
    },
    linkedinUrl: "https://www.linkedin.com/in/bhuvana-srii",
    email: "[EMAIL_PLACEHOLDER]",
    resumePath: "[RESUME_FILE_PLACEHOLDER]",
    profileImagePath: "[PROFILE_IMAGE_PLACEHOLDER]",
    profileImageAlt: "Portrait of Bhuvana Sri Chikoti",
  },

  hero: {
    eyebrow: "Virtual Assistance & Business Operations",
    headlineLine1: "Your business, organised.",
    headlineLine2: "Your time, reclaimed.",
    introduction:
      "Hi, I'm Bhuvana, an AI-Powered Virtual Assistant and Business Operations Specialist. I help entrepreneurs, founders and growing teams manage their administrative work, organise business processes and reduce repetitive tasks through structured systems and AI-assisted workflows.",
    primaryCta: "Explore My Work",
    secondaryCta: "Let's Work Together",
    resumeCta: "View Resume",
  },

  about: {
    eyebrow: "About Me",
    heading: "Structured administration backed by technical clarity.",
    paragraphs: [
      "I am a Computer Science and Engineering graduate (2026) with practical experience in business operations, community management, team coordination, social media management and partnerships.",
      "I combine dependable organisational habits with technical fluency to build clean administrative systems, keep business records structured and streamline repetitive day-to-day workflows.",
      "My experience spans coordinating events, guiding teams of interns, communicating with stakeholders, organising operational documentation and building AI-assisted productivity applications. Rather than treating administration as isolated tasks, I design clear processes that help founders stay focused, communicate reliably and spend less energy on manual follow-ups.",
    ],
    pillars: [
      {
        title: "Executive Clarity",
        detail:
          "Structured calendars, triaged inboxes and concise status reporting that protect leadership focus time.",
      },
      {
        title: "Dependable Systems",
        detail:
          "Connected trackers, documented SOPs and repeatable checklists built so nothing quietly slips through.",
      },
      {
        title: "AI-Enabled Efficiency",
        detail:
          "A technical background applied practically to speed up summarisation, templating and operational workflows.",
      },
    ],
  },

  services: [
    {
      index: "01",
      title: "Executive & Administrative Support",
      summary: "Daily scheduling, communication triage and calm behind-the-scenes organisation for busy leaders.",
      items: [
        "Calendar management",
        "Meeting scheduling",
        "Appointment coordination",
        "Inbox organisation",
        "Email drafting",
        "Follow-up management",
        "Document organisation",
      ],
    },
    {
      index: "02",
      title: "Client Management",
      summary: "Structured client lifecycles from first onboarding questionnaire through deliverables and invoicing.",
      items: [
        "Client onboarding",
        "Client database management",
        "CRM updates",
        "Deliverable tracking",
        "Client communication",
        "Invoice and payment tracking",
      ],
    },
    {
      index: "03",
      title: "Business Operations",
      summary: "Clear ownership, repeatable SOPs and visibility across ongoing projects and internal teams.",
      items: [
        "Project coordination",
        "Task management",
        "Team coordination",
        "Workflow organisation",
        "Operational reporting",
        "SOP documentation",
      ],
    },
    {
      index: "04",
      title: "Research & Outreach",
      summary: "Organised prospect research, clean contact records and thoughtful partnership follow-ups.",
      items: [
        "Business research",
        "Potential partner research",
        "Contact database organisation",
        "Professional outreach drafting",
        "Partnership tracking",
        "Follow-up coordination",
      ],
    },
    {
      index: "05",
      title: "AI & Workflow Automation",
      summary: "Practical AI-assisted routines and custom templates that remove repetitive administrative friction.",
      items: [
        "AI-assisted administrative workflows",
        "Meeting notes summarisation",
        "Task extraction",
        "Reusable workflow templates",
        "AI-assisted email drafting",
        "Custom productivity systems",
      ],
    },
    {
      index: "06",
      title: "Social Media Administrative Support",
      summary: "Behind-the-scenes planning, scheduling coordination and reporting for content teams.",
      items: [
        "Content calendar organisation",
        "Content scheduling coordination",
        "Deliverable management",
        "Content team coordination",
        "Performance report preparation",
        "Community management support",
      ],
    },
  ] satisfies ServiceCategory[],

  tools: [
    {
      category: "Executive Productivity",
      description: "Core communication, scheduling and document workflows.",
      tools: [
        "Gmail",
        "Google Calendar",
        "Google Drive",
        "Google Docs",
        "Microsoft Office",
      ],
    },
    {
      category: "Operations & Project Management",
      description: "Centralised workspaces, databases and operational trackers.",
      tools: [
        "Notion",
        "Google Sheets",
        "Microsoft Excel",
        "Google Forms",
        "Airtable",
        "Jira",
      ],
    },
    {
      category: "AI & Automation",
      description: "Modern AI assistants and practical productivity tooling.",
      tools: [
        "ChatGPT",
        "Gemini",
        "Google Antigravity",
        "AI-assisted workflow development",
        "Next.js",
        "Supabase",
      ],
    },
    {
      category: "Content & Communication",
      description: "Visual coordination and stakeholder communication channels.",
      tools: [
        "Canva",
        "Adobe Express",
        "LinkedIn",
        "Social media management tools",
      ],
    },
  ] satisfies ToolCategory[],

  experience: [
    {
      organization: "DevCatalyst",
      role: "Operations, Community Management & Partnerships",
      period: "[DATE_PLACEHOLDER_DEVCATALYST]",
      context: "Community & Event Operations",
      highlights: [
        "Planned and coordinated event execution and day-to-day operational logistics.",
        "Managed stakeholder communication, partner outreach and structured follow-ups.",
        "Coordinated team responsibilities and maintained administrative documentation.",
        "Supported ongoing community engagement and event readiness workflows.",
      ],
    },
    {
      organization: "Viswam AI",
      role: "AI Development & Team Leadership Internship",
      period: "[DATE_PLACEHOLDER_VISWAM]",
      context: "Team Coordination & Delivery",
      highlights: [
        "Coordinated a team of 10 interns across assigned project workstreams.",
        "Managed task allocation, clear ownership and ongoing progress monitoring.",
        "Maintained steady project communication and collaborative follow-through.",
      ],
    },
    {
      organization: "Social Media & Brand Management",
      role: "Multi-Account Administrative & Content Support",
      period: "[DATE_PLACEHOLDER_SOCIAL_MEDIA]",
      context: "Freelance / Brand Support",
      highlights: [
        "Supported multiple brand accounts with content planning and coordination.",
        "Handled client communication, deliverable tracking and schedule alignment.",
        "Prepared performance summaries and supported day-to-day community engagement.",
      ],
    },
  ] satisfies ExperienceItem[],

  featuredProjects: [
    {
      id: "executive-support",
      number: "01",
      title: "Executive Support & Business Administration",
      type: "Independent Business Simulation",
      href: "/projects/executive-support",
      shortDescription:
        "A complete executive support system designed for a simulated marketing agency, demonstrating calendar management, inbox organisation, task prioritisation, meeting coordination and administrative documentation.",
      tools: [
        "Gmail",
        "Google Calendar",
        "Notion",
        "Google Sheets",
        "Google Drive",
        "Google Docs",
      ],
      capabilities: [
        "Executive calendar management",
        "Scheduling conflict resolution",
        "Email management",
        "Priority-based communication",
        "Follow-up tracking",
        "Meeting preparation",
        "Task management",
        "SOP documentation",
      ],
      previewImage: {
        src: "/projects/executive-support/calendar-weekly-schedule.png",
        alt: "Weekly executive Google Calendar for Studio North with colour-coded meetings, focus blocks, and recurring routines",
        width: 1290,
        height: 700,
      },
      secondaryPreviewImage: {
        src: "/projects/executive-support/notion-all-tasks.png",
        alt: "Notion All Tasks database displaying 13 tracked executive tasks with priority, status, owner, and category columns",
        width: 1468,
        height: 852,
      },
    },
    {
      id: "client-management",
      number: "02",
      title: "Client Management & Administrative Operations",
      type: "Independent Business Simulation",
      href: "/projects/client-management",
      shortDescription:
        "An integrated client administration system covering client records, onboarding, deliverables, invoice tracking, payment monitoring and operational reporting.",
      tools: ["Google Sheets", "Google Forms", "Google Drive", "Google Docs"],
      capabilities: [
        "Client database management",
        "Client onboarding",
        "Deliverable tracking",
        "Invoice administration",
        "Payment monitoring",
        "Spreadsheet automation",
        "Business dashboards",
      ],
      previewImage: {
        src: "/projects/client-management/client-operations-dashboard.png",
        alt: "Studio North Client Operations Dashboard showing eight KPIs, four operational charts, and management alerts",
        width: 721,
        height: 621,
      },
    },
    {
      id: "catalystops-ai",
      number: "03",
      title: "CatalystOps AI",
      type: "Functional AI-Powered Operations Application",
      href: "/projects/catalystops-ai",
      shortDescription:
        "An AI-assisted event management, task coordination and partnership outreach platform inspired by my real operations experience at DevCatalyst. Brings event records, project tasks, reusable operational templates, team coordination, outreach management and scheduling into a centralised workspace.",
      tools: ["Next.js", "TypeScript", "AI Workflows", "Operational Templates"],
      capabilities: [
        "Event operations dashboard",
        "Collaborative task management",
        "Reusable event and hackathon templates",
        "Partnership and email outreach tracking",
        "Calendar management",
        "AI-assisted administrative workflows",
      ],
      liveUrl: "https://catalystops-ai.vercel.app/",
      optionalPreviewImage: "", // Add e.g. "/projects/catalystops/dashboard.png" when ready
    },
  ],

  caseStudies: {
    executiveSupport: {
      title: "Executive Support & Business Administration",
      category: "Independent Business Simulation",
      role: "Executive Virtual Assistant",
      context: "Studio North — Simulated Digital Marketing Agency (8 team members, 10 active clients)",
      tools: [
        "Gmail",
        "Google Calendar",
        "Notion",
        "Google Sheets",
        "Google Drive",
        "Google Docs",
      ],
      overview:
        "Designed and configured a centralised executive support workspace simulating the daily responsibilities of an Executive Virtual Assistant supporting a marketing agency founder. Every calendar block, email rule, Notion database view, meeting record, weekly report and standard operating procedure connects into one coherent administrative system.",
      challenge: [
        "Managing a busy executive calendar balancing client reviews, onboarding calls, internal team meetings and protected focus time.",
        "Organising incoming business emails so urgent client issues, approvals and invoices surface immediately without manual searching.",
        "Tracking deadlines, founder approvals and pending client follow-ups across multiple workstreams.",
        "Keeping meeting notes, decisions, action items and SOPs easy to find in a structured repository.",
        "Giving leadership a concise weekly snapshot of priorities, open risks and upcoming decisions.",
      ],
      solutionSummary:
        "Rather than leaving communication, scheduling and tasks scattered across disconnected apps, I built a single operating rhythm anchored in Notion and supported by Google Calendar, Gmail, Google Sheets and Google Drive. Each daily workflow follows documented SOPs and priority rules.",
      scopeMetrics: [
        { label: "Recurring calendar routines", value: "3", note: "Daily brief, lunch block, end-of-day review" },
        { label: "Business calendar events", value: "20", note: "Client, internal, focus & admin blocks" },
        { label: "Simulated emails processed", value: "15", note: "Triaged across a 4-level priority system" },
        { label: "Gmail labels & filters", value: "8 / 8*", note: "8 labels; *9 filter rules active in Gmail settings" },
        { label: "Reusable email templates", value: "6", note: "Acknowledgements, confirmations & escalations" },
        { label: "Sample email drafts", value: "5", note: "Prepared for founder review & client follow-up" },
        { label: "Follow-up tracker entries", value: "11", note: "Logged in Google Sheets with owners & due dates" },
        { label: "Executive tasks in Notion", value: "13", note: "Linked across 5 specialised database views" },
        { label: "Meeting documentation sets", value: "2", note: "Internal planning & external client proposal" },
        { label: "Standard operating procedures", value: "3", note: "SOP-001, SOP-002 & SOP-003" },
      ] satisfies MetricItem[],
      skills: [
        "Executive assistance",
        "Time & calendar management",
        "Professional communication",
        "Inbox triage & automation",
        "Task prioritisation",
        "Client coordination",
        "Meeting documentation",
        "Executive reporting",
        "SOP development",
      ],
      outcome:
        "The completed workspace demonstrates how structured administrative systems support an executive's workday—giving leadership clear visibility into commitments, preventing silent follow-up gaps, streamlining approval queues and preserving repeatable processes across the team. Because this is an independent simulation, no real-world revenue gains, hours saved or live client metrics are claimed.",
      disclaimer:
        "This project is an independent business simulation using fictional business information to demonstrate practical virtual assistance and executive administration skills. No actual client engagement or measured business performance improvement is claimed.",
      screenshots: {
        calendar: [
          {
            id: "es-cal-weekly",
            src: "/projects/executive-support/calendar-weekly-schedule.png",
            alt: "Weekly Google Calendar view for Studio North showing Monday through Friday schedule with colour-coded blocks",
            title: "Weekly Executive Schedule",
            caption:
              "Structured Monday–Friday executive calendar separating client meetings (Blueberry), internal meetings (Lavender), protected founder focus time (Basil), administrative blocks (Banana) and critical approvals/deadlines (Tomato).",
            width: 1290,
            height: 700,
            frame: "browser",
          },
          {
            id: "es-cal-conflict",
            src: "/projects/executive-support/calendar-conflict-resolution.png",
            alt: "Google Calendar event detail showing Urgent Proposal Discussion with Nova Retail scheduled after founder approval",
            title: "Scheduling Conflict Resolution",
            caption:
              "Accommodating Nova Retail's urgent 2:30–3:00 PM proposal request with a full meeting agenda and documented founder approval—while shifting Founder Focus Time to 3:00–4:30 PM rather than losing it.",
            width: 1129,
            height: 717,
            frame: "browser",
          },
        ] satisfies ScreenshotItem[],
        inbox: [
          {
            id: "es-inbox-view",
            src: "/projects/executive-support/inbox-organized-view.png",
            alt: "Organised Gmail inbox grouped into Important and unread, Starred, and Everything else with colour-coded business labels",
            title: "Priority-Segmented Inbox",
            caption:
              "Simulated business emails triaged into Important & Unread, Starred and Everything Else using clear colour-coded labels so urgent budget approvals, client corrections and proposal discussions surface immediately.",
            width: 1582,
            height: 784,
            frame: "browser",
          },
          {
            id: "es-inbox-filters",
            src: "/projects/executive-support/inbox-labels-filters.png",
            alt: "Gmail Settings Filters and blocked addresses page displaying automatic routing rules and eight custom business labels",
            title: "Automated Labels & Filter Rules",
            caption:
              "Eight structured Gmail labels paired with automated routing filters covering Urgent/Action Required, Awaiting Response, Client Communications, Meetings & Scheduling, Finance & Invoices, Internal Team, Partnerships & Leads and Completed receipts.",
            width: 1903,
            height: 820,
            frame: "browser",
          },
          {
            id: "es-inbox-urgent",
            src: "/projects/executive-support/inbox-urgent-proposal.png",
            alt: "Incoming email from Nova Retail requesting an urgent business proposal discussion with multiple labels applied",
            title: "Multi-Label Priority Thread",
            caption:
              "Automatic multi-label classification on an incoming urgent client enquiry—tagging Meetings & Scheduling, Partnerships & Leads and Urgent / Action Required simultaneously.",
            width: 1873,
            height: 790,
            frame: "browser",
          },
          {
            id: "es-inbox-drafts",
            src: "/projects/executive-support/inbox-drafts-queue.png",
            alt: "Gmail Drafts folder listing five prepared professional draft responses awaiting review or approval",
            title: "Prepared Response Drafts Queue",
            caption:
              "Five professional draft responses prepared in advance across budget approvals, client enquiries, overdue vendor invoices, scheduling confirmations and urgent creative corrections.",
            width: 1912,
            height: 784,
            frame: "browser",
          },
        ] satisfies ScreenshotItem[],
        notion: [
          {
            id: "es-notion-home",
            src: "/projects/executive-support/notion-dashboard-overview.png",
            alt: "Studio North Executive Dashboard homepage inside Notion displaying office profile, team size, active clients, and working hours",
            title: "Executive Office Hub",
            caption:
              "Central Notion home workspace defining office profile, working hours (9 AM to 6 PM IST), team structure and links to every executive resource.",
            width: 1474,
            height: 829,
            frame: "browser",
          },
          {
            id: "es-notion-tasks",
            src: "/projects/executive-support/notion-all-tasks.png",
            alt: "Notion All Tasks table showing 13 executive tasks with Priority, Status, Assigned To, and Category fields",
            title: "Master Executive Task Database",
            caption:
              "All Tasks table capturing priority tiers (P1-critical through P4-low), workflow status, ownership and functional category across 13 administrative tasks.",
            width: 1468,
            height: 852,
            frame: "browser",
          },
          {
            id: "es-notion-board-1",
            src: "/projects/executive-support/notion-task-board-1.png",
            alt: "Notion Kanban Task Board showing Not started, scheduled, and awaiting response columns",
            title: "Task Board — Queue & Scheduled",
            caption:
              "Kanban workflow grouping upcoming tasks into Not Started, Scheduled and Awaiting Response columns with due dates and owners visible at a glance.",
            width: 1440,
            height: 873,
            frame: "browser",
          },
          {
            id: "es-notion-board-2",
            src: "/projects/executive-support/notion-task-board-2.png",
            alt: "Notion Kanban Task Board showing awaiting response, awaiting approval, and In progress columns",
            title: "Task Board — Approvals & Active",
            caption:
              "Continuation of the Kanban board highlighting items awaiting client response, items awaiting founder approval and active work in progress.",
            width: 1491,
            height: 910,
            frame: "browser",
          },
          {
            id: "es-notion-approvals",
            src: "/projects/executive-support/notion-founder-approvals.png",
            alt: "Filtered Notion view showing Founder Approvals where Approval Required is checked and status is awaiting approval",
            title: "Founder Approvals View",
            caption:
              "Dedicated filtered view isolating only decisions requiring founder sign-off so leadership can review critical approvals in minutes.",
            width: 1461,
            height: 816,
            frame: "browser",
          },
          {
            id: "es-notion-followups",
            src: "/projects/executive-support/notion-followups-resources.png",
            alt: "Notion Follow-ups view paired with the Executive Resources navigation block",
            title: "Follow-Ups & Resource Index",
            caption:
              "Filtered Follow-ups view paired directly with quick links to Meeting Agendas, Weekly Executive Reports, SOPs and the Executive Communication Log.",
            width: 1462,
            height: 694,
            frame: "browser",
          },
          {
            id: "es-notion-calendar",
            src: "/projects/executive-support/notion-task-calendar.png",
            alt: "Notion Task Calendar view plotting task deadlines across the week of 14 to 17 December",
            title: "Task Deadline Calendar",
            caption:
              "Calendar database view plotting every deadline and approval target chronologically across the operating week.",
            width: 1411,
            height: 796,
            frame: "browser",
          },
        ] satisfies ScreenshotItem[],
        meetings: [
          {
            id: "es-meeting-hub",
            src: "/projects/executive-support/meeting-hub.png",
            alt: "Meeting Agendas & Minutes repository index inside Notion linking two documented meetings",
            title: "Meeting Documentation Hub",
            caption:
              "Central repository linking internal planning sessions and external client proposal discussions.",
            width: 1420,
            height: 580,
            frame: "plain",
          },
          {
            id: "es-meeting-nova-details",
            src: "/projects/executive-support/meeting-nova-details.png",
            alt: "Nova Retail Proposal Discussion metadata table listing date, time, location, lead, client, and preparer",
            title: "External Meeting Brief — Nova Retail",
            caption:
              "Structured meeting brief capturing date, time, Google Meet location, meeting lead, client representative and preparation ownership.",
            width: 1485,
            height: 801,
            frame: "plain",
          },
          {
            id: "es-meeting-nova-agenda",
            src: "/projects/executive-support/meeting-nova-agenda.png",
            alt: "Time-boxed meeting agenda for the 30-minute Nova Retail proposal discussion",
            title: "Time-Boxed Meeting Agenda",
            caption:
              "Minute-by-minute 30-minute agenda structured to keep the proposal call focused on requirements, scope, budget and next steps.",
            width: 1422,
            height: 744,
            frame: "plain",
          },
          {
            id: "es-meeting-nova-minutes",
            src: "/projects/executive-support/meeting-nova-minutes.png",
            alt: "Minutes of Meeting for Nova Retail capturing key discussion points and decisions and agreements",
            title: "Minutes & Key Decisions",
            caption:
              "Concise written record separating factual discussion points from formal decisions and agreements.",
            width: 1375,
            height: 721,
            frame: "plain",
          },
          {
            id: "es-meeting-nova-actions",
            src: "/projects/executive-support/meeting-nova-action-items.png",
            alt: "Action Items table showing owner, deadline, and status for post-meeting follow-ups",
            title: "Action Items & Ownership",
            caption:
              "Post-meeting action table assigning owners, deadlines and tracking status before sharing the revised proposal.",
            width: 1344,
            height: 730,
            frame: "plain",
          },
          {
            id: "es-meeting-weekly-team",
            src: "/projects/executive-support/meeting-weekly-team.png",
            alt: "Weekly Team Planning internal meeting documentation showing attendees across Design, Content, and Accounts",
            title: "Internal Weekly Team Planning",
            caption:
              "Second documented meeting set covering internal cross-team planning across Design, Content and Accounts.",
            width: 1383,
            height: 867,
            frame: "plain",
          },
        ] satisfies ScreenshotItem[],
        reportingAndSops: [
          {
            id: "es-report-header",
            src: "/projects/executive-support/report-weekly-header.png",
            alt: "Weekly Executive Report header for 14-18 December 2026 with executive summary",
            title: "Weekly Executive Report — Summary",
            caption:
              "Weekly planning and status report prepared for the founder covering client priorities, approvals and operating focus for 14–18 December 2026.",
            width: 1360,
            height: 867,
            frame: "plain",
          },
          {
            id: "es-report-tasks",
            src: "/projects/executive-support/report-weekly-tasks.png",
            alt: "Task Status Overview table summarising 13 tracked tasks alongside Key Business Updates",
            title: "Task Status & Client Updates",
            caption:
              "Snapshot of task distribution across all statuses paired with bulleted client management updates.",
            width: 876,
            height: 901,
            frame: "plain",
          },
          {
            id: "es-report-updates",
            src: "/projects/executive-support/report-weekly-updates.png",
            alt: "Internal operations, finance summary, and Founder Attention Required decision table",
            title: "Finance & Founder Attention Table",
            caption:
              "Actionable summary highlighting creative progress, pending financial items and exact decisions needing founder sign-off with deadlines.",
            width: 895,
            height: 831,
            frame: "plain",
          },
          {
            id: "es-report-meetings",
            src: "/projects/executive-support/report-weekly-meetings.png",
            alt: "Upcoming Meetings table listing all seven key meetings scheduled between 14 and 18 December",
            title: "Weekly Meeting Look-Ahead",
            caption:
              "Chronological overview of upcoming internal and client meetings for the reporting week.",
            width: 918,
            height: 627,
            frame: "plain",
          },
          {
            id: "es-sop-hub",
            src: "/projects/executive-support/sop-hub.png",
            alt: "Standard Operating Procedures repository index listing SOP-001, SOP-002, and SOP-003",
            title: "SOP Repository Index",
            caption:
              "Documented library covering executive calendar management, inbox management and task & follow-up workflows.",
            width: 1318,
            height: 504,
            frame: "plain",
          },
          {
            id: "es-sop-001-header",
            src: "/projects/executive-support/sop-001-header.png",
            alt: "SOP-001 Executive Calendar Management metadata and objective",
            title: "SOP-001 — Calendar Management",
            caption:
              "Structured SOP header defining organisation, process owner, version, tools, cadence and objective.",
            width: 1255,
            height: 688,
            frame: "plain",
          },
          {
            id: "es-sop-001-proc",
            src: "/projects/executive-support/sop-001-procedure.png",
            alt: "SOP-001 10-step calendar management procedure and Google Calendar colour classification table",
            title: "SOP-001 — Steps & Colour Key",
            caption:
              "10-step daily scheduling workflow paired with the standardised calendar colour classification table.",
            width: 1297,
            height: 906,
            frame: "plain",
          },
          {
            id: "es-sop-002-proc",
            src: "/projects/executive-support/sop-002-procedure.png",
            alt: "SOP-002 11-step inbox management procedure and response time target guidelines",
            title: "SOP-002 — Inbox SLA Guidelines",
            caption:
              "11-step inbox triage checklist paired with priority-based response time targets (P1 within 30 minutes, P2 within 2 hours, P3 within 4 hours).",
            width: 1056,
            height: 906,
            frame: "plain",
          },
          {
            id: "es-sop-003-proc",
            src: "/projects/executive-support/sop-003-procedure.png",
            alt: "SOP-003 task and follow-up management steps and status definitions table",
            title: "SOP-003 — Task & Status Rules",
            caption:
              "Standardised task tracking lifecycle defining clear rules for Not Started, In Progress, Awaiting Approval and Awaiting Response.",
            width: 1237,
            height: 853,
            frame: "plain",
          },
          {
            id: "es-drive-docs",
            src: "/projects/executive-support/drive-meeting-docs.png",
            alt: "Google Drive folder structure My Drive > Studio North > Meeting Agendas & Minutes storing PDF exports",
            title: "Google Drive Document Repository",
            caption:
              "Organised Google Drive hierarchy storing exported PDF records under Studio North > Meeting Agendas & Minutes.",
            width: 730,
            height: 369,
            frame: "browser",
          },
        ] satisfies ScreenshotItem[],
      },
    },

    clientManagement: {
      title: "Client Management & Administrative Operations",
      category: "Independent Business Simulation",
      role: "Client Administration Assistant",
      context: "Studio North — Simulated Digital Marketing Agency",
      tools: ["Google Sheets", "Google Forms", "Google Drive", "Google Docs"],
      overview:
        "Designed and built a connected client operations workbook consolidating client records, onboarding checklists, deliverable tracking, invoice administration and executive KPI reporting into a single automated Google Sheets system linked to Google Forms.",
      challenge: [
        "Scattered client contact details, service packages and contract dates across disconnected files.",
        "Incomplete onboarding handoffs risking delayed kickoffs or missing brand assets and access.",
        "Difficulty tracking deliverable ownership, approval stages and overdue deadlines across multiple accounts.",
        "Manual invoice reconciliation causing slow follow-ups on unpaid or overdue balances.",
        "Time-consuming manual status reporting without a single consolidated management dashboard.",
      ],
      simulatedMetrics: [
        { label: "Client records managed", value: "10", note: "Simulated dataset" },
        { label: "Active client accounts", value: "6", note: "Simulated dataset" },
        { label: "Onboarding records", value: "8", note: "7 completed, 1 pending" },
        { label: "Tracked deliverables", value: "18", note: "Across 7 client accounts" },
        { label: "Completed deliverables", value: "4", note: "22.22% completion rate" },
        { label: "On-time delivery rate", value: "75%", note: "3 of 4 completed on time" },
        { label: "Invoice records managed", value: "13", note: "Across 2 billing months" },
        { label: "Dashboard KPIs & charts", value: "8 / 4", note: "Plus live alert block" },
      ] satisfies MetricItem[],
      simulatedFinancials: [
        { label: "Active monthly retainers", value: "₹1,90,000", note: "Fictional simulation data" },
        { label: "Total invoice value", value: "₹4,20,000", note: "Nov & Dec 2026 sample bills" },
        { label: "Payments recorded", value: "₹3,20,000", note: "Simulated received payments" },
        { label: "Outstanding balances", value: "₹1,00,000", note: "Simulated pending amounts" },
        { label: "Invoice collection rate", value: "76.19%", note: "Calculated via formula" },
      ] satisfies MetricItem[],
      automationFeatures: [
        {
          formula: "VLOOKUP",
          purpose: "Cross-sheet client name retrieval inside deliverables and invoice trackers.",
        },
        {
          formula: "IF & IFERROR",
          purpose: "Conditional status classification and error-free automated calculations.",
        },
        {
          formula: "COUNTIF & COUNTIFS",
          purpose: "Dynamic counts powering onboarding progress, deliverable status and alert summaries.",
        },
        {
          formula: "SUMIF",
          purpose: "Automated financial rollups for monthly retainers, invoiced totals and collections.",
        },
        {
          formula: "TODAY() & Date Math",
          purpose: "Automatic days-remaining, overdue detection and contract expiry monitoring.",
        },
        {
          formula: "Data Validation",
          purpose: "Dropdown menus keeping client IDs, teams, packages and statuses consistent.",
        },
        {
          formula: "Conditional Formatting",
          purpose: "Instant visual cues for overdue items, urgent priorities and expiring contracts.",
        },
        {
          formula: "Google Forms Integration",
          purpose: "Automatic capture of new client onboarding submissions into the connected workbook.",
        },
      ],
      skills: [
        "Client relationship administration",
        "Client onboarding coordination",
        "Spreadsheet automation",
        "Data entry & record integrity",
        "Deliverable & deadline tracking",
        "Invoice & payment monitoring",
        "Operational reporting",
        "Dashboard design",
        "Google Workspace proficiency",
      ],
      outcome:
        "The completed system demonstrates how a Virtual Assistant can turn disconnected client tasks into a transparent, formula-driven operations hub suitable for small businesses, marketing agencies and independent service providers. Sample payment, deliverable and onboarding edits were tested to confirm connected KPIs and charts update dynamically.",
      disclaimer:
        "This project is an independent business simulation created for portfolio demonstration. Studio North, all client names, email addresses (@*.example), financial figures and operational records are fictional sample data and do not represent actual paying clients or real revenue.",
      screenshots: {
        dashboard: [
          {
            id: "cm-dash-main",
            src: "/projects/client-management/client-operations-dashboard.png",
            alt: "Full Studio North Client Operations Dashboard showing eight KPIs, four charts, and management alerts panel",
            title: "Client Operations Dashboard — Executive View",
            caption:
              "Consolidated executive overview presenting 8 automated KPIs, 4 live charts (Client Portfolio, Deliverable Performance, Monthly Invoice Collections, Client Onboarding) and an Items Requiring Attention alert panel.",
            width: 721,
            height: 621,
            frame: "sheet",
          },
          {
            id: "cm-dash-helpers",
            src: "/projects/client-management/dashboard-helper-tables.png",
            alt: "Dashboard sheet zoomed out to reveal the live summary helper tables feeding the four charts",
            title: "Dashboard Architecture & Summary Tables",
            caption:
              "Wider workbook view showing the live formula-driven summary tables positioned alongside the dashboard to power real-time chart updates.",
            width: 1392,
            height: 625,
            frame: "sheet",
          },
        ] satisfies ScreenshotItem[],
        database: {
          id: "cm-client-db",
          src: "/projects/client-management/client-master-database.png",
          alt: "Client Master Database sheet listing 10 simulated clients CL-001 through CL-010 with packages, retainers, contract dates, and statuses",
          title: "Client Master Database (CL-001 to CL-010)",
          caption:
            "Single source of truth for 10 fictional client accounts capturing industry, contact, fictional @*.example email, service package, monthly retainer, contract dates, account manager, status dropdowns and billing day.",
          width: 1546,
          height: 450,
          frame: "sheet",
        } satisfies ScreenshotItem,
        onboardingTracker: {
          id: "cm-onboarding-tracker",
          src: "/projects/client-management/onboarding-tracker.png",
          alt: "Client Onboarding Tracker with checkbox requirements, automatic completion percentages, status, and next action",
          title: "Automated Onboarding Checklist Tracker",
          caption:
            "Six-step checkbox tracker covering form submission, contract sign-off, initial payment, brand assets, account access and kickoff meeting—automatically calculating completion % and status.",
          width: 1918,
          height: 822,
          frame: "sheet",
        } satisfies ScreenshotItem,
        onboardingForms: [
          {
            id: "cm-form-1",
            src: "/projects/client-management/onboarding-form-section-1.png",
            alt: "Google Form Section 1 of 3 collecting business name, industry, contact details, website URL, and social links",
            title: "Form Section 1 — Brand Profile",
            caption: "Captures core business details, primary contact, website and social profiles.",
            width: 628,
            height: 717,
            frame: "plain",
          },
          {
            id: "cm-form-2",
            src: "/projects/client-management/onboarding-form-section-2.png",
            alt: "Google Form Section 2 of 3 capturing service package, marketing goals, target audience, and preferred platforms",
            title: "Form Section 2 — Service Scope",
            caption: "Standardises selected package, marketing goals, target audience and platform mix.",
            width: 721,
            height: 826,
            frame: "plain",
          },
          {
            id: "cm-form-3",
            src: "/projects/client-management/onboarding-form-section-3.png",
            alt: "Google Form Section 3 of 3 collecting preferred communication channel, meeting time, start date, billing email, and asset folder link",
            title: "Form Section 3 — Admin Preferences",
            caption: "Gathers communication preferences, meeting slots, billing contact and brand asset link.",
            width: 534,
            height: 616,
            frame: "plain",
          },
        ] satisfies ScreenshotItem[],
        deliverables: {
          id: "cm-deliverables",
          src: "/projects/client-management/deliverables-tracker.png",
          alt: "Deliverables Tracker displaying 18 tasks with VLOOKUP client names, assigned teams, priorities, deadlines, days remaining, and status alerts",
          title: "Deliverables & Deadline Tracker (18 Tasks)",
          caption:
            "Tracks ownership, approval stages, completion dates and automatic deadline classification (Overdue, Due Today, Due Soon, On Track, Delivered On Time, Delivered Late).",
          width: 1308,
          height: 843,
          frame: "sheet",
        } satisfies ScreenshotItem,
        invoices: {
          id: "cm-invoices",
          src: "/projects/client-management/invoice-payment-tracker.png",
          alt: "Invoice and Payment Tracker showing 13 fictional invoices INV-001 to INV-013 across Nov and Dec 2026 with payment statuses and overdue days",
          title: "Invoice & Payment Tracker (13 Simulated Invoices)",
          caption:
            "Monitors invoice values, received payments, outstanding balances, overdue day counts and payment methods—automatically classifying Paid, Unpaid, Partially Paid and Overdue records.",
          width: 1356,
          height: 835,
          frame: "sheet",
        } satisfies ScreenshotItem,
      },
    },

    catalystOps: {
      title: "CatalystOps AI",
      subtitle: "AI-Powered Event Operations & Team Management Platform",
      category: "Functional Deployed Application",
      context: "Inspired by real event operations experience at DevCatalyst",
      liveUrl: "https://catalystops-ai.vercel.app/",
      businessProblem:
        "During event planning, task assignments, partnership outreach, timelines and reusable operational checklists often end up fragmented across chat threads, spreadsheets and separate documents. CatalystOps AI was created to bring these interconnected workflows into a single structured workspace.",
      modules: [
        {
          index: "01",
          title: "Event Overview Dashboard",
          description:
            "Central snapshot of active event records, operational readiness and priority items across teams.",
        },
        {
          index: "02",
          title: "Collaborative Task Tracker",
          description:
            "Structured task ownership, statuses and deadlines keeping event teams coordinated in one view.",
        },
        {
          index: "03",
          title: "Reusable Template Library",
          description:
            "Standardised checklists and planning templates adapted so future events start from a proven base.",
        },
        {
          index: "04",
          title: "Partnership & Email Outreach Tracker",
          description:
            "Organised tracking for potential partner outreach, communication stages and follow-up actions.",
        },
        {
          index: "05",
          title: "Unified Calendar",
          description:
            "Shared scheduling view aligning key event dates, milestones and team coordination.",
        },
        {
          index: "06",
          title: "AI-Assisted Administrative Workflows",
          description:
            "Practical AI support assisting with repetitive administrative preparation and structured workflows.",
        },
      ],
      reusableTemplates: [
        {
          name: "Event Planning Checklist",
          detail: "Structured operational milestones from initial planning through post-event wrap-up.",
        },
        {
          name: "Social Media Team Checklist",
          detail: "Coordinated content, announcement and coverage tasks aligned to event timelines.",
        },
        {
          name: "Hackathon Project Management Template",
          detail: "Multi-track workflow structure built around hackathon logistics and team ownership.",
        },
        {
          name: "Reusable Event Project Template",
          detail: "Adaptable starting blueprint turning repeatable administrative tasks into digital workflows.",
        },
      ],
      skills: [
        "Business process analysis",
        "Event operations",
        "Project coordination",
        "Stakeholder management",
        "Workflow automation",
        "AI-assisted administration",
        "Digital productivity systems",
      ],
      /**
       * Optional screenshot slots. Leave `src` empty ("") to keep hidden.
       * When you add real CatalystOps screenshots to /public/projects/catalystops/,
       * fill in `src`, `width`, and `height` and they appear automatically.
       */
      optionalScreenshots: [
        {
          id: "co-dashboard",
          label: "Operations Dashboard",
          description: "High-level view of active events and team priorities.",
          src: "",
          alt: "CatalystOps AI Operations Dashboard",
        },
        {
          id: "co-tasks",
          label: "Task Tracker",
          description: "Collaborative task management and ownership view.",
          src: "",
          alt: "CatalystOps AI Collaborative Task Tracker",
        },
        {
          id: "co-templates",
          label: "Template Library",
          description: "Reusable event and hackathon operational templates.",
          src: "",
          alt: "CatalystOps AI Template Library",
        },
        {
          id: "co-outreach",
          label: "Outreach Tracker",
          description: "Partnership and email outreach tracking pipeline.",
          src: "",
          alt: "CatalystOps AI Partnership Outreach Tracker",
        },
        {
          id: "co-calendar",
          label: "Unified Calendar",
          description: "Shared scheduling and milestone timeline.",
          src: "",
          alt: "CatalystOps AI Unified Calendar",
        },
      ] as OptionalScreenshotSlot[],
      disclaimer:
        "CatalystOps AI is an independent portfolio application inspired by real operational experience and publicly available DevCatalyst information. It is not presented as an officially adopted internal DevCatalyst system. Original internal operational documents are not exposed.",
    },
  },

  contact: {
    eyebrow: "Get in Touch",
    heading: "Let's make your workday easier.",
    copy: "Whether you need help managing your inbox, coordinating projects, organising client operations or building more efficient administrative systems, I'd love to discuss how I can support your business.",
  },
};
