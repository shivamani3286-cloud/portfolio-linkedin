import { useEffect, useRef, useState } from 'react';
import './App.css';
import profilePhoto from './assets/profile.png';

/* ---------------------------------------------------------
   Data
--------------------------------------------------------- */

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const STATS = [
  { value: '7', label: 'projects shipped' },
  { value: '20+', label: 'AWS services used' },
  { value: '2', label: 'hackathons cleared' },
  { value: '1', label: 'AWS certification' },
];

const PIPELINE_STAGES = [
  { id: 'code', label: 'Code', sub: 'git push' },
  { id: 'jenkins', label: 'Jenkins', sub: 'build & test' },
  { id: 'docker', label: 'Docker', sub: 'image build' },
  { id: 'ecr', label: 'ECR', sub: 'registry push' },
  { id: 'k8s', label: 'kubectl', sub: 'apply' },
  { id: 'live', label: 'Live', sub: 'running' },
];

const SKILLS = [
  {
    title: 'Cloud & IaC',
    icon: 'cloud',
    items: ['AWS (EC2, VPC, RDS, S3, Lambda, IAM)', 'CloudFront, Route 53, ACM, WAF', 'Terraform', 'Terragrunt'],
  },
  {
    title: 'Containers & Orchestration',
    icon: 'container',
    items: ['Docker', 'Kubernetes (kubeadm, Flannel CNI)', 'Jenkins CI/CD'],
  },
  {
    title: 'Observability',
    icon: 'pulse',
    items: ['Prometheus', 'Grafana', 'Node Exporter', 'Alertmanager', 'PagerDuty'],
  },
  {
    title: 'Systems',
    icon: 'server',
    items: ['Linux administration', 'Nginx', 'Bash', 'Python'],
  },
];

const PROJECTS = [
  {
    name: 'BookShelf Pro',
    tag: 'Full-stack deployment',
    summary: 'Node.js/React app on EC2 with a Jenkins pipeline handling build and deploy end to end.',
    detail:
      'PM2 keeps the Node process alive behind an Nginx reverse proxy, with RDS MySQL as the data layer. Used as the reference app for testing Docker and Terragrunt workflows before rolling them out elsewhere.',
    stack: ['Node.js', 'React', 'MySQL (RDS)', 'EC2', 'Nginx', 'Jenkins'],
  },
  {
    name: '3-Tier eCommerce on AWS',
    tag: 'Production architecture',
    summary: 'Multi-AZ, auto-scaling architecture defined entirely in Terraform.',
    detail:
      'ALB and NLB in front of an auto-scaling EC2 tier, RDS MySQL in a private subnet, CloudFront and WAF at the edge, ACM-issued HTTPS, and a bastion host for controlled access. A CloudWatch → EventBridge → Lambda → S3/Glacier pipeline handles log archival. Documented in an 8-page architecture writeup.',
    stack: ['Terraform', 'Flask', 'RDS', 'ALB/NLB', 'CloudFront', 'WAF', 'Auto Scaling'],
  },
  {
    name: 'Two-Node Kubernetes Cluster',
    tag: 'Hands-on orchestration',
    summary: 'Cluster bootstrapped from scratch with kubeadm, not a managed control plane.',
    detail:
      'Built on Ubuntu 22.04 EC2 instances with Flannel as the CNI. The point was understanding what EKS abstracts away — control plane init, node joins, and pod networking, done manually first.',
    stack: ['kubeadm', 'EC2', 'Flannel CNI', 'Ubuntu 22.04'],
  },
  {
    name: 'Monitoring Stack',
    tag: 'Observability',
    summary: 'Prometheus and Grafana deployed via Terraform, alerting wired into PagerDuty.',
    detail:
      'Node Exporter feeds metrics into Prometheus, visualized in Grafana dashboards, with Alertmanager routing incidents to PagerDuty. The whole stack is provisioned through Docker Compose on EC2 and stood up by Terraform.',
    stack: ['Terraform', 'Prometheus', 'Grafana', 'Docker Compose', 'PagerDuty'],
  },
  {
    name: 'Terragrunt Multi-Environment Setup',
    tag: 'Infrastructure hygiene',
    summary: 'Replaced sprawling .tfvars files with structured, DRY environment configs.',
    detail:
      'dev and prod VPC environments in ap-south-1, backed by S3 remote state and DynamoDB locking, cutting duplicated Terraform code across environments.',
    stack: ['Terragrunt', 'Terraform', 'S3', 'DynamoDB'],
  },
  {
    name: 'ARIA — Multi-Agent Assistant',
    tag: 'Gen AI Academy APAC Hackathon',
    summary: 'A multi-agent productivity assistant coordinating tasks through the Claude API.',
    detail:
      'FastAPI service layer behind a Streamlit front end, with SQLite for state. Built in a compressed hackathon timeline, prioritizing a working end-to-end flow over polish.',
    stack: ['FastAPI', 'Streamlit', 'SQLite', 'Claude API'],
  },
  {
    name: 'Support Ticket Triage (RL)',
    tag: 'Meta x Scaler PyTorch OpenEnv Hackathon',
    summary: 'A reinforcement learning environment for automated ticket triage.',
    detail:
      'Cleared Phase 2 validation on the 17th submission — the project that taught me iteration matters more than getting it right the first time.',
    stack: ['PyTorch', 'OpenEnv'],
  },
];

const CONTACT_LINKS = [
  { key: 'Email', value: 'shivamani3286@gmail.com', href: 'mailto:shivamani3286@gmail.com', icon: 'mail' },
  { key: 'GitHub', value: 'github.com/shivamani3286-cloud', href: 'https://github.com/shivamani3286-cloud', icon: 'github' },
  { key: 'LinkedIn', value: 'linkedin.com/in/krishnakanthula-shivamani', href: 'https://linkedin.com/in/krishnakanthula-shivamani', icon: 'linkedin' },
];

const ROTATING_WORDS = ['AWS.', 'Docker.', 'Kubernetes.', 'Terraform.', 'Jenkins.'];

/* ---------------------------------------------------------
   Small building blocks
--------------------------------------------------------- */

function Icon({ name }) {
  switch (name) {
    case 'cloud':
      return (
        <svg viewBox="0 0 48 48" className="skill-icon">
          <path d="M14 34a9 9 0 1 1 1.6-17.86A11 11 0 0 1 37 20.5 7.5 7.5 0 0 1 35.5 34H14z" />
        </svg>
      );
    case 'container':
      return (
        <svg viewBox="0 0 48 48" className="skill-icon">
          <rect x="8" y="12" width="14" height="12" rx="1.5" />
          <rect x="26" y="12" width="14" height="12" rx="1.5" />
          <rect x="8" y="26" width="14" height="12" rx="1.5" />
          <rect x="26" y="26" width="14" height="12" rx="1.5" />
        </svg>
      );
    case 'pulse':
      return (
        <svg viewBox="0 0 48 48" className="skill-icon">
          <path d="M6 24h8l4-12 8 20 4-14 3 6h9" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'server':
      return (
        <svg viewBox="0 0 48 48" className="skill-icon">
          <rect x="8" y="10" width="32" height="10" rx="2" />
          <rect x="8" y="24" width="32" height="10" rx="2" />
          <circle cx="14" cy="15" r="1.6" className="icon-dot" />
          <circle cx="14" cy="29" r="1.6" className="icon-dot" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" className="contact-icon">
          <rect x="3" y="5" width="18" height="14" rx="2" fill="none" strokeWidth="1.6" />
          <path d="M4 7l8 6 8-6" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="contact-icon">
          <path
            d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2z"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="contact-icon">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="none" strokeWidth="1.6" />
          <path d="M7.5 10v6.5M7.5 7.6v.02M11.5 16.5V13c0-1.4 1-2.3 2.2-2.3s2 .9 2 2.3v3.5" fill="none" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`${className} reveal ${visible ? 'reveal-in' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------
   Rotating word — cycles through the stack in the headline
--------------------------------------------------------- */

function RotatingWord() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((i) => (i + 1) % ROTATING_WORDS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="rotating-word-wrap">
      <span key={idx} className="rotating-word">
        {ROTATING_WORDS[idx]}
      </span>
    </span>
  );
}

/* ---------------------------------------------------------
   Pipeline diagram — the signature element
--------------------------------------------------------- */

function PipelineDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((i) => (i + 1) % PIPELINE_STAGES.length);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pipeline">
      <div className="pipeline-track">
        <div
          className="pipeline-progress"
          style={{ width: `${(activeIdx / (PIPELINE_STAGES.length - 1)) * 100}%` }}
        />
        {PIPELINE_STAGES.map((stage, i) => (
          <div className="pipeline-stage" key={stage.id}>
            <div className={`pipeline-node ${i <= activeIdx ? 'lit' : ''} ${i === activeIdx ? 'current' : ''}`}>
              <span className="pipeline-node-inner" />
            </div>
            <div className="pipeline-labels">
              <span className={`pipeline-label ${i <= activeIdx ? 'lit' : ''}`}>{stage.label}</span>
              <span className="pipeline-sub">{stage.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Sections
--------------------------------------------------------- */

function Nav({ active }) {
  return (
    <nav className="topnav">
      <a href="#hero" className="brand">
        <img src={profilePhoto} alt="Krishnakanthula Shivamani" className="brand-avatar" />
        KS<span className="brand-dot">.</span>
      </a>
      <div className="topnav-links">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
            {n.label}
          </a>
        ))}
      </div>
      <a className="nav-cta" href="#contact">
        Let&rsquo;s talk
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <header id="hero" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-top">
        <div className="hero-copy">
          <Reveal as="p" className="eyebrow">
            Cloud &amp; DevOps Engineer · Hyderabad, India
          </Reveal>
          <Reveal as="h1" className="hero-title" delay={80}>
            Infrastructure built to run on
            <span className="hero-highlight">
              {' '}
              <RotatingWord />
            </span>
          </Reveal>
          <Reveal as="p" className="hero-sub" delay={160}>
            Self-taught and AWS-certified — I design systems with load-bearing pieces first,
            redundancy built in, and nothing decorative that isn&rsquo;t earning its place.
          </Reveal>
          <Reveal as="div" className="hero-actions" delay={240}>
            <a className="btn btn-primary" href="#projects">
              View projects
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </Reveal>
          <Reveal as="div" className="status-pill" delay={300}>
            <span className="status-dot" />
            Open to CloudOps &amp; DevOps opportunities
          </Reveal>
        </div>
        <Reveal as="div" className="hero-photo-wrap" delay={120}>
          <div className="hero-photo-ring">
            <img src={profilePhoto} alt="Krishnakanthula Shivamani" className="hero-photo" />
          </div>
        </Reveal>
      </div>

      <Reveal as="div" delay={320} className="pipeline-wrap" id="pipeline">
        <p className="pipeline-caption">my actual deploy pipeline</p>
        <PipelineDiagram />
      </Reveal>
    </header>
  );
}

function StatsBar() {
  return (
    <Reveal as="section" className="stats-bar" aria-label="Highlights">
      {STATS.map((s) => (
        <div className="stat" key={s.label}>
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </Reveal>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <Reveal as="span" className="section-eyebrow">
        01 · About
      </Reveal>
      <Reveal as="h2" className="section-title" delay={60}>
        Self-taught, and built to prove it.
      </Reveal>
      <Reveal as="p" className="section-body" delay={120}>
        I taught myself AWS, Terraform, and Kubernetes from the ground up — no bootcamp, just
        documentation, runbooks, and projects pushed until they held up under real conditions.
        Two hackathons and a handful of production-shaped builds later, from a hand-built
        Kubernetes cluster to a fully Terraformed 3-tier AWS architecture, that approach has
        held up too.
      </Reveal>
      <Reveal as="div" className="about-badges" delay={200}>
        <span className="badge">AWS Certified Cloud Practitioner</span>
        <span className="badge">B.Tech, Srinivasa Ramanujan Institute of Technology · 2026</span>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal as="span" className="section-eyebrow">
        02 · Skills
      </Reveal>
      <Reveal as="h2" className="section-title" delay={60}>
        The toolkit, honestly labeled.
      </Reveal>
      <div className="skills-grid">
        {SKILLS.map((s, i) => (
          <Reveal as="div" className="skill-card" delay={i * 80} key={s.title}>
            <Icon name={s.icon} />
            <h3>{s.title}</h3>
            <ul>
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal as="article" className={`project-card ${open ? 'open' : ''}`} delay={(index % 3) * 90}>
      <div className="project-card-top">
        <span className="project-tag">{project.tag}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
      </div>
      <button className="project-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'Show less' : 'Read more'}
        <span className={`chevron ${open ? 'up' : ''}`}>⌄</span>
      </button>
      {open && (
        <div className="project-card-detail">
          <p>{project.detail}</p>
          <div className="stack-row">
            {project.stack.map((s) => (
              <span className="stack-chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal as="span" className="section-eyebrow">
        03 · Projects
      </Reveal>
      <Reveal as="h2" className="section-title" delay={60}>
        Shipped, deployed, and mostly still running.
      </Reveal>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <ProjectCard project={p} index={i} key={p.name} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <Reveal as="span" className="section-eyebrow">
        04 · Contact
      </Reveal>
      <Reveal as="h2" className="section-title" delay={60}>
        Open to entry-level CloudOps &amp; DevOps roles.
      </Reveal>
      <Reveal as="p" className="section-body" delay={120}>
        If you're hiring for a team that values people who learn infrastructure by building and
        breaking it, I'd like to talk.
      </Reveal>
      <div className="contact-grid">
        {CONTACT_LINKS.map((c, i) => (
          <Reveal
            as="a"
            className="contact-card"
            href={c.href}
            target={c.icon === 'mail' ? undefined : '_blank'}
            rel="noopener noreferrer"
            delay={i * 80}
            key={c.key}
          >
            <Icon name={c.icon} />
            <div>
              <span className="contact-key">{c.key}</span>
              <span className="contact-value">{c.value}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   App
--------------------------------------------------------- */

export default function App() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <Nav active={active} />
      <Hero />
      <StatsBar />
      <main>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>Krishnakanthula Shivamani · built with React · deployed on GitHub Pages</span>
      </footer>
    </div>
  );
}