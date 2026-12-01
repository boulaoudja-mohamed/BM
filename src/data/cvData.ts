export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
  achievements: string[];
}

export interface Project {
  title: string;
  description: string;
  problem: string;
  architecture: string;
  stack: string[];
  category: "networking" | "servers" | "backend" | "frontend" | "security";
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  name: string;
  icon: string;
  color: string;
  skills: { name: string; level: number; description?: string }[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export const personalInfo = {
  name: "Boulaoudja Mohamed",
  title: "IT Manager | Enterprise Systems & Infrastructure",
  location: "Sétif, Algeria",
  email: "boulaoudjamohamed@gmail.com",
  phone: "+213 675 247 393",
  linkedin: "https://www.linkedin.com/in/mohamed-boulaoudja-a74302185",
  github: "https://github.com/boulaoudja-mohamed",
  portfolio: "https://bm-bay-beta.vercel.app",
  availability: "1-month notice period | Open to international relocation | Open to on-site, hybrid, and remote roles",
  summary: "IT Manager with 4+ years of experience leading multi-site IT infrastructure and ERP operations in a pharmaceutical distribution company with 520+ employees and ~375 active system users. Lead a 3-person IT team across the Sétif headquarters, the Touggourt subsidiary, and 4 warehouses, managing 5 enterprise servers, Active Directory, an in-house email system, backup and recovery, Fortinet firewalls, site-to-site VPNs, a Compiere ERP environment on Oracle 19c, and Power BI reporting. Own the IT budget and purchasing decisions and conduct hiring interviews for IT staff. Hands-on software developer (Java Spring Boot, Python, PHP, Flutter, WinDev) who builds custom applications, REST APIs, and hardware-integrated systems. Completed three Cisco CCNAv7 courses through Cisco Networking Academy. Seeking IT infrastructure and management roles internationally (open to relocation).",
};

export const experiences: Experience[] = [
  {
    role: "IT Manager (Head of IT Department)",
    company: "SARL Setif Medic (Pharmaceutical Distribution)",
    location: "Sétif & Touggourt, Algeria",
    period: "01/2025 - Present",
    description: [
      "Lead a 3-member IT team responsible for infrastructure, operations, and budgets across the Sétif headquarters (400+ employees, ~290 active users), the Touggourt subsidiary (120+ employees, ~85 active users), and 4 warehouses; conduct hiring interviews for IT department roles.",
      "Set the IT budget and make purchasing decisions for computers, servers, CCTV cameras, and network equipment.",
      "Administer 5 enterprise servers, managed switches, and Fortinet firewalls; designed dual isolated networks per site (corporate operations and CCTV) and site-to-site VPN tunnels connecting all branches and warehouses.",
      "Administer Active Directory, the in-house email system, and the backup and recovery system; use VMware for server virtualization and PRTG for network monitoring.",
      "Administer the unified Compiere ERP (Java / ZK Web on Oracle 19c) used by ~375 active users, and legacy Delphi / Oracle 11g databases; developed custom accounting features and cross-departmental reports.",
      "Built and maintain Power BI dashboards for sales, procurement, and distribution KPIs.",
      "Developed Flutter mobile apps for annual warehouse inventory audits and real-time executive monitoring, backed by REST APIs (PHP, Python, Java Spring Boot).",
      "Designed an automated GPS fleet tracking system for 94 delivery trucks that detects and prints reports on speeding violations and unauthorized movements.",
      "Deployed cold-chain temperature monitoring with automated alerts in warehouses, along with Dahua NVR/DVR surveillance and access control systems.",
    ],
    technologies: [
      "Fortinet Firewalls",
      "VMware",
      "Active Directory",
      "Oracle 19c",
      "Compiere ERP",
      "Power BI",
      "Flutter",
      "Spring Boot",
      "PRTG",
      "Site-to-Site VPN",
      "Dahua NVR/DVR",
      "ZKTeco",
      "Cold-Chain Monitoring",
    ],
    achievements: [
      "Delivered in-house applications and automation (Flutter apps, GPS fleet tracking, Power BI dashboards) that reduced errors, lowered costs, and shortened task completion times.",
      "Designed dual isolated networks per site with site-to-site VPN tunnels connecting all branches.",
      "Built automated GPS fleet tracking for 94 delivery trucks with violation detection.",
      "Deployed cold-chain temperature monitoring with automated warehouse alerts.",
    ],
  },
  {
    role: "Software Developer",
    company: "Nelia Intelligent System",
    location: "Sétif, Algeria",
    period: "06/2023 - 12/2024",
    description: [
      "Built a centralized queue management platform (WinDev, SQL Server) deployed at Sétif Municipality and 15 branches, with real-time cross-branch analytics, ticket kiosk customization, and a master administrative dashboard.",
      "Developed an RFID smart card entry/exit tracking system for Abderrahmane Mira University of Béjaïa (WinDev, SQL Server).",
      "Developed a biometric ID card and passport data reader (Python, PostgreSQL) and a workforce attendance and payroll-hours calculation application (WinDev, PostgreSQL).",
      "Built two Flutter mobile applications: a warehouse order-preparation and dispatch app (MySQL) and a retail POS and inventory management app (SQLite).",
      "Configured Cisco network equipment, Fortinet firewalls, Dahua NVR/DVR units, ZKTeco biometric terminals, and Teletakt / Ajax alarm systems for client deployments.",
    ],
    technologies: [
      "WinDev",
      "SQL Server",
      "PostgreSQL",
      "Python",
      "Flutter",
      "MySQL",
      "SQLite",
      "Cisco",
      "Fortinet",
      "Dahua",
      "ZKTeco",
      "RFID",
      "Biometric Systems",
    ],
    achievements: [
      "Delivered applications that reduced errors, lowered costs, and shortened task completion times for clients.",
      "Built centralized queue management platform for 15 municipal branches.",
      "Developed biometric ID/passport reader and attendance/payroll system.",
      "Created Flutter mobile apps for warehouse dispatch and retail POS.",
    ],
  },
  {
    role: "IT & Data Entry Specialist",
    company: "SARL Setif Medic",
    location: "Sétif, Algeria",
    period: "06/2022 - 05/2023",
    description: [
      "Provided daily information system support and verified database records across pharmaceutical distribution workflows.",
      "Handled high-volume operational data entry.",
    ],
    technologies: ["Data Entry", "Database Verification", "Pharmaceutical Systems"],
    achievements: ["Maintained data integrity across pharmaceutical distribution workflows."],
  },
];

export const projects: Project[] = [
  {
    title: "Automated GPS Fleet Tracking System",
    description: "Real-time tracking and violation detection for 94 delivery trucks across multi-site pharmaceutical distribution network.",
    problem: "Manual fleet monitoring was inefficient; speeding violations and unauthorized movements went undetected, causing safety risks and operational costs.",
    architecture: "GPS trackers on vehicles → MQTT/HTTP ingestion → Python/Spring Boot backend → PostgreSQL storage → Flutter mobile app for executives + automated PDF report generation for violations.",
    stack: ["Python", "Spring Boot", "PostgreSQL", "Flutter", "MQTT", "GPS Hardware"],
    category: "networking",
    featured: true,
  },
  {
    title: "Cold-Chain Temperature Monitoring",
    description: "IoT-based warehouse temperature monitoring with automated alerting for pharmaceutical cold storage compliance.",
    problem: "Pharmaceutical products required strict temperature control; manual logging was error-prone and lacked real-time alerting for excursions.",
    architecture: "Wireless temperature sensors → LoRaWAN gateway → Edge gateway (Python) → InfluxDB → Grafana dashboards + SMS/Email alerting via webhook integration.",
    stack: ["Python", "InfluxDB", "Grafana", "LoRaWAN", "IoT Sensors", "Alerting Webhooks"],
    category: "servers",
    featured: true,
  },
  {
    title: "Compiere ERP Customization & Reporting",
    description: "Extended Compiere ERP (Java/ZK on Oracle 19c) with custom accounting features and cross-departmental Power BI reporting.",
    problem: "Standard ERP lacked specific accounting workflows for multi-site pharmaceutical distribution and unified reporting across branches.",
    architecture: "Compiere ERP (Java/ZK) → Oracle 19c → Custom PL/SQL packages & Java extensions → Power BI gateway → Executive dashboards.",
    stack: ["Java", "ZK Framework", "Oracle 19c", "PL/SQL", "Power BI", "Compiere ERP"],
    category: "backend",
    featured: true,
  },
  {
    title: "Centralized Queue Management Platform",
    description: "Multi-branch queue management system for Sétif Municipality with real-time analytics and kiosk customization.",
    problem: "Citizen service centers across 15 branches lacked centralized queue management, analytics, and consistent ticketing experience.",
    architecture: "WinDev frontend → SQL Server backend → Real-time SignalR sync across branches → Central admin dashboard with cross-branch analytics.",
    stack: ["WinDev", "SQL Server", "SignalR", "Real-time Analytics"],
    category: "frontend",
    featured: true,
  },
  {
    title: "Biometric Access Control & Attendance System",
    description: "ZKTeco biometric integration for university access control and automated workforce attendance with payroll calculation.",
    problem: "Manual attendance tracking was unreliable; university needed secure biometric access control with automated payroll integration.",
    architecture: "ZKTeco terminals → TCP/IP → Python middleware → PostgreSQL → WinDev payroll application → Automated hours calculation.",
    stack: ["Python", "PostgreSQL", "WinDev", "ZKTeco SDK", "TCP/IP Networking"],
    category: "security",
    featured: true,
  },
  {
    title: "Flutter Warehouse & Retail Mobile Apps",
    description: "Cross-platform mobile apps for warehouse order preparation/dispatch and retail POS with inventory management.",
    problem: "Paper-based warehouse workflows caused errors; retail needed offline-capable POS with local SQLite sync.",
    architecture: "Flutter (iOS/Android) → REST APIs (PHP/Python/Spring Boot) → MySQL (warehouse) / SQLite (retail offline) → Background sync on connectivity.",
    stack: ["Flutter", "Dart", "Spring Boot", "PHP", "Python", "MySQL", "SQLite", "REST API"],
    category: "frontend",
    featured: false,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Networking & Security",
    icon: "shield",
    color: "rgb(var(--primary))",
    skills: [
      { name: "Cisco CCNAv7 (×3)", level: 90, description: "Enterprise Networking, Security & Automation; Switching, Routing & Wireless; Introduction to Networks" },
      { name: "Fortinet Firewalls", level: 85, description: "Site-to-site VPN, policy management, logging & monitoring" },
      { name: "VLANs & Inter-VLAN Routing", level: 90, description: "Network segmentation, trunking, layer 3 switching" },
      { name: "Site-to-Site VPN", level: 88, description: "IPsec tunnels, multi-branch connectivity" },
      { name: "Network Segmentation", level: 85, description: "Dual isolated networks (corporate/CCTV), DMZ design" },
      { name: "Managed Switches", level: 80, description: "Cisco, VLAN configuration, port security" },
      { name: "PRTG Network Monitoring", level: 85, description: "Infrastructure monitoring, alerting, bandwidth analysis" },
      { name: "Cybersecurity / Network Security", level: 80, description: "Threat detection, intrusion prevention, access control" },
      { name: "Dahua NVR/DVR Surveillance", level: 75, description: "IP camera management, recording, remote access" },
      { name: "ZKTeco Biometric Access Control", level: 75, description: "Fingerprint/face recognition, time attendance integration" },
      { name: "RFID Integration", level: 70, description: "Smart card entry/exit tracking systems" },
      { name: "Ajax / Teletakt Intrusion Alarms", level: 70, description: "Perimeter security, alarm monitoring" },
    ],
  },
  {
    name: "Servers, Linux & DevOps",
    icon: "server",
    color: "rgb(var(--emerald))",
    skills: [
      { name: "Windows Server / Active Directory", level: 90, description: "AD DS, Group Policy, DNS, DHCP, user/computer management" },
      { name: "VMware Virtualization", level: 85, description: "vSphere, ESXi, VM provisioning, snapshots, clustering" },
      { name: "Linux (Ubuntu Server)", level: 80, description: "Shell scripting, service management, hardening, automation" },
      { name: "Email System Administration", level: 75, description: "In-house mail server, anti-spam, backup/migration" },
      { name: "Backup & Recovery", level: 85, description: "Veeam, scheduled backups, DR testing, RPO/RTO planning" },
      { name: "Docker", level: 70, description: "Containerization, Docker Compose, multi-stage builds" },
      { name: "Git", level: 85, description: "Version control, branching strategies, CI/CD integration" },
      { name: "PRTG / Infrastructure Monitoring", level: 85, description: "Server health, network traffic, application monitoring" },
    ],
  },
  {
    name: "Backend & Databases",
    icon: "database",
    color: "rgb(var(--amber))",
    skills: [
      { name: "Oracle Database (11g, 19c)", level: 90, description: "PL/SQL, performance tuning, RAC, Data Guard, Compiere ERP" },
      { name: "Microsoft SQL Server", level: 85, description: "T-SQL, indexing, replication, Always On, WinDev integration" },
      { name: "PostgreSQL", level: 80, description: "Advanced queries, JSONB, partitioning, replication, Python/WinDev" },
      { name: "MySQL", level: 75, description: "InnoDB tuning, replication, Flutter app backend" },
      { name: "SQLite", level: 70, description: "Mobile/embedded databases, offline-first sync" },
      { name: "Java Spring Boot", level: 80, description: "REST APIs, JPA/Hibernate, security, microservices patterns" },
      { name: "Python", level: 85, description: "FastAPI/Flask, asyncio, data processing, hardware integration" },
      { name: "REST API Design", level: 85, description: "OpenAPI, authentication, rate limiting, versioning" },
      { name: "Compiere ERP (Java/ZK)", level: 80, description: "Custom modules, ZK UI, Oracle backend, accounting extensions" },
    ],
  },
  {
    name: "Frontend & Mobile Development",
    icon: "monitor",
    color: "#A855F7",
    skills: [
      { name: "React / TypeScript", level: 85, description: "Hooks, context, performance optimization, testing" },
      { name: "Flutter (Android/iOS)", level: 85, description: "Cross-platform apps, state management, native channels, CI/CD" },
      { name: "JavaScript / HTML / CSS", level: 90, description: "Modern ES6+, responsive design, animations, accessibility" },
      { name: "Spring Boot (Full-Stack)", level: 80, description: "Thymeleaf, REST controllers, security, Actuator" },
      { name: "WinDev", level: 80, description: "Desktop/client-server apps, HFSQL/SQL Server, reporting" },
      { name: "PHP", level: 70, description: "Laravel basics, API endpoints, legacy system integration" },
      { name: "C++", level: 65, description: "Systems programming, algorithms, embedded integration" },
      { name: "UI/UX for Technical Tools", level: 75, description: "Dashboards, admin panels, data-dense interfaces" },
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "CCNAv7: Enterprise Networking, Security & Automation",
    issuer: "Cisco Networking Academy, INSFP Sétif",
    date: "03/2025",
    credentialId: "Course Completion",
  },
  {
    name: "CCNAv7: Switching, Routing & Wireless Essentials",
    issuer: "Cisco Networking Academy, INSFP Sétif",
    date: "07/2024",
    credentialId: "Course Completion",
  },
  {
    name: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy, INSFP Sétif",
    date: "03/2024",
    credentialId: "Course Completion",
  },
  {
    name: "Master SQL - MySQL",
    issuer: "Academy Shiyar",
    date: "11/2022",
  },
  {
    name: "Cyber Security Attack Techniques (Kali Linux)",
    issuer: "Edraak",
    date: "12/2022",
  },
];

export const additionalTraining = [
  { name: "Building Websites Using WordPress", issuer: "Edraak", date: "11/2022" },
  { name: "Digital Advertising - Managing Paid Campaigns", issuer: "Edraak", date: "12/2022" },
  { name: "Smartphone & Tablet Repair & Maintenance (48h)", issuer: "El Khawarizmi Center", date: "03/2022" },
  { name: "English Language Training, Introductory Level A", issuer: "La Grande école de l'Informatique", date: "2017" },
];

export const education: Education[] = [
  {
    degree: "Master's Year 1 (completed), Network Administration and Security",
    institution: "University of Béjaïa",
    period: "2022 - 2023",
    location: "Béjaïa, Algeria",
  },
  {
    degree: "Licence (Bachelor's Degree), Computer Science - Information Systems",
    institution: "University of Mohamed Boudiaf",
    period: "2022",
    location: "M'sila, Algeria",
  },
  {
    degree: "Baccalaureate, Experimental Sciences",
    institution: "Algeria",
    period: "2018",
    location: "Algeria",
  },
];

export const languages = [
  { name: "Arabic", proficiency: "Native" },
  { name: "English", proficiency: "Professional working proficiency" },
  { name: "French", proficiency: "Basic working knowledge" },
];

export const terminalHeroLines = [
  { text: "Initializing systems...", type: "info" as const, delay: 200 },
  { text: "Loading NOC dashboard v2.4.1", type: "command" as const, speed: 20, delay: 300 },
  { text: "Establishing secure connection...", type: "info" as const, delay: 100 },
  { text: "[OK] TLS 1.3 handshake complete", type: "success" as const, delay: 200 },
  { text: "Authenticating user: boulaoudja-mohamed", type: "command" as const, delay: 200 },
  { text: "[OK] MFA verified | Role: IT Manager / Infra Lead", type: "success" as const, delay: 300 },
  { text: "Scanning infrastructure topology...", type: "info" as const, delay: 200 },
  { text: "[OK] 5× enterprise servers online", type: "success" as const, delay: 150 },
  { text: "[OK] Fortinet firewalls: ACTIVE (site-to-site VPN)", type: "success" as const, delay: 150 },
  { text: "[OK] Active Directory: 520+ identities synced", type: "success" as const, delay: 150 },
  { text: "[OK] Compiere ERP (Oracle 19c): 375 active sessions", type: "success" as const, delay: 150 },
  { text: "[OK] Power BI: 12 dashboards refreshing", type: "success" as const, delay: 150 },
  { text: "[OK] GPS fleet tracking: 94 vehicles monitored", type: "success" as const, delay: 150 },
  { text: "[OK] Cold-chain sensors: NOMINAL", type: "success" as const, delay: 150 },
  { text: "", type: "output" as const, delay: 100 },
  { text: "Core competencies loaded:", type: "info" as const, delay: 200 },
  { text: "  ▸ Networking & Security (CCNAv7 ×3)", type: "output" as const, speed: 10 },
  { text: "  ▸ Servers, Linux & DevOps (VMware, PRTG, AD)", type: "output" as const, speed: 10 },
  { text: "  ▸ Backend & Databases (Oracle, SQL Server, PostgreSQL)", type: "output" as const, speed: 10 },
  { text: "  ▸ Frontend & Mobile (React, Flutter, Spring Boot)", type: "output" as const, speed: 10 },
  { text: "", type: "output" as const, delay: 100 },
  { text: "Status: ALL SYSTEMS OPERATIONAL", type: "success" as const, delay: 300 },
  { text: "Ready for deployment.", type: "info" as const, delay: 200 },
];