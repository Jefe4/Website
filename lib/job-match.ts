// Recruiter job match (Dec 30, 2026). Original code written for this site.
// No AI model and no network: the pasted job description is compared, word by word, with a fixed list of
// requirements and the evidence already on this site. The text stays in the page; nothing is sent, saved or put in a URL.
import anglesData from '@/data/match-angles.json';
import portfolio from '@/data/portfolio-data.json';

export type Level = 'shown' | 'partial' | 'check' | 'info';
export type Proof = { kind: string; text: string; href: string };
export type Concept = {
  id: string; label: string; level: Level; skill: string; kw: string[]; proofs: Proof[]; projects: string[];
  note?: string; only?: RegExp; not?: RegExp; also?: RegExp;
};
export type Bucket = 'required' | 'preferred' | 'other';
export type Verdict = 'direct' | 'related' | 'notshown' | 'info' | 'check';
export type ClearanceKind = 'active' | 'obtain' | 'itar';

export type RequirementRow = {
  text: string; bucket: Bucket; verdict: Verdict; concept?: string; label?: string; proofs: Proof[]; note?: string; clearance?: ClearanceKind;
};
export type ProjectCard = { name: string; status: string; field: string; plain: string; cover: string | null; href: string; angle?: string; angleLabel?: string; why: string[] };
export type RelatedCard = { label: string; text: string; href: string };
export type FieldScore = { id: string; label: string; hits: number; terms: string[] };

export type MatchResult = {
  empty: boolean;
  field: FieldScore | null;
  fields: FieldScore[];
  clinical: boolean;
  frontier: boolean;
  rows: RequirementRow[];
  counts: { direct: number; related: number; notshown: number; info: number; check: number };
  bullets: { text: string; job: string }[];
  skills: string[];
  projects: ProjectCard[];
  related: RelatedCard[];
  relatedNote?: string;
  title: string;
  company: string;
  relocation: boolean;
  outOfArea: boolean;
};

const RESUME = '/Jeffrey-Gomez-resume.pdf';
const R = (text: string): Proof => ({ kind: 'Résumé', text, href: RESUME });
const P = (name: string, text: string, href: string): Proof => ({ kind: 'Project', text: name + ': ' + text, href });
const Q = (text: string, href: string): Proof => ({ kind: 'Q&A', text, href });
const G = (text: string, href: string): Proof => ({ kind: 'Page', text, href });

// Résumé lines, word for word from data/resume/resume.html.
const RB = {
  component: R('Perform component-level replacement of server parts, following site repair procedures.'),
  tickets: R('Troubleshoot equipment issues from tickets by following site procedures.'),
  deploy: R('Install and test equipment during deployments.'),
  media: R('Handle drives and other media under site data security rules.'),
  decom: R('Decommission and disassemble end-of-life equipment, and perform preventative maintenance.'),
  racks: R('Provide support for ongoing operations by assembling, disassembling, populating, and depopulating equipment racks.'),
  team50: R('Work collaboratively within a large, coordinated team or other domains to transfer tools, parts, and heavy materials (up to 50 lbs), executing frequent oral and written instructions.'),
  cabling: R('Install and run ethernet and fiber optic cabling while maintaining stringent cleanliness and organizational standards in the working environment.'),
  shifts: R('Work non-standard shifts as operations require.'),
  gymdb: R('Maintain and update member databases using Excel and gym management software.'),
  gymhelp: R('Assist members with account setup, payment processing, and troubleshooting.'),
  westat: R('Formatted data, verified accuracy, and troubleshot technical problems across text, numbers, and image formats.'),
  watchdog: R('Dog Watchdog: wrote ESP32 dispenser firmware in C++ with a safety state machine, and designed a circuit-board layout for the dispenser.'),
  roku: R('Roku cleanup kit and Supply: a Python tool that checks over the network whether a TV is reachable and checks DNS blocklists, and a read-only Python tool that tracks disk space, snapshots and backups and alerts before space runs out.'),
  pcb: R('AI Hardware & Spatial Mapping Systems: designing custom printed circuit board (PCB) layouts for automated devices.'),
  course: R('Coursework: C++ multi-client TCP chat, and a MySQL database schema.'),
  surveyor: R('Built a security testing tool in plain Python with no outside libraries to check software I own. It finds and reports problems and never exploits anything.'),
  downloads: R('Checks downloads before anything gets installed: approved sources only, checksum and signature checks, and archives inspected without running them. 239 automated tests.'),
  edu: R('Frostburg State University, Computer Science, Graduation Date: Jun 2027'),
};

export const QA = {
  auth: 'Yes. I am a US citizen and authorized to work in the US, so I do not need sponsorship. I do not have a security clearance at any level.',
  clearance: 'No. I do not have a security clearance at any level.',
  start: 'I can start within a few weeks, or sooner.',
  location: 'I am based in Arlington, Virginia. I am open to relocation depending on the job and the state, and willing to travel within the DMV area and somewhat beyond. I am open to onsite, hybrid and remote work.',
  relocationNote: "Note: I have a dog and my Arlington lease runs through late summer 2027, but I'm willing to move sooner for the right role.",
  physical: 'Yes. I am OK with any shift times. I can carry 50+ lbs and stand for long periods.',
};

export const ADAPTABILITY = {
  kicker: 'Top strength · every field',
  title: 'Adaptability and quick learning',
  line: 'I pick up new fields and keep improving what I build.',
  points: [
    { text: '42 projects across 6 fields', sub: 'Embedded engineering, AI and machine learning, security, apps and tools, games, sports and media, and foundations.' },
    { text: '25 of them are working builds or live', sub: 'From the status labels on the projects page.' },
    { text: 'Projects that keep moving through versions', sub: 'Board Lab went from version 1.0.0 (November 2026) to 1.4.0 (December 2026). The installed Novum Mac app is version 1.0.0-dev. Quantum lab has 82 guided labs.' },
  ],
};

// Generic words only count when the line is about the right thing.
const HW_CONTEXT = /\b(hardware|servers?|equipment|devices?|components?|computers?|electronics|boards?|circuit\w*|machines?|printers?|laptops?|desktops?|systems?|infrastructure|racks?|cables?|cabling|it|technical|troubleshoot\w*|diagnos\w*|maintenance|replace\w*|fix|fixes|fixing)\b/;
const SW_TEST_CONTEXT = /\b(unit|automated|automation|integration|software|code|test cases?|test plans?|qa|quality assurance|regression|end-to-end|e2e|vitest|jest|playwright|pytest|write|writing|develop\w*)\b|\btests\b/;

export const CONCEPTS: Concept[] = [
  { id: 'component', label: 'Component-level repair of server hardware', level: 'shown', skill: 'Server component replacement',
    kw: ['component-level', 'component level', 'server hardware', 'server component', 'server components', 'hardware repair', 'repair', 'repairs', 'repairing', 'replace server parts', 'replacement of hardware'],
    only: HW_CONTEXT, proofs: [RB.component], projects: [] },
  { id: 'troubleshoot', label: 'Diagnosing and troubleshooting equipment', level: 'shown', skill: 'Ticket-driven troubleshooting',
    kw: ['troubleshoot', 'troubleshooting', 'diagnose', 'diagnosing', 'diagnostics', 'debug hardware', 'tickets', 'ticket', 'ticketing'],
    proofs: [RB.tickets, RB.westat], projects: [] },
  { id: 'deploy', label: 'Installing and testing equipment during deployments', level: 'shown', skill: 'Equipment deployment and testing',
    kw: ['deployments', 'deployment of equipment', 'install and test', 'install, configure, test', 'installing equipment', 'equipment deployment', 'deploy and operate', 'deploying', 'deploy computer hardware'],
    proofs: [RB.deploy], projects: [] },
  { id: 'decom', label: 'Decommissioning equipment', level: 'shown', skill: 'Decommissioning',
    kw: ['decommission', 'decommissioning', 'end-of-life', 'asset recovery'], proofs: [RB.decom], projects: [] },
  { id: 'maint', label: 'Maintenance and monitoring of equipment', level: 'shown', skill: 'Preventative maintenance; Monitoring and tracking',
    kw: ['preventative maintenance', 'preventive maintenance', 'maintenance', 'monitoring', 'monitor', 'monitors'],
    not: /self-monitor/,
    proofs: [RB.decom, P('Supply', 'disk, snapshot and backup tracking; warns before space runs out', '/projects/')], projects: ['Supply', 'Radar'] },
  { id: 'racks', label: 'Rack assembly and rack work', level: 'shown', skill: 'Rack builds',
    kw: ['rack', 'racks', 'rack and stack', 'rack-and-stack', 'rack-mounting'], proofs: [RB.racks], projects: [] },
  { id: 'cabling', label: 'Ethernet and fiber optic cabling', level: 'shown', skill: 'Ethernet and fiber optic cabling',
    kw: ['fiber', 'fibre', 'fiber optic', 'ethernet', 'cabling', 'cables', 'structured cabling'], proofs: [RB.cabling], projects: [] },
  { id: 'network', label: 'Networking and network protocols', level: 'shown', skill: 'TCP and network protocols; DNS; Network reachability checks',
    kw: ['networking', 'network protocols', 'networking protocols', 'tcp', 'tcp/ip', 'dns', 'network', 'networks', 'switches', 'routers', 'vlan', 'ip networks'],
    proofs: [RB.course, RB.roku, RB.cabling], projects: ['Llave', 'Puerta', 'Roku cleanup kit', 'Coursework'] },
  { id: 'datacenter', label: 'Data center environment', level: 'shown', skill: 'Data center operations',
    kw: ['data center', 'datacenter', 'data centre'], proofs: [RB.component, RB.racks], projects: [] },
  { id: 'media', label: 'Secure handling of drives and media', level: 'shown', skill: 'Secure media handling',
    kw: ['data security', 'secure media', 'drives and media', 'chain of custody'], proofs: [RB.media], projects: [] },
  { id: 'shifts', label: 'Non-standard shifts', level: 'shown', skill: 'Non-standard shifts',
    kw: ['non-standard hours', 'non-standard shifts', 'night shifts', 'night shift', 'weekends', 'shift-based', 'shifts', 'shift work', 'shift', 'overtime', 'on-call', 'on call'],
    proofs: [RB.shifts, Q('I am OK with any shift times.', '/match/#qa-physical')], projects: [] },
  { id: 'lifting', label: 'Lifting and moving equipment (up to 50 lbs)', level: 'shown', skill: 'Data center operations',
    kw: ['lift', 'lifting', '50lb', '50 lb', '50 lbs', '25 lbs', 'physically demanding', 'physically', 'pushing/pulling', 'physically fit'],
    proofs: [RB.team50, Q('I can carry 50+ lbs.', '/match/#qa-physical')], projects: [] },
  { id: 'team', label: 'Working within a coordinated team', level: 'shown', skill: 'Data center operations',
    kw: ['large, coordinated team', 'within a team', 'team environment', 'teamwork'], also: /\bpartner(?:ing|ed|s)?\s+(?:with|across)\s+(?:(?:other|different|cross-functional)\s+)?teams?\b/, proofs: [RB.team50], projects: [] },
  { id: 'linux', label: 'Linux', level: 'partial', skill: 'Linux exposure in a personal project',
    kw: ['linux', 'unix', 'ubuntu', 'debian'],
    proofs: [P('Swarm', 'built and tested on a Linux machine with sample scans (prototype). Some Linux exposure in a personal project; not claimed as data center Linux work.', '/work/swarm/')], projects: ['Swarm'] },
  { id: 'degree', label: "Bachelor's degree in Computer Science", level: 'partial', skill: 'Education',
    kw: ["bachelor's degree", 'bachelor', "bachelor's", 'bachelors', 'bs in', 'b.s.', 'degree'],
    not: /(associate|high school|master|no) degree|degree (not|is not) required/,
    proofs: [RB.edu], projects: [], note: 'Degree in progress, expected June 2027.' },
  { id: 'python', label: 'Python', level: 'shown', skill: 'Python',
    kw: ['python', 'scripting'], proofs: [RB.surveyor, RB.roku], projects: ['Surveyor', 'Bitácora', 'Supply', 'Roku cleanup kit', 'Radar'] },
  { id: 'cpp', label: 'C++', level: 'partial', skill: 'ESP32 firmware (C++); Coursework',
    kw: ['c++', 'embedded c'], proofs: [RB.watchdog, RB.course], projects: ['Dog Watchdog', 'Coursework'] },
  { id: 'embedded', label: 'Embedded firmware and microcontrollers', level: 'partial', skill: 'ESP32 firmware (C++); Safety state machines',
    kw: ['embedded', 'firmware', 'microcontroller', 'microcontrollers', 'esp32', 'arm cortex', 'stm32', 'rtos', 'bare-metal'],
    proofs: [RB.watchdog, P('Dog Watchdog', 'ESP32 dispenser firmware in C++ (PlatformIO). Firmware written, not yet run on a built dispenser.', '/work/dog-watchdog/')], projects: ['Dog Watchdog', 'Board Lab'] },
  { id: 'boards', label: 'Boards, wiring and soldering', level: 'partial', skill: 'Boards, wiring and soldering (simulated)',
    kw: ['soldering', 'solder', 'breadboard', 'wiring', 'bring-up', 'bring up', 'schematic', 'schematics', 'multimeter', 'boards', 'drawings', 'wire harness', 'wire harnesses', 'harnesses'],
    proofs: [P('Board Lab', 'nine boards and a breadboard modelled in code with clickable pin maps, a virtual soldering exercise, 18 lessons (educational simulation)', '/work/board-lab/')], projects: ['Board Lab'] },
  { id: 'pcb', label: 'PCB layout design', level: 'partial', skill: 'PCB layout design',
    kw: ['pcb', 'printed circuit board', 'circuit board', 'circuit-board'], proofs: [RB.pcb, RB.watchdog], projects: ['Dog Watchdog'] },
  { id: 'state', label: 'State machines and control logic', level: 'shown', skill: 'Safety state machines',
    kw: ['state machine', 'state machines', 'control loops', 'control algorithms'], proofs: [P('Dog Watchdog', 'safety state machine with tests: sit held 3 seconds, confidence 0.6, a person present', '/work/dog-watchdog/')], projects: ['Dog Watchdog', 'Drone'] },
  { id: 'web', label: 'JavaScript, TypeScript, React and Next.js', level: 'shown', skill: 'Web apps',
    kw: ['javascript', 'typescript', 'react', 'next.js', 'nextjs', 'html', 'css', 'front end', 'front-end', 'frontend', 'web apps', 'web development'],
    proofs: [P('Perspective', 'Electron, React, TypeScript; live on the web', '/work/perspective/'), P('Watchtower', 'Electron and Next.js; live on the web', '/work/watchtower/')], projects: ['Perspective', 'Watchtower', 'Mission Control', '6StarsWanted', 'Commute'] },
  { id: 'node', label: 'Node.js', level: 'shown', skill: 'Software and apps',
    kw: ['node.js', 'nodejs'], proofs: [P('Grid Down', 'Node core with a plain HTML and JavaScript screen and zero dependencies', '/work/grid-down/')], projects: ['Grid Down', 'Quantum lab'] },
  { id: 'sql', label: 'Databases and SQL', level: 'shown', skill: 'Databases and SQL',
    kw: ['sql', 'relational databases', 'relational database', 'database', 'databases', 'sql server', 'mysql'],
    proofs: [RB.course, RB.gymdb, P('Bitácora', 'small database that survives a power cut; 83 tests', '/projects/')], projects: ['Bitácora', 'Coursework', 'Health'] },
  { id: 'testing', label: 'Automated testing', level: 'shown', skill: 'Automated testing',
    kw: ['unit test', 'unit tests', 'integration tests', 'tested code', 'well-tested', 'testing', 'automated testing', 'test automation', 'tests', 'test'],
    only: SW_TEST_CONTEXT, proofs: [RB.downloads, P('Quantum lab', '763 Node tests and Playwright', '/work/quantum-lab/')], projects: ['Surveyor', 'Quantum lab', 'Mission Control'] },
  { id: 'ai', label: 'Directing and reviewing AI coding tools', level: 'shown', skill: 'Agent design',
    kw: ['ai coding assistants', 'ai-generated', 'agentic', 'ai-assisted', 'ai tools', 'copilot', 'code review', 'review ai'],
    proofs: [G('How I work with AI: rules, approvals and a review that caught a bug', '/how-i-work/')], projects: ['Mission Control', 'Novum'] },
  { id: 'docs', label: 'Technical documentation', level: 'shown', skill: 'Clear documentation',
    kw: ['documentation', 'documenting', 'technical writing', 'document results', 'instructional documentation'], proofs: [G('Every project here has a plain-words line, a technical line and an honest status', '/projects/')], projects: [] },
  { id: 'security', label: 'Security testing and checks', level: 'shown', skill: 'Security testing; Download checks',
    kw: ['security testing', 'security', 'vulnerability', 'vulnerabilities', 'cybersecurity'],
    not: /security clearance/, proofs: [RB.surveyor, RB.downloads], projects: ['Surveyor', 'Watchtower', 'Publish Kit'] },
  { id: 'spanish', label: 'Spanish', level: 'shown', skill: 'Spoken: Spanish', kw: ['spanish', 'bilingual'],
    proofs: [R('Spoken: English, Spanish.')], projects: [] },
  { id: 'api', label: 'Servers and APIs built from scratch', level: 'shown', skill: 'TCP and network protocols',
    kw: ['rest api', 'rest apis', 'apis', 'api', 'http server', 'back-end', 'backend'],
    proofs: [P('Puerta', 'HTTP/1.1 from raw Java sockets; routes with path parameters', '/projects/')], projects: ['Puerta', 'Llave'] },
  { id: 'desktop', label: 'Desktop apps', level: 'shown', skill: 'Desktop apps (Electron)',
    kw: ['desktop apps', 'desktop app', 'desktop applications', 'electron', 'windows applications', 'macos app'], proofs: [P('Novum', 'Electron app', '/work/novum/')], projects: ['Novum', 'Mission Control', 'Board Lab'] },
  { id: 'support', label: 'Helping people with setup and troubleshooting', level: 'shown', skill: 'Support',
    kw: ['help desk', 'helpdesk', 'it support', 'desktop support', 'technical support', 'service desk', 'end-user', 'end user support', 'customer service', 'onboarding'],
    proofs: [RB.gymhelp, RB.tickets], projects: [] },
  { id: 'auth', label: 'US work authorization', level: 'shown', skill: 'Recruiter facts',
    kw: ['u.s. citizen', 'us citizen', 'u.s. citizenship', 'u.s. citizens', 'us citizens', 'citizenship', 'citizen', 'work authorization', 'authorized to work', 'sponsorship', 'visa sponsorship', 'immigration sponsorship', 'eligible to work'],
    proofs: [Q(QA.auth, '/match/#qa-auth')], projects: [] },
  { id: 'itar', label: 'U.S. person (ITAR / export control)', level: 'shown', skill: 'Recruiter facts',
    kw: ['itar', 'export control', 'export regulations', 'u.s. person', 'us person', 'u.s. persons', 'us persons'],
    proofs: [Q('I am a US citizen, so I am a U.S. person for export-control rules such as ITAR.', '/match/#qa-auth')], projects: [],
    note: 'Citizenship satisfies U.S.-person wording. It is not a security clearance.' },
  { id: 'clearance', label: 'Security clearance', level: 'info', skill: 'Recruiter facts',
    kw: ['security clearance', 'clearance', 'secret clearance', 'top secret', 'ts/sci', 'public trust'],
    proofs: [Q(QA.clearance, '/match/#qa-auth')], projects: [] },
  { id: 'location', label: 'Location, relocation and travel', level: 'shown', skill: 'Recruiter facts',
    kw: ['relocate', 'relocation', 'willing to relocate', 'travel'],
    proofs: [Q('Based in Arlington, VA. Open to relocation depending on the job and state. Willing to travel within the DMV area and somewhat beyond.', '/match/#qa-location')], projects: [] },
  { id: 'setup', label: 'Onsite, hybrid or remote', level: 'shown', skill: 'Recruiter facts',
    kw: ['onsite', 'on-site', 'on site', 'in office', 'in-office', 'hybrid', 'remote', 'remotely'],
    not: /remote(ly)?\s+(power|hands|management|access|monitoring|control|desktop|server|login)|power\s+remote/,
    proofs: [Q('I am open to onsite, hybrid and remote work.', '/match/#qa-location')], projects: [] },
  { id: 'start', label: 'Start date', level: 'shown', skill: 'Recruiter facts',
    kw: ['start date', 'available to start', 'immediate start', 'notice period'],
    proofs: [Q(QA.start, '/match/#qa-start')], projects: [] },
  { id: 'standing', label: 'Standing for long periods', level: 'shown', skill: 'Recruiter facts',
    kw: ['stand for long', 'standing for long', 'prolonged standing', 'stand for extended', 'standing'],
    proofs: [Q('I can stand for long periods.', '/match/#qa-physical')], projects: [] },
];

export type Field = { id: string; label: string; kw: string[]; angle: string };
export const FIELDS: Field[] = [
  { id: 'frontier', label: 'a frontier AI company role', angle: 'frontier', kw: ['frontier ai', 'xai', 'openai', 'anthropic', 'deepmind', 'supercompute', 'supercomputers', 'colossus', 'grok', 'llm', 'llms', 'inference', 'model evaluation', 'evals', 'training infrastructure', 'gpu', 'gpus', 'gpu cluster', 'accelerator', 'accelerators', 'ai infrastructure', 'foundation model', 'foundation models'] },
  { id: 'healthtech', label: 'a healthcare technology role', angle: 'healthtech', kw: ['biomedical', 'biomed', 'biomedical equipment', 'medical equipment', 'medical device', 'medical devices', 'clinical it', 'clinical systems', 'health it', 'healthcare it', 'ehr', 'emr', 'epic', 'health-tech', 'health tech', 'hipaa', 'pacs', 'hospital it'] },
  { id: 'clinical', label: 'a clinical role', angle: '', kw: ['registered nurse', 'nurse', 'nursing', 'patient care', 'medical assistant', 'phlebotomy', 'phlebotomist', 'clinical laboratory', 'lab science', 'medical laboratory', 'caregiver', 'cna', 'lpn'] },
  { id: 'datacenter', label: 'a data center or IT operations role', angle: 'datacenter', kw: ['data center', 'datacenter', 'server hardware', 'rack', 'rack and stack', 'rack-and-stack', 'component-level', 'help desk', 'it support', 'support technician', 'desktop support', 'sysadmin', 'systems administrator', 'noc', 'decommission', 'decommissioning', 'it assets', 'tier support'] },
  { id: 'govcon', label: 'a government contracting IT role', angle: 'govcon-it', kw: ['government contractor', 'federal', 'public trust', 'agency', 'help desk', 'field technician'] },
  { id: 'software', label: 'a software engineering role', angle: 'software', kw: ['software engineer', 'software developer', 'full-stack', 'full stack', 'front end', 'frontend', 'back-end', 'backend', 'react', 'typescript', 'javascript', 'web developer', 'apis', 'unit tests'] },
  { id: 'security', label: 'a cybersecurity role', angle: 'security', kw: ['cybersecurity', 'security testing', 'security analyst', 'soc analyst', 'vulnerability', 'vulnerabilities', 'penetration', 'incident response', 'siem'] },
  { id: 'embedded', label: 'an embedded or hardware engineering role', angle: 'embedded', kw: ['embedded', 'firmware', 'microcontroller', 'microcontrollers', 'pcb', 'bring-up', 'rtos', 'schematic', 'electronics'] },
  { id: 'network', label: 'a telecom or network field tech role', angle: 'network-field', kw: ['fiber', 'fiber optic', 'fiber optics', 'splicing', 'structured cabling', 'telecom', 'telecommunications', 'otdr', 'network technician', 'cabling'] },
  { id: 'aerospace', label: 'an aerospace or space role', angle: 'aerospace', kw: ['aircraft', 'aviation', 'aerospace', 'avionics', 'airframe', 'a&p', 'faa', 'flight line', 'hangar', 'defense', 'satellite', 'spacecraft', 'harness', 'harnesses', 'wire harness', 'flight hardware', 'test stand', 'telemetry', 'integration and test'] },
  { id: 'biotechequip', label: 'a biotech lab equipment or IT role', angle: 'biotech-equip', kw: ['biotech', 'life science', 'life sciences', 'laboratory equipment', 'lab equipment', 'lab automation'] },
  { id: 'manufacturing', label: 'a manufacturing or technician role', angle: 'manufacturing', kw: ['manufacturing', 'production line', 'assembly', 'assembler', 'machine operator', 'quality inspection', 'cnc', 'fabrication', 'maintenance technician', 'electro-mechanical'] },
  { id: 'facilities', label: 'a facilities or building systems role', angle: 'facilities', kw: ['facilities', 'building systems', 'hvac', 'utilities', 'utility', 'transit', 'critical facilities'] },
  { id: 'highered', label: 'a university or higher-ed IT role', angle: 'highered-it', kw: ['university', 'higher education', 'campus', 'college it', 'faculty', 'students'] },
  { id: 'logistics', label: 'a logistics or operations role', angle: 'logistics', kw: ['logistics', 'warehouse', 'inventory', 'shipping', 'supply chain', 'forklift', 'fulfillment', 'operations associate', 'asset management'] },
  { id: 'customer', label: 'a customer-facing role', angle: 'customer', kw: ['customer service', 'customer support', 'front desk', 'retail', 'client-facing'] },
];

// The one-click field views. Each maps to a detected field.
export const FIELD_VIEWS: { slug: string; field: string; name: string; title: string; intro: string }[] = [
  { slug: 'data-center-it', field: 'datacenter', name: 'Data center & IT', title: 'Jeffrey Gomez for data center and IT roles', intro: 'Data center work at Akkodis, on assignment at Google, plus projects for monitoring, networking and support.' },
  { slug: 'software', field: 'software', name: 'Software', title: 'Jeffrey Gomez for software engineering roles', intro: 'Web, desktop and systems projects, most with automated tests, and an honest status on each one.' },
  { slug: 'embedded-hardware', field: 'embedded', name: 'Embedded / hardware', title: 'Jeffrey Gomez for embedded and hardware roles', intro: 'ESP32 firmware and a circuit-board layout for Dog Watchdog, PCB layout design, and Board Lab, an offline electronics workbench.' },
  { slug: 'aerospace', field: 'aerospace', name: 'Aerospace', title: 'Jeffrey Gomez for aerospace and space roles', intro: 'Related experience for aerospace technician and test roles: simulation, electronics learning, component-level hardware work and safety-minded firmware.' },
  { slug: 'healthcare-tech', field: 'healthtech', name: 'Healthcare tech', title: 'Jeffrey Gomez for healthcare technology roles', intro: 'Healthcare technology only: health-tech software, equipment support and IT support, not clinical care.' },
  { slug: 'frontier-ai', field: 'frontier', name: 'Frontier AI', title: 'Jeffrey Gomez for frontier AI company roles', intro: 'Novum, a desk for working with AI models on my own Mac, and highlights across everything I have built.' },
];

const THIN = new Set(['healthtech', 'aerospace', 'manufacturing', 'logistics', 'customer', 'govcon', 'network', 'facilities', 'highered', 'biotechequip']);

export const RELATED: Record<string, RelatedCard[]> = {
  govcon: [
    { label: 'Ticket-driven troubleshooting', text: 'Résumé: "Troubleshoot equipment issues from tickets by following site procedures."', href: RESUME },
    { label: 'Systems administration', text: 'Résumé, DMV Iron Gym: Team Member and Systems Administrator; "Maintain and update member databases using Excel and gym management software."', href: RESUME },
    { label: 'Helping people with accounts and problems', text: 'Résumé, DMV Iron Gym: "Assist members with account setup, payment processing, and troubleshooting."', href: RESUME },
  ],
  network: [
    { label: 'Ethernet and fiber optic cabling', text: 'Résumé: "Install and run ethernet and fiber optic cabling while maintaining stringent cleanliness and organizational standards in the working environment."', href: RESUME },
    { label: 'Network checks', text: 'Roku cleanup kit: a read-only check reports whether the TV is reachable; offline check of a DNS blocklist.', href: '/projects/' },
  ],
  facilities: [
    { label: 'Preventative maintenance', text: 'Résumé: "Decommission and disassemble end-of-life equipment, and perform preventative maintenance."', href: RESUME },
    { label: 'Equipment schedules', text: 'Résumé, DMV Iron Gym: monitors equipment usage and maintenance schedules.', href: RESUME },
    { label: 'Physical readiness', text: 'Résumé: heavy materials (up to 50 lbs). I can carry 50+ lbs and stand for long periods.', href: '/match/#qa-physical' },
  ],
  highered: [
    { label: 'Helping people with setup and troubleshooting', text: 'Résumé, DMV Iron Gym: "Assist members with account setup, payment processing, and troubleshooting."', href: RESUME },
    { label: 'Teaching-style projects', text: 'Quantum lab: 82 guided labs in small steps. Board Lab: eighteen lessons across six tracks.', href: '/work/quantum-lab/' },
  ],
  biotechequip: [
    { label: 'Equipment maintenance', text: 'Résumé: "Decommission and disassemble end-of-life equipment, and perform preventative maintenance."', href: RESUME },
    { label: 'Health research tooling', text: 'Health (Health Bot): Europe PMC ingest into local SQLite. For learning only, not medical advice.', href: '/work/health/' },
  ],
  healthtech: [
    { label: 'Health research tooling', text: 'Health (also called Health Bot): a local-first Mac app where you click a part of the body and see related studies, plus personal training logs. For learning only, not medical advice.', href: '/work/health/' },
    { label: 'Personal health tracking app', text: 'iOS Health app: logs sleep, workouts, daily readings, lab reports and routines on the phone. Not medical advice.', href: '/projects/' },
    { label: 'Checking health claims against studies', text: 'Hype Check: paste a health claim and get the real studies behind it, plus a plain verdict (paused).', href: '/projects/' },
    { label: 'Following site procedures', text: 'Résumé: "Troubleshoot equipment issues from tickets by following site procedures."', href: RESUME },
    { label: 'Helping people with accounts and problems', text: 'Résumé, DMV Iron Gym: "Assist members with account setup, payment processing, and troubleshooting."', href: RESUME },
  ],
  aerospace: [
    { label: 'Flight control in simulation', text: 'Drone: a small neural network learns to hover in a physics simulator; each policy is scored over 50 randomized starts per level. Nothing flies for real yet.', href: '/work/drone/' },
    { label: 'Electronics learning bench', text: 'Board Lab: nine boards and a breadboard modelled in code, a virtual soldering exercise and wiring lessons.', href: '/work/board-lab/' },
    { label: 'Component-level hardware work', text: 'Résumé: "Perform component-level replacement of server parts, following site repair procedures."', href: RESUME },
    { label: 'Safety-minded firmware', text: 'Dog Watchdog: ESP32 dispenser firmware in C++ with a safety state machine (firmware written, not yet run on a built dispenser).', href: '/work/dog-watchdog/' },
    { label: 'Early robotics', text: 'Home page: built underwater robots and took engineering courses through middle school and high school.', href: '/#who' },
  ],
  manufacturing: [
    { label: 'Equipment maintenance', text: 'Résumé: "Decommission and disassemble end-of-life equipment, and perform preventative maintenance."', href: RESUME },
    { label: 'Assembly work', text: 'Résumé: "assembling, disassembling, populating, and depopulating equipment racks"', href: RESUME },
    { label: 'Physical readiness', text: 'Résumé: heavy materials (up to 50 lbs). I can carry 50+ lbs and stand for long periods.', href: '/match/#qa-physical' },
  ],
  logistics: [
    { label: 'Tracking and records', text: 'Supply: disk, snapshot and backup tracking; warns before space runs out.', href: '/projects/' },
    { label: 'Accurate data handling', text: 'Résumé, Westat: "Formatted data, verified accuracy, and troubleshot technical problems across text, numbers, and image formats."', href: RESUME },
    { label: 'Physical readiness', text: 'Résumé: heavy materials (up to 50 lbs). I can carry 50+ lbs and stand for long periods.', href: '/match/#qa-physical' },
  ],
  customer: [
    { label: 'Helping members', text: 'Résumé, DMV Iron Gym: "Assist members with account setup, payment processing, and troubleshooting."', href: RESUME },
    { label: 'Spoken languages', text: 'Résumé: Spoken: English, Spanish.', href: RESUME },
  ],
};

type Proj = { name: string; status: string; field: string; plain: string; cover: string | null; page: string | null };
const PROJECTS = (portfolio as unknown as { projects: Proj[] }).projects;
const ANGLES = anglesData as unknown as { angles: Record<string, Record<string, string>>; _frontier_highlights: { items: { name: string; line: string; href: string }[] } };
export const FRONTIER_HIGHLIGHTS = ANGLES._frontier_highlights.items;

const slash = (h: string) => (h.startsWith('/') && !h.endsWith('/') && !/\.[a-z]+$/.test(h) ? h + '/' : h);
export function projectCard(name: string): ProjectCard | null {
  const p = PROJECTS.find((x) => x.name === name);
  if (!p) return null;
  return { name: p.name, status: p.status, field: p.field, plain: p.plain, cover: p.cover, href: p.page ? slash(p.page) : '/projects/', why: [] };
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const boundary = (kw: string) => new RegExp('(^|[^a-z0-9+#.])' + esc(kw) + '(?=$|[^a-z0-9+#])', 'g');
function hitsOf(text: string, kw: string): number[] {
  const re = boundary(kw); const out: number[] = []; let m;
  while ((m = re.exec(text))) out.push(m.index + m[1].length);
  return out;
}
const norm = (s: string) => ' ' + String(s || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ') + ' ';

// Sections that are not requirements: pay, benefits, legal boilerplate.
const SKIP_HEAD = /^(compensation|benefits|compensation and benefits|pay|pay range|salary|equal opportunity|eeo)\b/;
const SKIP_LINE = /(compensation|annual salary|salary|\$\d|visa sponsorship|we (?:do )?sponsor|for roles performing work|qualified applicants|encourage you to apply|not all strong candidates|your safety matters|scams|position openings|how we(?:.re| are) differ(?:ent)?|we believe(?: that)?|easiest way to (?:understand|learn)|come work with us|public benefit corporation|guidance on candidates|application process|minimum education|minimum years|years of experience required|field (?:relevant|related) to (?:the|this) role|currently, we expect|@|\\$|equal opportunity employer|affirmative action|reasonable accommodation|pay range|base salary|total rewards|401\(k\)|paid holidays per year|paid sick leave|was founded|learn more about (?:the )?itar|^here$|eoecompliance)/;
const PREF_HEAD = /(preferred|nice to have|nice-to-have|bonus|a plus|desired|(?:strong )?candidates (?:may|might) also have)/;
const REQ_HEAD = /(minimum qualifications|basic qualifications|requirements|required|qualifications|responsibilities|what you.ll do|what you will do|what you bring|must have|additional requirements|duties)/;

export function splitLines(input: string): { text: string; bucket: Bucket }[] {
  const raw = String(input || '').replace(/\r/g, '').split('\n');
  const out: { text: string; bucket: Bucket }[] = [];
  let bucket: Bucket = 'other';
  let skip = false;
  for (const line0 of raw) {
    const line = line0.replace(/^[\s\-*•·▪◦]+/, '').trim();
    if (!line) continue;
    const low = line.toLowerCase();
    const short = line.length < 60;
    if (short && SKIP_HEAD.test(low)) { skip = true; continue; }
    const heading = short && (/:$/.test(line) || line === line.toUpperCase() || PREF_HEAD.test(low) || REQ_HEAD.test(low));
    if (heading && (PREF_HEAD.test(low) || REQ_HEAD.test(low))) {
      skip = false;
      bucket = PREF_HEAD.test(low) && !/minimum|basic|required/.test(low) ? 'preferred' : 'required';
      if (line.split(' ').length <= 6) continue;
    } else if (heading && skip) {
      skip = false;
    }
    if (skip || SKIP_LINE.test(low)) continue;
    if (line.length < 12) continue;
    out.push({ text: line, bucket });
  }
  return out;
}

function conceptHits(c: Concept, text: string): string[] {
  const found: string[] = [];
  for (const k of c.kw) {
    for (const at of hitsOf(text, k)) {
      const around = text.slice(Math.max(0, at - 40), at + k.length + 40);
      if (c.not && c.not.test(around)) continue;
      if (c.only && !c.only.test(text)) continue;
      found.push(k);
      break;
    }
  }
  if (c.also && !found.length) {
    const m = c.also.exec(text);
    if (m) found.push(m[0]);
  }
  return found;
}

function clearanceKind(text: string): ClearanceKind | null {
  if (/\b(clearance|public trust)\b/.test(text)) {
    if (/(ability to obtain|able to obtain|eligible to obtain|obtain and maintain|can obtain|eligibility for|eligible for (a |an )?(security )?clearance|must be able to obtain)/.test(text)) return 'obtain';
    return 'active';
  }
  if (/\b(itar|export control|export regulations|u\.s\. person|us person)\b/.test(text)) return 'itar';
  return null;
}

export function detectFields(input: string): FieldScore[] {
  // Employer names (SpaceX, NASA) are deliberately not field words: the role words decide the field.
  const text = norm(input).replace(/\s+/g, ' ');
  const scored = FIELDS.map((f) => ({ id: f.id, label: f.label, hits: f.kw.reduce((n, k) => n + hitsOf(text, k).length, 0), terms: f.kw.filter((k) => hitsOf(text, k).length) })).filter((f) => f.hits > 0);
  scored.sort((a, b) => b.hits - a.hits);
  const clin = scored.find((f) => f.id === 'clinical');
  const ht = scored.find((f) => f.id === 'healthtech');
  if (clin && (!ht || clin.hits >= ht.hits) && !/clinical (it|systems|informatics)|health it/.test(text)) return [clin, ...scored.filter((f) => f !== clin)];
  const fr = scored.find((f) => f.id === 'frontier');
  if (fr && fr.hits >= 2) return [fr, ...scored.filter((f) => f !== fr)];
  return scored.filter((f) => f.id !== 'clinical' || !ht);
}

const DMV = /(arlington|washington|virginia|maryland|, va\b|, md\b|, dc\b|d\.c\.|dmv|leesburg|ashburn|loudoun|reston|herndon|fairfax|rockville|bethesda|chantilly|manassas|sterling|falls church|alexandria|greenbelt|wallops|annapolis|baltimore)/;
const PLACE = /\b(hawthorne|starbase|brownsville|mcgregor|bastrop|cape canaveral|vandenberg|palo alto|mountain view|menlo park|san francisco|seattle|austin|atlanta|memphis|los angeles|redmond|denver|new york|boston|chicago)\b|, (ca|tx|fl|wa|ga|tn|co|ny|ma|il|or|az|ut|nv)\b/;

function guessTitle(input: string): { title: string; company: string } {
  const lines = String(input || '').split('\n').map((l) => l.trim()).filter(Boolean);
  let title = '';
  let company = '';
  for (const l of lines.slice(0, 8)) {
    const low = l.toLowerCase();
    if (/founded (?:under|on) the belief|actively developing/.test(low)) continue;
    if (/^[-*•]/.test(l)) continue;
    if (/^(you|we|our|the|this)\b/i.test(l) || l.length > 140) continue;
    if (/^(responsibilities|about|roles and responsibilities|what you|requirements|qualifications|minimum|basic|preferred|job description|overview)/.test(low)) continue;
    if (!title) {
      const m = /^(.{3,80}?)\s+[—–-]\s+(.{2,60})$/.exec(l);
      if (m) { title = m[1].trim(); company = m[2].trim(); break; }
      if (l.length <= 220) { title = l.replace(/\s*\((typical posting|USAJOBS announcement)[^)]*\)\s*$/, ''); }
      continue;
    }
    break;
  }
  if (!company) {
    const known = /\b(spacex|google|nasa|xai|anthropic|openai|microsoft|amazon|aws|meta)\b/i.exec(lines.slice(0, 12).join(' '));
    if (known) company = known[1];
  }
  return { title: title.slice(0, 120), company: company.slice(0, 60) };
}

const ANGLE_LABEL: Record<string, string> = {
  datacenter: 'For data center and IT roles', software: 'For software roles', embedded: 'For embedded and hardware roles', aerospace: 'For aerospace and space roles',
  healthtech: 'For healthcare technology roles', frontier: 'For frontier AI roles', security: 'For security roles', network: 'For network field roles', govcon: 'For government contracting IT roles',
  manufacturing: 'For manufacturing and technician roles', facilities: 'For facilities roles', highered: 'For university IT roles', logistics: 'For logistics roles', customer: 'For customer-facing roles', biotechequip: 'For biotech equipment and IT roles',
};

const ANGLE_NAME: Record<string, string> = { Health: 'Health (Health Bot)' };
function angleFor(project: string, fieldId: string | null): { angle?: string; angleLabel?: string } {
  if (!fieldId) return {};
  const f = FIELDS.find((x) => x.id === fieldId);
  const key = f?.angle;
  const a = key ? ANGLES.angles[ANGLE_NAME[project] || project]?.[key] : undefined;
  return a ? { angle: a, angleLabel: ANGLE_LABEL[fieldId] } : {};
}

const FIELD_PROJECTS: Record<string, string[]> = {
  datacenter: ['Supply', 'Roku cleanup kit', 'Board Lab'],
  software: ['Mission Control', 'Quantum lab', 'Novum'],
  embedded: ['Dog Watchdog', 'Board Lab', 'Drone'],
  aerospace: ['Board Lab', 'Dog Watchdog', 'Drone'],
  healthtech: ['Board Lab', 'Health', 'Supply'],
  frontier: ['Novum', 'Local Ops Router', 'Mission Control'],
  security: ['Surveyor', 'PenTesting', 'Publish Kit'],
  network: ['Roku cleanup kit', 'Llave', 'Puerta'],
  govcon: ['Surveyor', 'Roku cleanup kit', 'Supply'],
  manufacturing: ['Board Lab', 'Dog Watchdog', 'Supply'],
  facilities: ['Supply', 'Grid Down', 'Mission Control'],
  highered: ['Quantum lab', 'Board Lab', 'Coursework'],
  logistics: ['Supply', 'Bitácora', 'Grid Down'],
  customer: ['Roku cleanup kit', 'Quantum lab'],
  biotechequip: ['Health', 'Board Lab', 'Supply'],
};

function cardsFor(fieldId: string | null, scored: Map<string, { score: number; why: string[] }>, clinical: boolean): ProjectCard[] {
  if (clinical) return [];
  const ranked = [...scored.entries()].sort((a, b) => b[1].score - a[1].score).map(([n]) => n);
  const order = ranked.slice();
  if (fieldId && FIELD_PROJECTS[fieldId]) for (const n of FIELD_PROJECTS[fieldId]) if (!order.includes(n)) order.push(n);
  // Projects with a written angle for this field come first, so each pinned card can show how it relates.
  const withAngle = order.filter((n) => angleFor(n, fieldId).angle);
  const rest = order.filter((n) => !angleFor(n, fieldId).angle);
  const picked = (fieldId ? withAngle.concat(rest) : order).slice(0, 3);
  const cards: ProjectCard[] = [];
  for (const n of picked) {
    const c = projectCard(n);
    if (!c) continue;
    const s = scored.get(n);
    cards.push({ ...c, ...angleFor(n, fieldId), why: s ? s.why.slice(0, 2) : [] });
  }
  return cards;
}

export function matchJob(input: string, overrideField?: string | null): MatchResult {
  const text = String(input || '');
  const chosen = overrideField ? FIELDS.find((f) => f.id === overrideField) : undefined;
  if (!text.trim()) {
    if (chosen) return fieldView(chosen.id);
    return {
      empty: true, field: null, fields: [], clinical: false, frontier: false, rows: [], counts: { direct: 0, related: 0, notshown: 0, info: 0, check: 0 },
      bullets: [], skills: [], projects: [], related: [], title: '', company: '', relocation: false, outOfArea: false,
    };
  }
  const fields = detectFields(text);
  const top: FieldScore | null = chosen ? { id: chosen.id, label: chosen.label, hits: 0, terms: [] } : fields[0] || null;
  const clinical = top?.id === 'clinical';
  const lines = splitLines(text);
  const rows: RequirementRow[] = [];
  const seen = new Set<string>();
  const whole = norm(text).replace(/\s+/g, ' ');
  for (const ln of lines) {
    const lt = norm(ln.text).replace(/\s+/g, ' ');
    const bucket: Bucket = ln.bucket;
    const ck = clearanceKind(lt);
    if (ck === 'itar') {
      if (seen.has('itar')) continue;
      seen.add('itar');
      const c = CONCEPTS.find((x) => x.id === 'itar')!;
      rows.push({ text: ln.text, bucket: bucket === 'other' ? 'required' : bucket, verdict: 'direct', concept: 'itar', label: c.label, proofs: c.proofs, note: c.note, clearance: 'itar' });
      continue;
    }
    if (ck) {
      const key = 'clearance-' + ck;
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push({
        text: ln.text, bucket: bucket === 'other' ? 'required' : bucket, verdict: 'info', concept: 'clearance', clearance: ck,
        label: ck === 'obtain' ? 'Ability to obtain a clearance' : 'Active security clearance',
        proofs: [Q(QA.clearance, '/match/#qa-auth')],
        note: ck === 'obtain'
          ? 'This asks whether I could obtain a clearance. I do not have one now, and this site does not say whether I would go through a clearance investigation.'
          : 'This asks for an active clearance. I do not have a security clearance at any level.',
      });
      continue;
    }
    if (clinical) {
      const general = CONCEPTS.filter((c) => ['auth', 'start', 'shifts', 'location', 'setup', 'standing', 'lifting'].includes(c.id) && conceptHits(c, lt).length);
      for (const c of general) {
        if (seen.has(c.id)) continue;
        seen.add(c.id);
        rows.push({ text: ln.text, bucket, verdict: 'direct', concept: c.id, label: c.label, proofs: c.proofs });
      }
      continue;
    }
    const matched = CONCEPTS.filter((c) => c.id !== 'itar' && c.id !== 'clearance' && conceptHits(c, lt).length);
    if (!matched.length) {
      if (bucket === 'other' && (ln.text.length > 180 || !/\b(experience|ability|able|knowledge|must|proficien\w*|familiar\w*|degree|skills?)\b/.test(lt))) continue;
      rows.push({ text: ln.text, bucket, verdict: 'notshown', proofs: [] });
      continue;
    }
    for (const c of matched) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      let verdict: Verdict = c.level === 'shown' ? 'direct' : c.level === 'partial' ? 'related' : c.level;
      let note = c.note;
      if (c.id === 'location' && /travel[^.]{0,40}\b(5[0-9]|[6-9][0-9]|100)\s?%|\b(5[0-9]|[6-9][0-9]|100)\s?%[^.]{0,20}travel/.test(lt)) {
        verdict = 'check';
        note = 'The posting asks for travel well beyond the DMV area. I am willing to travel within the DMV area and somewhat beyond; ask me about this one.';
      }
      rows.push({ text: ln.text, bucket, verdict, concept: c.id, label: c.label, proofs: c.proofs, note });
    }
  }
  if (!seen.has('itar') && /\b(itar|export regulations|u\.s\. person)\b/.test(whole)) {
    const c = CONCEPTS.find((x) => x.id === 'itar')!;
    rows.push({ text: 'U.S. person (ITAR / export control)', bucket: 'required', verdict: 'direct', concept: 'itar', label: c.label, proofs: c.proofs, note: c.note, clearance: 'itar' });
    seen.add('itar');
  }
  if (!clinical && !seen.has('auth') && /(sponsorship|authorized to work|u\.s\. citizen|us citizen)/.test(whole)) {
    const c = CONCEPTS.find((x) => x.id === 'auth')!;
    rows.push({ text: 'Work authorization', bucket: 'required', verdict: 'direct', concept: 'auth', label: c.label, proofs: c.proofs });
    seen.add('auth');
  }
  const counts = { direct: 0, related: 0, notshown: 0, info: 0, check: 0 };
  rows.forEach((r) => { counts[r.verdict]++; });

  const scoredProjects = new Map<string, { score: number; why: string[] }>();
  const bulletScore = new Map<string, { n: number; job: string }>();
  const skills: string[] = [];
  for (const r of rows) {
    if (!r.concept || r.verdict === 'info' || clinical) continue;
    const c = CONCEPTS.find((x) => x.id === r.concept)!;
    const w = r.verdict === 'direct' ? 2 : 1;
    for (const p of c.projects) {
      const cur = scoredProjects.get(p) || { score: 0, why: [] };
      cur.score += w; if (!cur.why.includes(c.label)) cur.why.push(c.label);
      scoredProjects.set(p, cur);
    }
    for (const p of c.proofs) if (p.kind === 'Résumé') {
      const low = p.text.toLowerCase();
      const job = /member databases|equipment usage|assist members/.test(low) ? 'DMV Iron Gym' : /formatted data/.test(low) ? 'Westat' : /frostburg/.test(low) ? 'Education' : /dog watchdog|roku cleanup|printed circuit board|coursework|security testing tool|checks downloads/.test(low) ? 'Projects' : 'Akkodis, on assignment at Google';
      const cur = bulletScore.get(p.text) || { n: 0, job };
      cur.n += w; bulletScore.set(p.text, cur);
    }
    if (!skills.includes(c.skill) && c.skill !== 'Recruiter facts') skills.push(c.skill);
  }
  const bullets = [...bulletScore.entries()].sort((a, b) => b[1].n - a[1].n).map(([t, v]) => ({ text: t, job: v.job }));
  const fid = top?.id || null;
  const related = !clinical && fid && THIN.has(fid) ? RELATED[fid] || [] : [];
  const { title, company } = guessTitle(text);
  const outOfArea = PLACE.test(whole) && !DMV.test(whole);
  const relocation = /\b(relocat\w*|travel)\b/.test(whole) || outOfArea;
  return {
    empty: false, field: top, fields, clinical, frontier: fid === 'frontier', rows, counts, bullets, skills,
    projects: cardsFor(fid, scoredProjects, clinical), related,
    relatedNote: fid === 'healthtech' ? 'Repair and maintenance evidence here is server and data center equipment, not medical devices.' : undefined,
    title, company, relocation, outOfArea,
  };
}

// A field view without pasted text: the field's projects, angles and related experience.
export function fieldView(fieldId: string): MatchResult {
  const f = FIELDS.find((x) => x.id === fieldId) || FIELDS[3];
  const clinical = f.id === 'clinical';
  return {
    empty: false, field: { id: f.id, label: f.label, hits: 0, terms: [] }, fields: [], clinical, frontier: f.id === 'frontier',
    rows: [], counts: { direct: 0, related: 0, notshown: 0, info: 0, check: 0 }, bullets: [], skills: [],
    projects: cardsFor(f.id, new Map(), clinical),
    related: !clinical && THIN.has(f.id) ? RELATED[f.id] || [] : [],
    relatedNote: f.id === 'healthtech' ? 'Repair and maintenance evidence here is server and data center equipment, not medical devices.' : undefined,
    title: '', company: '', relocation: false, outOfArea: false,
  };
}

export const FIELD_CHOICES = FIELDS.map((f) => ({ id: f.id, label: f.label.replace(/^an? /, '') }));
