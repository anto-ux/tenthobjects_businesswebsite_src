export type PageRoute = 'home' | 'services' | 'platform' | 'workflow' | 'portfolio';

export interface ServicePillar {
  index: string;
  id: 'strategy' | 'engineering';
  label: string;
  title: string;
  subtitle: string;
  summary: string;
  principle: string;
  keyFocus: {
    title: string;
    detail: string;
  }[];
  engagementModels: {
    name: string;
    duration: string;
    outcome: string;
  }[];
  estimatorPreset: EstimatorTrack['id'];
}

export interface ComparisonRow {
  dimension: string;
  conventional: string;
  tenthObjects: string;
}

export interface Differentiator {
  index: string;
  title: string;
  description: string;
}

export interface PlatformModule {
  id: string;
  index: string;
  name: string;
  category: string;
  oneLiner: string;
  description: string;
  inputs: string[];
  coreSteps: { label: string; detail: string }[];
  outputs: string[];
  businessOutcomes: string[];
  hostingNote: string;
  technicalSummary: string;
}

export interface WorkflowPhase {
  step: string;
  id: string;
  title: string;
  duration: string;
  summary: string;
  clientCadence: string;
  safetyCheck: string;
  deliverables: string[];
  milestoneLabel: string;
}

export type StackCategoryId = 'all' | 'ai' | 'frontend' | 'backend' | 'databases' | 'infra';

export interface StackEntry {
  id: string;
  category: Exclude<StackCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  role: string;
  useCase: string;
}

export type CaseStudyCategory = 'all' | 'private-ai' | 'agents' | 'fullstack';

export interface CaseStudy {
  id: string;
  index: string;
  category: Exclude<CaseStudyCategory, 'all'>;
  categoryLabel: string;
  clientLabel: string;
  industry: string;
  title: string;
  summary: string;
  visualPattern: 'vault' | 'grid' | 'ledger';
  timeline: string;
  problem: string;
  solution: string;
  securityNote: string;
  outcomes: { label: string; value: string }[];
  beforeAfter: string;
  stack: string[];
}

export interface DeliveryRegion {
  id: string;
  name: string;
  cities: string;
  overlapWindow: string;
  standupTime: string;
  responseSla: string;
  complianceAlignment: string;
  deliverySummary: string;
}

export interface EstimatorTrack {
  id: 'strategy' | 'private-ai' | 'agents' | 'fullstack' | 'hybrid';
  label: string;
  description: string;
  baseWeeks: number;
  weeklyRateUsd: number;
  includedRoles: string;
}

// Clean architectural server rack photo (no people, no monitor desks)
export const HERO_RACK_IMAGE = '/src/assets/images/case_private_llm_1796720895243.jpg';

export const HOME_HIGHLIGHTS = [
  {
    label: 'Ownership',
    value: '100% Yours',
    detail: 'You own the system, rules, and data.',
  },
  {
    label: 'Privacy',
    value: 'Private Hosting',
    detail: 'Runs inside your cloud or office servers.',
  },
  {
    label: 'Operations',
    value: 'Always Improving',
    detail: 'Monitored, reviewed, and tuned over time.',
  },
  {
    label: 'Results',
    value: 'Lower Costs',
    detail: 'Built around clear time and cost savings.',
  },
];

export const PHILOSOPHY_STATEMENT = {
  oneLiner:
    'We are building the future where every organisation runs a private AI workforce—handling repetitive scale so teams focus on work that matters.',
  shortSummary:
    'Most AI projects add another tool your team has to manage. We build dedicated digital workers trained on your own knowledge and rules, working privately under your control.',
  threePillars: [
    'Your organisation owns its intelligence.',
    'Your data remains under your control.',
    'Your AI workforce works exclusively for you.',
  ],
  extendedNote:
    'We design, deploy, and manage secure AI workforces inside enterprise-controlled environments—turning slow, repetitive operations into reliable, continuously improving processes without sacrificing control over company data.',
};

export const HOME_PAGE_PREVIEWS: {
  route: Exclude<PageRoute, 'home'>;
  index: string;
  title: string;
  summary: string;
  cta: string;
}[] = [
  {
    route: 'services',
    index: '01',
    title: 'Services',
    summary:
      'Two focused offerings: AI Strategy to find what is worth building, and AI Engineering to launch and manage it.',
    cta: 'Explore Services',
  },
  {
    route: 'platform',
    index: '02',
    title: 'Platform',
    summary:
      'A visual look at the private building blocks—knowledge search, task workers, memory, and compact models—behind every rollout.',
    cta: 'Explore Platform',
  },
  {
    route: 'workflow',
    index: '03',
    title: 'Workflow',
    summary:
      'Five calm, predictable steps from first audit to live deployment, with clear daily overlap for international teams.',
    cta: 'See How We Work',
  },
  {
    route: 'portfolio',
    index: '04',
    title: 'Portfolio',
    summary:
      'Structured around clear before-and-after results so decision makers see real operational impact, not hype.',
    cta: 'View Portfolio',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'What You Get',
    conventional: 'Sells AI software',
    tenthObjects: 'Deploys AI workforce',
  },
  {
    dimension: 'Intelligence',
    conventional: 'Generic AI models',
    tenthObjects: 'Organisation-specific intelligence',
  },
  {
    dimension: 'Environment',
    conventional: 'Shared cloud accounts',
    tenthObjects: 'Dedicated private deployment',
  },
  {
    dimension: 'Role',
    conventional: 'General-purpose assistants',
    tenthObjects: 'Business-trained AI employees',
  },
  {
    dimension: 'Goal',
    conventional: 'Automation features',
    tenthObjects: 'Measurable business outcomes',
  },
  {
    dimension: 'After Launch',
    conventional: 'One-time setup',
    tenthObjects: 'Continuous improvement and care',
  },
];

export const COMMERCIAL_DIFFERENTIATORS: Differentiator[] = [
  {
    index: '01',
    title: 'Private deployment',
    description:
      'Hosted on your own servers or private cloud so sensitive company records never leave your environment.',
  },
  {
    index: '02',
    title: 'Organisation-specific intelligence',
    description:
      'Trained on your internal policies, documents, and everyday decisions instead of generic internet answers.',
  },
  {
    index: '03',
    title: 'Intelligent execution',
    description:
      'Voice, analytical, and operational workers that complete defined tasks across your existing tools.',
  },
  {
    index: '04',
    title: 'Continuous improvement',
    description:
      'Regular feedback, quality checks, and careful updates so accuracy improves as your business grows.',
  },
  {
    index: '05',
    title: 'Enterprise governance',
    description:
      'Clear user permissions, activity history, monitoring, and human sign-off built into every step.',
  },
  {
    index: '06',
    title: 'Outcome-based delivery',
    description:
      'Measured by real productivity gains, faster turnaround times, and steady cost reduction.',
  },
];

export const CORE_SERVICE_PILLARS: ServicePillar[] = [
  {
    index: '01',
    id: 'strategy',
    label: 'AI Strategy',
    title: 'Clear Plans Grounded in How Your Business Actually Runs',
    subtitle: 'Fix workflow bottlenecks first, then invest only where the payoff is obvious.',
    summary:
      'Too many companies buy AI tools before deciding what problem to solve. We study your daily operations, check data readiness, and hand you a practical roadmap your leadership team can trust.',
    principle:
      'Start small with high-value workflows, keep people in control, and expand only after results are proven.',
    keyFocus: [
      {
        title: 'Process & Time-Loss Audit',
        detail:
          'We pinpoint where skilled staff lose hours to repetitive sorting, manual reporting, and searching for answers across scattered folders.',
      },
      {
        title: 'Data & Privacy Readiness',
        detail:
          'A plain-English review of where your data lives, who should see what, and the safest hosting setup for your industry.',
      },
      {
        title: 'Prioritised Return-on-Effort Roadmap',
        detail:
          'A ranked plan showing which projects save time fastest, what each costs, and how to avoid getting locked into a single vendor.',
      },
      {
        title: 'Team Confidence & Rollout Support',
        detail:
          'Practical sessions so managers and staff know when to rely on AI workers and when to step in.',
      },
    ],
    engagementModels: [
      {
        name: 'AI Opportunity Review',
        duration: '2 Weeks',
        outcome: 'Ranked shortlist of high-impact workflows with expected savings and costs.',
      },
      {
        name: 'Strategy & Governance Plan',
        duration: '4 Weeks',
        outcome: '12-month rollout plan, privacy setup, and team adoption guide.',
      },
    ],
    estimatorPreset: 'strategy',
  },
  {
    index: '02',
    id: 'engineering',
    label: 'AI Engineering',
    title: 'Dedicated Engineers Who Build, Launch, and Care for the System',
    subtitle: 'Working side by side with your team from prototype to dependable daily use.',
    summary:
      'Our engineers do not hand over a slide deck or a fragile demo. We build private AI workers, connect them to your everyday tools, test them thoroughly, and keep improving them after launch.',
    principle:
      'Traditional software does most work before launch. A useful AI workforce earns trust after launch through steady review and tuning.',
    keyFocus: [
      {
        title: 'Embedded Delivery Team',
        detail:
          'Experienced engineers work directly alongside your staff inside your existing systems and approval rules.',
      },
      {
        title: 'Quality & Safety Built In',
        detail:
          'Every workflow includes clear accuracy checks, private activity logs, and simple human review steps for sensitive cases.',
      },
      {
        title: 'Connected Knowledge & Operations',
        detail:
          'Systems link cleanly to your documents, email, CRM, accounting, and internal databases—all hosted privately.',
      },
      {
        title: 'Full-Stack Web & Software Support',
        detail:
          'Clean internal dashboards, dependable backends, and well-structured databases so everything is easy for non-technical teams to use.',
      },
    ],
    engagementModels: [
      {
        name: 'Private Build Sprint',
        duration: '6–10 Weeks',
        outcome: 'Working private AI workforce, simple staff dashboard, and full handover.',
      },
      {
        name: 'Managed Care & Expansion',
        duration: 'Ongoing',
        outcome: 'Monitoring, accuracy improvements, and new workflows added over time.',
      },
    ],
    estimatorPreset: 'hybrid',
  },
];

// 100% original TENTHOBJECTS platform module names (no copied names from reference sites)
export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'vaultcore',
    index: '01',
    name: 'VaultCore',
    category: 'Private Company Knowledge',
    oneLiner: 'One secure place for your teams to ask questions across all company documents and get sourced answers.',
    description:
      'Most organisations have answers buried across shared drives, PDFs, email threads, and internal tools. VaultCore connects those sources inside your own private environment so employees find exact, trustworthy answers in seconds—always citing the original file and respecting who is allowed to view it.',
    inputs: ['Internal Documents & PDFs', 'Company Policies & SOPs', 'Emails & Support Logs', 'Business Databases'],
    coreSteps: [
      {
        label: 'Access Check',
        detail: 'Verifies what each employee is permitted to see before searching.',
      },
      {
        label: 'Private Indexing',
        detail: 'Organises text, tables, and policies inside your dedicated storage.',
      },
      {
        label: 'Verified Answer',
        detail: 'Drafts a clear response with clickable references to exact source pages.',
      },
    ],
    outputs: ['Cited Answers in Plain English', 'Instant Policy Summaries', 'Side-by-Side Source Links'],
    businessOutcomes: [
      'Cuts internal document search time by more than half',
      'Keeps confidential contracts and records inside your perimeter',
      'Eliminates guesswork with visible source links on every reply',
    ],
    hostingNote: 'Runs inside your private cloud or on-office servers.',
    technicalSummary: 'Hybrid keyword + semantic retrieval with document-level role permissions and citation verification.',
  },
  {
    id: 'workgrid',
    index: '02',
    name: 'WorkGrid',
    category: 'AI Operations Workforce',
    oneLiner: 'Digital team members that handle repetitive voice, document, and back-office tasks end to end.',
    description:
      'Rather than waiting for someone to type a prompt, WorkGrid runs defined business roles in the background. It reads incoming requests, checks your internal rules, prepares actions in your business systems, and pauses for human approval whenever a decision exceeds set limits.',
    inputs: ['Customer Emails & Voice Calls', 'Invoices & Purchase Orders', 'Support Tickets & Forms', 'CRM / ERP Triggers'],
    coreSteps: [
      {
        label: 'Task Intake',
        detail: 'Sorts incoming requests and extracts the key details automatically.',
      },
      {
        label: 'Rule Check',
        detail: 'Applies your pricing, compliance, and approval thresholds consistently.',
      },
      {
        label: 'Action & Sign-Off',
        detail: 'Updates records or routes unusual cases to a manager for quick approval.',
      },
    ],
    outputs: ['Updated ERP / CRM Records', 'Drafted Replies & Quotes', 'Exception Alerts for Managers'],
    businessOutcomes: [
      'Handles high volume around the clock with consistent quality',
      'Frees operations teams from copy-paste triage work',
      'Leaves a clear history of every action taken and approved',
    ],
    hostingNote: 'Connects securely to existing tools inside your private network.',
    technicalSummary: 'Stateful workflow orchestration with strict input/output validation, retry logic, and human-in-the-loop checkpoints.',
  },
  {
    id: 'recall-layer',
    index: '03',
    name: 'RecallLayer',
    category: 'Organisational Memory',
    oneLiner: 'Gives every AI worker lasting memory of past decisions, client preferences, and team context.',
    description:
      'Standard AI tools forget everything the moment a chat closes. RecallLayer securely remembers approved decisions, customer history, and project lessons—so your digital workforce gets sharper and more helpful every month.',
    inputs: ['Approved Decisions', 'Client Interaction Notes', 'Project Lessons Learned', 'Feedback Corrections'],
    coreSteps: [
      {
        label: 'Capture',
        detail: 'Identifies useful facts and preferences from daily work.',
      },
      {
        label: 'Filter & Store',
        detail: 'Removes sensitive noise and stores approved notes per department.',
      },
      {
        label: 'Recall in Context',
        detail: 'Brings back the right past context whenever a related task arrives.',
      },
    ],
    outputs: ['Consistent Customer Handling', 'Faster New-Hire Onboarding', 'Fewer Repeated Questions'],
    businessOutcomes: [
      'Preserves institutional knowledge even when staff change roles',
      'Stops teams from repeating the same mistake twice',
      'Gives managers control over what is remembered or deleted',
    ],
    hostingNote: 'Strictly isolated per department and client workspace.',
    technicalSummary: 'Structured memory store supporting temporal decay, tenant isolation, and auditable edit/delete controls.',
  },
  {
    id: 'compact-lm',
    index: '04',
    name: 'CompactLM',
    category: 'Offline & Private Small Models',
    oneLiner: 'Right-sized language models designed to run privately on modest hardware or completely offline.',
    description:
      'Not every task needs a massive, expensive cloud model. CompactLM focuses on smaller, faster models tailored to specific company jobs—running smoothly on local office servers, factory floors, or field devices with no internet required.',
    inputs: ['Focused Task Instructions', 'Domain Glossaries', 'Local Device Requests', 'Offline Field Records'],
    coreSteps: [
      {
        label: 'Right-Sizing',
        detail: 'Selects the smallest model capable of meeting your accuracy goal.',
      },
      {
        label: 'Local Compression',
        detail: 'Optimises speed and memory so it runs on standard private hardware.',
      },
      {
        label: 'Offline Execution',
        detail: 'Processes requests locally with predictable, flat running costs.',
      },
    ],
    outputs: ['Fast Local Responses', 'Predictable Fixed Costs', 'Zero External Dependency'],
    businessOutcomes: [
      'Dramatically lowers monthly computing bills compared to rented APIs',
      'Works reliably in remote, restricted, or air-gapped sites',
      'Keeps total operational independence from external AI providers',
    ],
    hostingNote: 'Runs on customer servers, laptops, or offline field hardware.',
    technicalSummary: 'Quantised open-weight small language models served locally with low latency and zero outbound calls.',
  },
  {
    id: 'domain-spec',
    index: '05',
    name: 'DomainSpec',
    category: 'Industry-Tuned Models',
    oneLiner: 'Specialised models adapted to the exact language, formats, and compliance rules of your industry.',
    description:
      'Generic tools struggle with specialist jargon, local regulations, and regional languages. DomainSpec adapts private models to speak your industry’s language—whether healthcare notes, legal clauses, engineering manuals, or financial underwriting.',
    inputs: ['Industry Terminology', 'Historical Templates', 'Regulatory Checklists', 'Multilingual Samples'],
    coreSteps: [
      {
        label: 'Data Curation',
        detail: 'Cleans and anonymises examples approved by your subject experts.',
      },
      {
        label: 'Targeted Tuning',
        detail: 'Teaches the model your structure, tone, and industry rules.',
      },
      {
        label: 'Expert Sign-Off',
        detail: 'Scores outputs against real cases before live release.',
      },
    ],
    outputs: ['Industry-Accurate Drafting', 'Multilingual Support', 'Consistent Compliance Format'],
    businessOutcomes: [
      'Produces ready-to-use drafts that experts need minimal time to review',
      'Supports regional languages and mixed-language teams naturally',
      'Stays accurate as regulations or product lines update',
    ],
    hostingNote: 'Delivered with full private ownership inside your environment.',
    technicalSummary: 'Parameter-efficient fine-tuning and alignment evaluated against domain-specific benchmark suites.',
  },
];

export const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    step: '01',
    id: 'audit',
    title: 'Listen & Find the Real Opportunity',
    duration: 'Weeks 1–2',
    summary:
      'We speak with your team, observe where time is lost, and agree on the exact business goals and privacy boundaries before building anything.',
    clientCadence: 'Two short working sessions per week plus a plain-English summary note.',
    safetyCheck: 'No live customer data is shared outside your systems during initial planning.',
    deliverables: [
      'Shortlist of highest-value workflows to improve first',
      'Clear privacy and hosting recommendation',
      'Simple timeline and budget estimate',
    ],
    milestoneLabel: 'Milestone: Approved Action Plan',
  },
  {
    step: '02',
    id: 'architecture',
    title: 'Set Up Your Private Environment',
    duration: 'Weeks 3–4',
    summary:
      'We prepare your dedicated cloud or office server space, connect the right company files with strict permissions, and define how success will be measured.',
    clientCadence: 'Weekly live progress check and shared staging preview.',
    safetyCheck: 'User permissions mirror your existing company roles from day one.',
    deliverables: [
      'Private hosting workspace owned by your company',
      'Connected document and data sources',
      'Checklist of real-world test cases for accuracy',
    ],
    milestoneLabel: 'Milestone: Ready Private Foundation',
  },
  {
    step: '03',
    id: 'execution',
    title: 'Build Your AI Workers & Simple Tools',
    duration: 'Weeks 5–8',
    summary:
      'Our engineers build the digital workers and clean staff screens that make reviewing, approving, and tracking work effortless.',
    clientCadence: 'Weekly live demo so your team tests progress early and gives feedback.',
    safetyCheck: 'Every action is logged clearly with human approval for sensitive steps.',
    deliverables: [
      'Working digital employees connected to daily tools',
      'Easy-to-use dashboard for your staff and managers',
      'Automated checks against common errors',
    ],
    milestoneLabel: 'Milestone: Working System in Preview',
  },
  {
    step: '04',
    id: 'verification',
    title: 'Test Safely With Your Team',
    duration: 'Week 9',
    summary:
      'Real users test the system alongside existing processes so we catch edge cases, measure speed and accuracy, and confirm data stays private.',
    clientCadence: 'Joint sign-off review with operations and IT leads.',
    safetyCheck: 'Verified privacy boundary test and full accuracy scorecard.',
    deliverables: [
      'Clear accuracy, speed, and savings test report',
      'Security checklist completed for your team',
      'Training walkthroughs for everyday users',
    ],
    milestoneLabel: 'Milestone: Team Sign-Off',
  },
  {
    step: '05',
    id: 'handover',
    title: 'Launch & Continuous Improvement',
    duration: 'Week 10+',
    summary:
      'You go live with full ownership of the code, models, and data. We stay on hand to monitor results, tune accuracy, and add new workflows when you are ready.',
    clientCadence: 'Monthly outcome review tracking hours saved and cost reduction.',
    safetyCheck: 'Full credentials, audit logs, and ownership remain strictly yours.',
    deliverables: [
      'Complete ownership of everything built',
      'Clear operating guides for your internal team',
      'Ongoing monitoring and steady improvement',
    ],
    milestoneLabel: 'Milestone: Live AI Workforce',
  },
];

export const SOFTWARE_STACK_ENTRIES: StackEntry[] = [
  {
    id: 'ai-serving',
    category: 'ai',
    categoryLabel: 'AI & Agents',
    name: 'Private Model Hosting & Orchestration',
    role: 'Self-Hosted Intelligence',
    useCase: 'Fast private model serving and structured task workflows with human checkpoints.',
  },
  {
    id: 'ai-tuning',
    category: 'ai',
    categoryLabel: 'AI & Agents',
    name: 'Domain Fine-Tuning & Evaluation',
    role: 'Quality & Alignment',
    useCase: 'Adapting models to company terminology and verifying accuracy on real cases.',
  },
  {
    id: 'react-nextjs',
    category: 'frontend',
    categoryLabel: 'Frontend',
    name: 'React · Next.js · TypeScript',
    role: 'Clean Staff Interfaces',
    useCase: 'Simple approval queues, dashboards, and internal portals anyone can use.',
  },
  {
    id: 'tailwind-motion',
    category: 'frontend',
    categoryLabel: 'Frontend',
    name: 'Tailwind CSS · Interactive Visuals',
    role: 'Clear Data Displays',
    useCase: 'Readable workflow views, document references, and live operational charts.',
  },
  {
    id: 'python-fastapi',
    category: 'backend',
    categoryLabel: 'Backend',
    name: 'Python · FastAPI · Background Jobs',
    role: 'Workflow & Integration Layer',
    useCase: 'Reliable connections to email, documents, ERPs, and scheduled tasks.',
  },
  {
    id: 'node-go',
    category: 'backend',
    categoryLabel: 'Backend',
    name: 'Node.js · Go · REST / GraphQL',
    role: 'Core Application Services',
    useCase: 'Dependable, high-speed APIs supporting large teams and multi-region traffic.',
  },
  {
    id: 'postgres',
    category: 'databases',
    categoryLabel: 'Databases',
    name: 'PostgreSQL · Vector Search',
    role: 'Structured & Document Storage',
    useCase: 'Safe transactional storage paired with fast private search across company files.',
  },
  {
    id: 'redis-analytics',
    category: 'databases',
    categoryLabel: 'Databases',
    name: 'Redis · ClickHouse · MongoDB',
    role: 'Speed & Reporting',
    useCase: 'Quick response times and clean reporting across large operational histories.',
  },
  {
    id: 'infra',
    category: 'infra',
    categoryLabel: 'Cloud & Security',
    name: 'Docker · Kubernetes · Private Cloud',
    role: 'Dedicated Deployment',
    useCase: 'Repeatable setup inside AWS, Azure, Google Cloud, or your own server room.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'edgeverve-enterprise-rag',
    index: '01',
    category: 'private-ai',
    categoryLabel: 'Private AI · Enterprise RAG GPT',
    clientLabel: 'Edgeverve Systems Private Limited',
    industry: 'Enterprise Banking',
    title: 'Enterprise RAG GPT (Retrieval-Augmented Generation)',
    summary:
      'Engineered an enterprise Retrieval-Augmented Generation (RAG) chatbot over Finacle’s proprietary knowledge base and past incident logs to automate troubleshooting for banking support teams.',
    visualPattern: 'vault',
    timeline: '12 weeks',
    problem:
      'Banking support engineers spent significant time searching across Finacle’s internal documentation and historical incident logs to diagnose recurring production issues.',
    solution:
      'Built a private enterprise RAG assistant grounded in proprietary Finacle knowledge articles and past incident resolutions, returning sourced troubleshooting steps directly to support teams.',
    securityNote:
      'Deployed inside a controlled enterprise environment so proprietary banking documentation and incident history stay strictly private.',
    outcomes: [
      { label: 'Knowledge Base', value: 'Finacle' },
      { label: 'Grounded Answers', value: 'Cited' },
      { label: 'Data Privacy', value: 'Private' },
      { label: 'Delivery Time', value: '12 wks' },
    ],
    beforeAfter: 'Manual incident log searches → Automated troubleshooting grounded in Finacle history',
    stack: ['Enterprise RAG GPT', 'Knowledge Base Indexing', 'Incident Log Search', 'Private Hosting'],
  },
  {
    id: 'idrott-autocare-platform',
    index: '02',
    category: 'agents',
    categoryLabel: 'AI Engineering · Automated Field Operations & Billing Platform',
    clientLabel: 'iDROTT Autocare Systems',
    industry: 'Automotive Services',
    title: 'Automated Field Operations & Billing Platform',
    summary:
      'Engineered a centralized operations app to manage on-demand bookings, recurring monthly wash subscriptions, and location-based cleaner assignments. Streamlined month-end accounting by automating cost calculations from proof-of-work photo uploads, enabling one-click bulk invoice generation after owner approval.',
    visualPattern: 'grid',
    timeline: '6 weeks',
    problem:
      'Managing daily bookings, recurring wash plans, cleaner routing, and month-end billing across spreadsheets created scheduling delays and manual accounting overhead.',
    solution:
      'Delivered a single operations platform handling bookings, monthly subscriptions, and location-based cleaner assignments, paired with automated cost calculation from proof-of-work photo uploads and one-click bulk invoicing after owner sign-off.',
    securityNote:
      'Role-based access separates cleaner field uploads, dispatcher assignments, and owner billing approvals with full audit visibility.',
    outcomes: [
      { label: 'Bookings & Plans', value: 'Unified' },
      { label: 'Cleaner Dispatch', value: 'Location' },
      { label: 'Proof-of-Work', value: 'Verified' },
      { label: 'Bulk Invoicing', value: '1-Click' },
    ],
    beforeAfter: 'Manual schedules & spreadsheets → Automated field dispatch & one-click month-end billing',
    stack: ['Operations App', 'Subscriptions Engine', 'Photo Proof Billing', 'Bulk Invoicing'],
  },
  {
    id: 'surecomp-codebase-portal',
    index: '03',
    category: 'fullstack',
    categoryLabel: 'Full-Stack + AI Data · Enterprise',
    clientLabel: 'Surecomp Inc.',
    industry: 'Enterprise',
    title: 'Legacy Codebase Intelligence & Modernization Portal',
    summary:
      'Indexed complex legacy repositories into a private full-stack workspace where engineering teams trace dependencies, extract business rules, and query code in plain English.',
    visualPattern: 'ledger',
    timeline: '12 weeks',
    problem:
      'Understanding deeply nested legacy repositories required weeks of manual code reading, slowing modernization decisions and increasing risk during changes.',
    solution:
      'Built a private full-stack portal combining repository indexing, AST dependency mapping, and plain-English code search so engineers trace dependencies and extract business rules directly from source.',
    securityNote:
      'Hosted inside an air-gapped private cloud environment with role-based access controlling who views each repository.',
    outcomes: [
      { label: 'Discovery Speed', value: '3x' },
      { label: 'Source Traceable', value: '100%' },
      { label: 'Repo Access', value: 'By Role' },
      { label: 'Air-Gapped Hosting', value: 'Private' },
    ],
    beforeAfter: 'Months of manual code archaeology → Instant logic mapping & impact analysis',
    stack: ['Full-Stack Portal', 'AST & RAG Engine', 'Dependency Graph', 'Private Cloud'],
  },
];

export const OVERSEAS_DELIVERY_REGIONS: DeliveryRegion[] = [
  {
    id: 'na',
    name: 'North America',
    cities: 'San Francisco · New York · Chicago · Toronto',
    overlapWindow: '08:00 – 13:30 EST / 05:00 – 10:30 PST',
    standupTime: '09:30 EST Daily Live Sync',
    responseSla: 'Fast response during US business hours',
    complianceAlignment: 'Private cloud & enterprise privacy standards',
    deliverySummary:
      'Daily morning overlap lets your leads review demos and approve next steps before lunch—while our team continues building through your evening.',
  },
  {
    id: 'eu-uk',
    name: 'UK & Europe',
    cities: 'London · Zurich · Berlin · Amsterdam',
    overlapWindow: '08:30 – 15:30 GMT / 09:30 – 16:30 CET',
    standupTime: '10:00 CET Daily Live Sync',
    responseSla: 'Near-full-day shared working hours',
    complianceAlignment: 'GDPR & regional data residency aligned',
    deliverySummary:
      'Generous daily overlap with European product and security leads. Systems deploy inside your chosen regional data centre.',
  },
  {
    id: 'apac-me',
    name: 'APAC & Middle East',
    cities: 'Dubai · Riyadh · Singapore · Sydney',
    overlapWindow: 'Full Business Day Overlap',
    standupTime: '10:30 GST / 14:30 SGT Live Sync',
    responseSla: 'Same-day live collaboration',
    complianceAlignment: 'On-premise & private regional hosting ready',
    deliverySummary:
      'Real-time collaboration across the full business day for enterprise and government programs requiring strict local control.',
  },
];

export const ESTIMATOR_TRACKS: EstimatorTrack[] = [
  {
    id: 'strategy',
    label: 'AI Strategy & Review',
    description: 'Find the best opportunities, privacy setup, and ROI roadmap',
    baseWeeks: 4,
    weeklyRateUsd: 3600,
    includedRoles: 'Lead Strategist · Solutions Architect',
  },
  {
    id: 'private-ai',
    label: 'Private Knowledge System',
    description: 'Deploy VaultCore over company files with full privacy',
    baseWeeks: 8,
    weeklyRateUsd: 4800,
    includedRoles: 'Principal Architect · 2 AI Engineers · Cloud Engineer',
  },
  {
    id: 'agents',
    label: 'AI Operations Workforce',
    description: 'Automate repetitive tasks using WorkGrid digital workers',
    baseWeeks: 7,
    weeklyRateUsd: 4400,
    includedRoles: 'AI Lead · 2 Workflow Engineers · Quality Specialist',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Software Team',
    description: 'Build clean web dashboards, APIs, and business databases',
    baseWeeks: 10,
    weeklyRateUsd: 3900,
    includedRoles: 'Tech Lead · 2 Full-Stack Engineers · Database Engineer',
  },
  {
    id: 'hybrid',
    label: 'Strategy + Full AI Workforce',
    description: 'Complete roadmap, private system, staff tools, and ongoing care',
    baseWeeks: 12,
    weeklyRateUsd: 6200,
    includedRoles: 'Principal Architect · 2 AI Engineers · 2 Full-Stack Engineers',
  },
];

export const DEPLOYMENT_BOUNDARIES = [
  { id: 'vpc', label: 'Private Cloud', multiplier: 1.0, note: 'Dedicated cloud account you own' },
  { id: 'airgap', label: 'On-Office / Offline', multiplier: 1.25, note: 'Installed on your local servers' },
  { id: 'hybrid', label: 'Hybrid Setup', multiplier: 1.15, note: 'Mix of local & private cloud' },
] as const;

export const POD_TIERS = [
  { id: 'focused', label: 'Focused Pilot Team', multiplier: 0.85, timelineDelta: -1 },
  { id: 'standard', label: 'Standard Delivery Team', multiplier: 1.0, timelineDelta: 0 },
  { id: 'accelerated', label: 'Expanded Enterprise Team', multiplier: 1.35, timelineDelta: -2 },
] as const;
