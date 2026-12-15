import { useEffect, useRef, useState } from 'react';
import './App.css';
import profilePhoto from './assets/profile.png';

const nav = ['About', 'Journey', 'Stack', 'Projects', 'Contact'];
const skills = [
  { name: 'AWS', group: 'Cloud', level: 'Hands-on', icon: '☁', color: 'orange' },
  { name: 'Linux', group: 'Systems', level: 'Hands-on', icon: '⌘', color: 'blue' },
  { name: 'Docker', group: 'Containers', level: 'Hands-on', icon: '▣', color: 'cyan' },
  { name: 'Kubernetes', group: 'Orchestration', level: 'Learning by building', icon: '⎈', color: 'blue' },
  { name: 'Jenkins', group: 'CI/CD', level: 'Hands-on', icon: '♜', color: 'red' },
  { name: 'Terraform', group: 'IaC', level: 'Hands-on', icon: '⌁', color: 'violet' },
  { name: 'Python', group: 'Automation', level: 'Foundations', icon: '🐍', color: 'yellow' },
  { name: 'GitHub Actions', group: 'CI/CD', level: 'Working knowledge', icon: '⑂', color: 'light' },
  { name: 'CloudWatch', group: 'Monitoring', level: 'Working knowledge', icon: '◉', color: 'orange' },
  { name: 'Azure & GCP', group: 'Cloud', level: 'Fundamentals', icon: '◇', color: 'blue' },
];
const projects = [
  { no: '01', name: 'AWS 3-Tier E-Commerce Architecture', type: 'CLOUD ARCHITECTURE', desc: 'A scalable application design using EC2, Application Load Balancer, private networking, RDS, S3 and CloudFront.', tags: ['AWS', 'VPC', 'EC2', 'ALB', 'RDS', 'S3', 'Terraform'], link: 'https://github.com/shivamani3286-cloud' },
  { no: '02', name: 'Docker Compose Full-Stack App', type: 'CONTAINERS', desc: 'Containerized application stack with service orchestration, environment configuration and health checks.', tags: ['Docker', 'Docker Compose', 'Node.js', 'MongoDB'], link: 'https://github.com/shivamani3286-cloud/docker-compose-fullstack-app' },
  { no: '03', name: 'AWS Terraform Network', type: 'INFRASTRUCTURE AS CODE', desc: 'Reusable infrastructure practice focused on provisioning AWS networking resources through Terraform.', tags: ['Terraform', 'AWS', 'VPC', 'Git'], link: 'https://github.com/shivamani3286-cloud/aws-terraform-basic-network' },
  { no: '04', name: 'Kubernetes Deployment Lab', type: 'ORCHESTRATION', desc: 'Hands-on Kubernetes practice deploying and updating containerized workloads with rolling deployment concepts.', tags: ['Kubernetes', 'EKS', 'Nginx', ' kubectl'], link: 'https://github.com/shivamani3286-cloud' },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.unobserve(node); }
    }, { threshold: 0.14, rootMargin: '0px 0px -45px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}
function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...props }) {
  const [ref, visible] = useReveal();
  return <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--delay': `${delay}ms` }} {...props}>{children}</Tag>;
}
function Header() {
  const [active, setActive] = useState('About');
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const current = [...nav].reverse().map((name) => ({ name, el: document.getElementById(name.toLowerCase()) })).find(x => x.el && x.el.getBoundingClientRect().top <= 150);
      if (current) setActive(current.name);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <><div className="scroll-progress" style={{ width: `${progress}%` }} /><header className="topbar"><a className="brand" href="#top"><span className="brand-mark">S<span>.</span></span><span>SHIVAMANI<span className="brand-sub">CLOUD / DEVOPS</span></span></a><nav>{nav.map(n => <a key={n} className={active === n ? 'active' : ''} href={`#${n.toLowerCase()}`}>{n}</a>)}</nav><a className="top-cta" href="#contact">Let's connect <span>↗</span></a></header></>;
}
function Pipeline() {
  const stages = ['GIT PUSH', 'JENKINS', 'DOCKER', 'ECR', 'KUBERNETES', 'LIVE'];
  return <div className="pipeline-scene"><div className="pipeline-head"><span className="live-dot"/> DEPLOYMENT WORKFLOW <span className="pipeline-status">AUTOMATION / READY</span></div><div className="pipeline-flow">{stages.map((s, i) => <div className="pipe-step" key={s} style={{ '--i': i }}><div className="pipe-node"><span>{['⑂','♜','▣','◈','⎈','↗'][i]}</span></div><b>{s}</b><small>{['Source','Build + test','Package','Store image','Roll out','Application'][i]}</small></div>)}</div><div className="pipeline-foot"><span>●</span> Continuous integration <i/> <span>●</span> Continuous delivery <i/> <span>●</span> Repeatable infrastructure</div></div>;
}
function Hero() {
  return <section id="top" className="hero"><div className="hero-grid"/><div className="hero-copy"><Reveal className="availability"><span className="live-dot"/> OPEN TO ENTRY-LEVEL CLOUD & DEVOPS ROLES</Reveal><Reveal as="h1" delay={90}>Building reliable<br/><em>cloud infrastructure.</em></Reveal><Reveal as="p" delay={170} className="hero-intro">I'm Krishnakanthula Shivamani — a Cloud & DevOps learner who turns infrastructure concepts into hands-on projects using AWS, Linux, Docker, Kubernetes and automation.</Reveal><Reveal className="hero-actions" delay={240}><a className="btn btn-primary" href="#projects">Explore my work <span>↘</span></a><a className="btn btn-secondary" href="mailto:shivamani3286@gmail.com">Contact me</a></Reveal><Reveal className="hero-meta" delay={300}><span>BASED IN INDIA</span><span>·</span><span>B.TECH · 2026</span><span>·</span><span>3-MONTH DEVOPS INTERNSHIP</span></Reveal></div><Reveal className="hero-visual" delay={180}><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><img src={profilePhoto} alt="Krishnakanthula Shivamani"/><span className="core-tag">CLOUD ENGINEERING</span></div><div className="float-chip chip-aws"><b>☁</b> AWS</div><div className="float-chip chip-python"><b>🐍</b> PYTHON</div><div className="float-chip chip-docker"><b>▣</b> DOCKER</div><div className="float-chip chip-k8s"><b>⎈</b> K8S</div><div className="visual-caption">LEARN <span>→</span> BUILD <span>→</span> AUTOMATE</div></Reveal><Reveal className="hero-pipeline" delay={350}><Pipeline/></Reveal><a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a></section>;
}
function About() {
  return <section id="about" className="section about-section"><Reveal className="section-kicker">01 / ABOUT ME</Reveal><div className="about-layout"><Reveal as="h2" className="section-heading">Curiosity turned<br/><em>into cloud skills.</em></Reveal><Reveal className="about-copy" delay={100}><p>I enjoy understanding how applications are built, deployed, monitored and kept reliable. My learning is project-driven: build it, troubleshoot it, document it, and improve it.</p><p>I completed my B.Tech in Civil Engineering in 2026 and transitioned my focus toward Cloud and DevOps through structured training, internships and practical labs.</p><div className="about-facts"><div><b>03</b><span>Months · Springer Capital<br/>Cloud & DevOps Internship</span></div><div><b>06</b><span>Months · AWS Academy /<br/>EduSkills Virtual Internship</span></div></div></Reveal></div></section>;
}
function Journey() {
  const items = [
    { date: '2026', title: 'Cloud & DevOps Intern', place: 'Springer Capital · 3 months', desc: 'Practical exposure to cloud and DevOps workflows, tooling and project-based implementation.' },
    { date: '2024', title: 'AWS Academy Cloud Virtual Internship', place: 'EduSkills / AICTE · 6 months', desc: 'Hands-on learning with EC2, S3, VPC, IAM and RDS, plus networking, security and cloud architecture fundamentals.' },
    { date: '2026', title: 'B.Tech — Civil Engineering', place: 'Srinivasa Ramanujan Institute of Technology', desc: 'Graduated in 2026; independently built technical skills and practical cloud projects alongside the career transition.' },
  ];
  return <section id="journey" className="section journey-section"><Reveal className="section-kicker">02 / THE JOURNEY</Reveal><Reveal as="h2" className="section-heading">Learning by doing.<br/><em>Progress with purpose.</em></Reveal><div className="timeline">{items.map((it, i) => <Reveal className="timeline-item" key={it.title} delay={i * 100}><div className="timeline-date">{it.date}</div><div className="timeline-marker"/><div className="timeline-content"><h3>{it.title}</h3><span>{it.place}</span><p>{it.desc}</p></div></Reveal>)}</div></section>;
}
function Stack() {
  return <section id="stack" className="section stack-section"><Reveal className="section-kicker">03 / TECHNOLOGY STACK</Reveal><div className="stack-heading-row"><Reveal as="h2" className="section-heading">Tools I use to<br/><em>make things work.</em></Reveal><Reveal className="stack-note" delay={100}>A practical toolkit, with experience levels kept honest. Scroll through the stack and explore the tools.</Reveal></div><div className="skill-cloud">{skills.map((s, i) => <Reveal className={`skill-tile ${s.color}`} key={s.name} delay={(i % 5) * 65}><span className="skill-icon">{s.icon}</span><span className="skill-info"><b>{s.name}</b><small>{s.group} · {s.level}</small></span><span className="skill-index">{String(i + 1).padStart(2, '0')}</span></Reveal>)}</div><Reveal className="python-lab"><div className="python-copy"><span className="mini-label">AUTOMATION CORNER</span><h3>Python for the<br/><em>everyday ops.</em></h3><p>Using scripting fundamentals to reduce repetitive work, handle files and automate simple operational tasks.</p><div className="python-tags"><span>Python basics</span><span>Bash</span><span>Linux CLI</span></div></div><div className="terminal"><div className="terminal-top"><span/><span/><span/><b>automation.py</b></div><div className="terminal-code"><p><i>01</i> <span className="code-purple">import</span> os</p><p><i>02</i> <span className="code-purple">from</span> pathlib <span className="code-purple">import</span> Path</p><p><i>03</i></p><p><i>04</i> <span className="code-blue">def</span> <span className="code-yellow">check_environment</span>():</p><p><i>05</i> &nbsp;&nbsp;project = Path(<span className="code-green">"./app"</span>)</p><p><i>06</i> &nbsp;&nbsp;<span className="code-purple">if</span> project.exists():</p><p><i>07</i> &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-blue">print</span>(<span className="code-green">"Ready to deploy 🚀"</span>)</p><p><i>08</i> &nbsp;&nbsp;<span className="code-purple">else</span>:</p><p><i>09</i> &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-blue">print</span>(<span className="code-green">"Check project path"</span>)</p><p><i>10</i></p><p className="terminal-result"><i>›</i> check_environment() <span>▌</span></p></div></div></Reveal></section>;
}
function Projects() {
  return <section id="projects" className="section projects-section"><Reveal className="section-kicker">04 / SELECTED PROJECTS</Reveal><div className="projects-title-row"><Reveal as="h2" className="section-heading">Built, tested,<br/><em>learned from.</em></Reveal><Reveal className="projects-note" delay={100}>A selection of hands-on cloud, infrastructure and container projects.</Reveal></div><div className="projects-grid">{projects.map((p, i) => <Reveal className="project-card" key={p.no} delay={(i % 2) * 100}><div className="project-topline"><span>{p.type}</span><span>{p.no} / 04</span></div><div className="project-art"><div className={`project-symbol symbol-${i}`}><span>{['☁','▣','⌁','⎈'][i]}</span></div><div className="art-grid"/></div><h3>{p.name}</h3><p>{p.desc}</p><div className="project-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div><a href={p.link} target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a></Reveal>)}</div></section>;
}
function Contact() {
  return <section id="contact" className="contact-section"><div className="contact-glow"/><Reveal className="section-kicker">05 / LET'S CONNECT</Reveal><Reveal as="h2" className="contact-heading">Ready to build<br/><em>something reliable?</em></Reveal><Reveal className="contact-copy" delay={100}>I'm looking for an opportunity to grow as a Cloud / DevOps Engineer, contribute to real systems and learn from an experienced team.</Reveal><Reveal className="contact-actions" delay={170}><a className="btn btn-primary" href="mailto:shivamani3286@gmail.com">Email me <span>↗</span></a><a className="btn btn-secondary" href="https://www.linkedin.com/in/krishnakanthula-shivamani" target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="btn btn-secondary" href="https://github.com/shivamani3286-cloud" target="_blank" rel="noreferrer">GitHub ↗</a></Reveal><footer><span>© 2026 KRISHNAKANTHULA SHIVAMANI</span><span>DESIGNED TO BUILD · POWERED BY CURIOSITY</span><a href="#top">BACK TO TOP ↑</a></footer></section>;
}
export default function App() {
  return <div className="app"><Header/><main><Hero/><About/><Journey/><Stack/><Projects/><Contact/></main></div>;
}
