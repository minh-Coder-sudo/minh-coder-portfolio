import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const EMAIL_ADDRESS = "quangminh.softwareengineer@gmail.com";

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const EMAIL_SERVICE = {
  serviceId: "primary_service",
  templateId: "template_vf462uw",
  publicKey: "RBAMasf54yLBqRsrE",
};

const projects = [
  {
    slug: "heartsync-mobile",
    name: "HeartSync Mobile",
    type: "Mobile dating application",
    period: "In progress",
    summary: "An Android-first dating application with discovery, mutual matching, realtime chat, voice and video calling, plus AI-assisted profile support.",
    includes: ["Swipe & match flow", "Realtime chat", "Voice & video calls"],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "LiveKit"],
    accent: "rose",
    repoUrl: "https://github.com/nhocbinhbo99/HeartSync-Mobile.git",
    images: [
      { src: "/projects/heartsync-match.webp", alt: "HeartSync mutual match screen", width: 858, height: 1908, caption: "Mutual match moment" },
      { src: "/projects/heartsync-chat.webp", alt: "HeartSync realtime chat screen", width: 858, height: 1908, caption: "Realtime conversation" },
      { src: "/projects/heartsync-discover.webp", alt: "HeartSync discovery screen showing a profile card in Ho Chi Minh City", width: 310, height: 690, caption: "Discover people nearby" },
    ],
  },
  {
    slug: "thunderfood",
    name: "ThunderFood",
    type: "Full-stack food ordering platform",
    period: "In progress",
    summary: "An online food ordering platform with customer discovery, ordering flows, restaurant onboarding, and role-based accounts.",
    includes: ["Restaurant discovery", "Order flow", "Restaurant onboarding"],
    stack: ["React", "Vite", "Spring Boot", "Java", "MariaDB"],
    accent: "sun",
    repoUrl: "https://github.com/haobodoi/ThunderFood_WWW.git",
    images: [
      { src: "/projects/thunderfood-customer.webp", alt: "ThunderFood customer restaurant discovery page", width: 1280, height: 728, caption: "Customer restaurant discovery" },
      { src: "/projects/thunderfood-home.webp", alt: "ThunderFood food discovery home page", width: 1280, height: 738, caption: "Food discovery home" },
      { src: "/projects/thunderfood-menu.webp", alt: "ThunderFood restaurant menu with virtual assistant", width: 1280, height: 699, caption: "Menu ordering and AI assistant" },
    ],
  },
  {
    slug: "teamongo",
    name: "TeaMongo",
    type: "Full-stack web application",
    period: "February to May 2026",
    summary: "A tea sales management platform with authentication, payments, email support, and static file serving.",
    includes: ["Account flows", "Payment flow", "Email support"],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    accent: "blue",
    liveUrl: "https://tea-mongo.onrender.com",
    repoUrl: "https://github.com/minh-Coder-sudo/QuanLyQuanTraSua.git",
    images: [
      { src: "/projects/tea-mango.webp", alt: "TeaMongo application dashboard", width: 1280, height: 694, caption: "TeaMongo dashboard" },
      { src: "/projects/tea-mango-story.webp", alt: "TeaMongo story page", width: 1280, height: 692, caption: "Story page" },
      { src: "/projects/tea-mango-news.webp", alt: "TeaMongo news page", width: 1280, height: 686, caption: "News page" },
    ],
  },
  {
    slug: "louis-hotel",
    name: "Louis Hotel",
    type: "Desktop application",
    period: "August to December 2025",
    summary: "A hotel room and service management application built with an MVC architecture and stored procedures.",
    includes: ["Room management", "Service management", "SQL stored procedures"],
    stack: ["JavaFX", "FXML", "SQL Server", "JDBC"],
    accent: "mint",
    repoUrl: "https://github.com/nvhbmt/louis-hotel-management.git",
    images: [
      { src: "/projects/louis-hotel.webp", alt: "Louis Hotel application dashboard", width: 1280, height: 800, caption: "Hotel dashboard" },
      { src: "/projects/louis-rooms.webp", alt: "Louis Hotel room management screen", width: 1280, height: 800, caption: "Room management" },
      { src: "/projects/louis-services.webp", alt: "Louis Hotel service management screen", width: 1280, height: 800, caption: "Service management" },
    ],
  },
  {
    slug: "starguardian-system",
    name: "StarGuardian System",
    type: "Desktop application",
    period: "February to May 2026",
    summary: "A restaurant reservation and payment system designed around a client-server architecture.",
    includes: ["Reservation workflow", "Payment workflow", "Client-server communication"],
    stack: ["Java Swing", "Hibernate", "MariaDB", "TCP/UDP"],
    accent: "lavender",
    repoUrl: "https://github.com/quochuybt/QuanLyDatBanNhaHang.git",
    images: [
      { src: "/projects/starguardian.webp", alt: "StarGuardian restaurant management dashboard", width: 1280, height: 800, caption: "Main workspace" },
      { src: "/projects/starguardian-menu.webp", alt: "StarGuardian menu management screen", width: 1280, height: 810, caption: "Menu management" },
      { src: "/projects/starguardian-tables.webp", alt: "StarGuardian table reservation screen", width: 1280, height: 800, caption: "Table reservations" },
    ],
  },
];

const skillGroups = [
  { name: "Frontend", tools: ["React", "React Native", "Expo", "TypeScript", "JavaScript", "HTML5", "CSS3"], note: "Interfaces that stay clear from desktop to mobile." },
  { name: "Backend", tools: ["Node.js", "Express", "Spring Boot", "Java", "REST APIs", "LiveKit"], note: "Application logic, realtime communication, and practical service integrations." },
  { name: "Data", tools: ["Supabase", "MongoDB", "MySQL", "MariaDB", "SQL Server"], note: "Cloud, relational, and document data services used across project work." },
  { name: "Workflow", tools: ["Vite", "Git", "GitHub", "Maven", "Postman", "VS Code"], note: "Tools used to build, test, and share work with a team." },
];

function ArrowIcon() {
  return <svg aria-hidden="true" className="icon icon-arrow" viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5" /></svg>;
}

function ExternalIcon() {
  return <svg aria-hidden="true" className="icon" viewBox="0 0 20 20"><path d="M8 4h8v8M16 4 7 13M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" /></svg>;
}

function CloseIcon() {
  return <svg aria-hidden="true" className="icon" viewBox="0 0 20 20"><path d="m5 5 10 10M15 5 5 15" /></svg>;
}

function CopyIcon() {
  return <svg aria-hidden="true" className="icon" viewBox="0 0 20 20"><rect x="7" y="6" width="9" height="10" rx="1" /><path d="M13 6V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2" /></svg>;
}

function MenuIcon({ open }) {
  return <svg aria-hidden="true" className="icon menu-icon" viewBox="0 0 20 20">{open ? <path d="m5 5 10 10M15 5 5 15" /> : <path d="M3 5h14M3 10h14M3 15h14" />}</svg>;
}

function Logo() {
  return <a className="brand" href="#top" aria-label="Go to the top of Dang Quang Minh’s portfolio"><span aria-hidden="true">MQ</span><span className="brand-dot" aria-hidden="true">.</span></a>;
}

function ExternalLink({ href, children, className = "text-link" }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children} <ExternalIcon /></a>;
}

function GitHubIcon() {
  return <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.477 2 2 6.588 2 12.25c0 4.53 2.865 8.372 6.839 9.728.5.095.683-.224.683-.5 0-.247-.009-.902-.014-1.77-2.782.62-3.369-1.374-3.369-1.374-.455-1.185-1.11-1.5-1.11-1.5-.907-.64.068-.627.068-.627 1.002.072 1.529 1.055 1.529 1.055.89 1.564 2.336 1.112 2.906.85.09-.662.348-1.112.634-1.368-2.22-.26-4.556-1.14-4.556-5.074 0-1.121.39-2.037 1.03-2.755-.103-.261-.446-1.31.098-2.73 0 0 .84-.276 2.75 1.052A9.33 9.33 0 0 1 12 6.83c.85.004 1.706.118 2.506.347 1.91-1.328 2.748-1.052 2.748-1.052.545 1.42.202 2.469.1 2.73.64.718 1.028 1.634 1.028 2.755 0 3.944-2.34 4.81-4.567 5.066.358.32.678.952.678 1.919 0 1.385-.013 2.504-.013 2.844 0 .278.18.6.688.498C19.14 20.618 22 16.778 22 12.25 22 6.588 17.523 2 12 2Z" /></svg>;
}

function LinkedInIcon() {
  return <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M6.94 8.5H3.56V19h3.38V8.5ZM5.25 3C4.17 3 3.3 3.88 3.3 4.96c0 1.08.87 1.96 1.95 1.96S7.2 6.04 7.2 4.96A1.95 1.95 0 0 0 5.25 3ZM20.7 12.98c0-3.16-1.68-4.63-3.93-4.63-1.81 0-2.62 1-3.07 1.7V8.5h-3.38V19h3.38v-5.2c0-1.37.26-2.7 1.96-2.7 1.67 0 1.69 1.57 1.69 2.79V19h3.35v-6.02Z" /></svg>;
}

function FacebookIcon() {
  return <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24"><path fill="currentColor" d="M13.7 21v-8h2.68l.4-3.12H13.7V7.9c0-.9.25-1.52 1.56-1.52h1.66V3.59c-.29-.04-1.27-.12-2.42-.12-2.4 0-4.04 1.47-4.04 4.17v2.24H7.75V13h2.71v8h3.24Z" /></svg>;
}

function PhoneIcon() {
  return <svg aria-hidden="true" className="social-icon" viewBox="0 0 24 24"><path d="M7.1 3.6 4.9 5.1c-.75.5-1.06 1.45-.75 2.3 1.92 5.42 6.2 9.7 11.62 11.62.85.3 1.8 0 2.3-.75l1.5-2.2a1.75 1.75 0 0 0-.2-2.23l-2.15-2.15a1.75 1.75 0 0 0-2.2-.22l-1.18.88a13.1 13.1 0 0 1-2.2-2.2l.88-1.18a1.75 1.75 0 0 0-.22-2.2L9.33 3.8a1.75 1.75 0 0 0-2.23-.2Z" /></svg>;
}

function SocialIconLink({ href, label, variant, children, external = false }) {
  return <a className={`social-icon-link social-icon-link-${variant}`} href={href} aria-label={label} data-tooltip={label} title={label} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
}

function ProjectCard({ project, priority, onOpen }) {
  const cover = project.images[0];

  return (
    <article className={`project-card project-card-${project.accent}`} data-reveal>
      <button className="project-image-button" type="button" onClick={() => onOpen(project)}>
        <img src={asset(cover.src)} alt={cover.alt} width={cover.width} height={cover.height} loading={priority ? "eager" : "lazy"} decoding="async" />
        <span className="image-button-label">View screens <ArrowIcon /></span>
      </button>
      <div className="project-body">
        <div className="project-meta"><span>{project.type}</span><span>{project.period}</span></div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="project-includes" aria-label={`${project.name} includes`}>
          {project.includes.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="tag-list" aria-label={`${project.name} technologies`}>
          {project.stack.map((tool) => <span key={tool}>{tool}</span>)}
        </div>
        <div className="project-actions">
          <button className="project-detail-button" type="button" onClick={() => onOpen(project)}>See project details <ArrowIcon /></button>
          {project.liveUrl ? <ExternalLink href={project.liveUrl}>Live site</ExternalLink> : null}
          <ExternalLink href={project.repoUrl}>Source code</ExternalLink>
        </div>
      </div>
    </article>
  );
}

function ProjectViewer({ project, onClose }) {
  const [imageIndex, setImageIndex] = useState(0);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const image = project.images[imageIndex];
  const showPrevious = () => setImageIndex((current) => (current - 1 + project.images.length) % project.images.length);
  const showNext = () => setImageIndex((current) => (current + 1) % project.images.length);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [onClose]);

  const trapFocus = (event) => {
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll('button:not([disabled]), a[href]');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  };

  return (
    <div className="viewer-backdrop" role="presentation">
      <section className="project-viewer" role="dialog" aria-modal="true" aria-labelledby="project-viewer-title" aria-describedby="project-viewer-description" onKeyDown={trapFocus}>
        <header className="viewer-header">
          <div><p className="section-kicker">Project preview</p><h2 id="project-viewer-title">{project.name}</h2><p id="project-viewer-description">{project.type} · {project.period}</p></div>
          <button ref={closeButtonRef} className="icon-button close-button" type="button" onClick={onClose} aria-label="Close project preview"><CloseIcon /></button>
        </header>
        <div className="viewer-image-wrap">
          <img src={asset(image.src)} alt={image.alt} width={image.width} height={image.height} />
          {project.images.length > 1 ? <div className="viewer-controls">
            <button type="button" className="round-button" onClick={showPrevious} aria-label="Show previous project screen"><span aria-hidden="true">←</span></button>
            <span aria-live="polite">{imageIndex + 1} of {project.images.length}</span>
            <button type="button" className="round-button" onClick={showNext} aria-label="Show next project screen"><span aria-hidden="true">→</span></button>
          </div> : null}
        </div>
        <div className="viewer-footer"><p>{image.caption}</p><div>{project.liveUrl ? <ExternalLink href={project.liveUrl}>Open live site</ExternalLink> : null}<ExternalLink href={project.repoUrl}>Open source code</ExternalLink></div></div>
      </section>
    </div>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [navOpen, setNavOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState({ type: "", text: "" });
  const [isSending, setIsSending] = useState(false);

  const updateUrlProject = (project) => {
    const url = new URL(window.location.href);
    if (project) url.searchParams.set("project", project.slug);
    else url.searchParams.delete("project");
    window.history.pushState({}, "", url);
  };
  const openProject = (project, syncUrl = true) => { setActiveProject(project); if (syncUrl) updateUrlProject(project); };
  const closeProject = () => { setActiveProject(null); updateUrlProject(null); };

  useEffect(() => {
    const openProjectFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setActiveProject(projects.find((project) => project.slug === slug) || null);
    };
    openProjectFromUrl();
    window.addEventListener("popstate", openProjectFromUrl);
    return () => window.removeEventListener("popstate", openProjectFromUrl);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    document.body.classList.add("reveal-ready");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-revealed"));
      return () => document.body.classList.remove("reveal-ready");
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.body.classList.remove("reveal-ready");
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch { setFormStatus({ type: "info", text: "Select the email address above to copy it." }); }
  };
  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };
  const validateForm = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Enter your name so Minh knows how to reply.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (form.message.trim().length < 12) nextErrors.message = "Add a little more detail so the message is useful.";
    return nextErrors;
  };
  const sendEmail = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormStatus({ type: "error", text: "Check the highlighted fields and try again." });
      window.requestAnimationFrame(() => document.querySelector("[aria-invalid='true']")?.focus());
      return;
    }
    setIsSending(true);
    setFormStatus({ type: "", text: "" });
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(EMAIL_SERVICE.serviceId, EMAIL_SERVICE.templateId, { name: form.name.trim(), email: form.email.trim(), message: form.message.trim(), title: `Portfolio message from ${form.name.trim()}` }, { publicKey: EMAIL_SERVICE.publicKey });
      setForm({ name: "", email: "", message: "" });
      setFormStatus({ type: "success", text: "Thanks — your message is on its way." });
    } catch { setFormStatus({ type: "error", text: "The form could not send your message. Email Minh directly at quangminh.softwareengineer@gmail.com." }); }
    finally { setIsSending(false); }
  };
  const closeNav = () => setNavOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <nav className="shell navigation" aria-label="Primary navigation">
          <Logo />
          <button className="menu-toggle" type="button" onClick={() => setNavOpen((open) => !open)} aria-expanded={navOpen} aria-controls="site-menu" aria-label={navOpen ? "Close navigation" : "Open navigation"}><MenuIcon open={navOpen} /></button>
          <div className={`nav-menu ${navOpen ? "is-open" : ""}`} id="site-menu"><a href="#work" onClick={closeNav}>Work</a><a href="#profile" onClick={closeNav}>Profile</a><a href="#skills" onClick={closeNav}>Stack</a><a href="#contact" onClick={closeNav}>Contact</a></div>
          <a className="nav-contact" href="#contact">Let’s talk <ArrowIcon /></a>
        </nav>
      </header>
      <main id="main-content">
        <section className="hero shell" id="top">
          <div className="hero-copy intro-sequence">
            <p className="availability"><span aria-hidden="true" /> Open to internship & fresher roles</p>
            <p className="section-kicker">Software developer based in Ho Chi Minh City</p>
            <h1>Building reliable digital products from a clear idea.</h1>
            <p className="hero-summary">I’m Dang Quang Minh, a software engineering student who builds web and desktop applications with Java and JavaScript.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">See selected work <ArrowIcon /></a><a className="button button-secondary" href="#contact">Request CV</a></div>
            <ul className="hero-details" aria-label="Profile highlights"><li>Ho Chi Minh City</li><li>Java & JavaScript</li><li>GPA 3.46 / 4.0</li></ul>
          </div>
          <figure className="hero-portrait intro-sequence portrait-sequence">
            <div className="portrait-frame"><img src={asset("/minh-profile.webp")} alt="Dang Quang Minh" width="720" height="720" fetchPriority="high" decoding="async" /></div>
            <figcaption><span>Dang Quang Minh</span><span>Software Engineering</span></figcaption><div className="portrait-stamp" aria-hidden="true">Code<br />with<br />care</div>
          </figure>
        </section>
        <section className="work-section section" id="work">
          <div className="shell"><div className="section-heading" data-reveal><div><p className="section-kicker">Selected work</p><h2>Projects that show how I build.</h2></div><p>Each project is linked to its code, screens, and a concise summary of what it includes.</p></div><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} priority={index === 0} onOpen={openProject} />)}</div></div>
        </section>
        <section className="profile-section section" id="profile">
          <div className="shell profile-grid"><div className="profile-intro" data-reveal><p className="section-kicker">Profile</p><h2>A practical foundation for product work.</h2><p>I study Software Engineering at Industrial University of Ho Chi Minh City. I enjoy translating requirements into useful flows, from data models and APIs to interfaces people can understand.</p><a className="text-link profile-contact" href="#contact">Start a conversation <ArrowIcon /></a></div><dl className="profile-facts" data-reveal><div><dt>Education</dt><dd>Software Engineering<br />Industrial University of Ho Chi Minh City</dd></div><div><dt>Study since</dt><dd>2023</dd></div><div><dt>English</dt><dd>TOEIC score 845</dd></div><div><dt>Availability</dt><dd>Internship & fresher opportunities</dd></div></dl></div>
        </section>
        <section className="skills-section section" id="skills"><div className="shell skills-layout"><div className="skills-heading" data-reveal><p className="section-kicker">Tools I use</p><h2>Technology with a place in the work.</h2></div><div className="skill-groups">{skillGroups.map((group) => <article className="skill-group" data-reveal key={group.name}><h3>{group.name}</h3><p>{group.note}</p><ul>{group.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></article>)}</div></div></section>
        <section className="contact-section section" id="contact"><div className="shell contact-layout"><div className="contact-copy" data-reveal><p className="section-kicker">Contact</p><h2>Let’s discuss the next opportunity.</h2><p>I’m open to software developer internship and fresher opportunities in Ho Chi Minh City, hybrid, or remote teams.</p><a className="contact-email" href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a><button className="copy-email" type="button" onClick={copyEmail}><CopyIcon /> {copied ? "Email copied" : "Copy email"}</button><div className="social-links" aria-label="Professional links"><SocialIconLink href="https://github.com/minh-Coder-sudo" label="Open GitHub profile" variant="github" external><GitHubIcon /></SocialIconLink><SocialIconLink href="https://www.linkedin.com/in/quang-minh-dang-754644387/" label="Open LinkedIn profile" variant="linkedin" external><LinkedInIcon /></SocialIconLink><SocialIconLink href="https://www.facebook.com/quang.minh.569495?locale=vi_VN" label="Open Facebook profile" variant="facebook" external><FacebookIcon /></SocialIconLink><SocialIconLink href="tel:+84919224071" label="Call +84 919 224 071" variant="phone"><PhoneIcon /></SocialIconLink></div></div>
          <form className="contact-form" data-reveal onSubmit={sendEmail} noValidate><div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={updateForm} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} placeholder="Nguyen Van A…" />{errors.name ? <p id="name-error" className="field-error">{errors.name}</p> : null}</div><div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck="false" value={form.email} onChange={updateForm} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} placeholder="you@company.com…" />{errors.email ? <p id="email-error" className="field-error">{errors.email}</p> : null}</div><div className="form-field"><label htmlFor="message">How can I help?</label><textarea id="message" name="message" rows="5" autoComplete="off" value={form.message} onChange={updateForm} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} placeholder="Tell Minh a little about the role or project…" />{errors.message ? <p id="message-error" className="field-error">{errors.message}</p> : null}</div><button className="button button-primary form-submit" type="submit" disabled={isSending}>{isSending ? "Sending…" : <>Send message <ArrowIcon /></>}</button>{formStatus.text ? <p className={`form-status ${formStatus.type}`} aria-live="polite">{formStatus.text}</p> : null}</form>
        </div></section>
      </main>
      <footer className="site-footer"><div className="shell footer-content"><span>© 2026 Dang Quang Minh</span><a href="#top">Back to top ↑</a></div></footer>
      {activeProject ? <ProjectViewer project={activeProject} onClose={closeProject} /> : null}
    </>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
