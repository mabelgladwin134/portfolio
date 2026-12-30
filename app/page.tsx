import ContactForm from "./contact-form";

const linkedinUrl = "https://www.linkedin.com/in/mabel-amudhan/";
const githubUrl = "https://github.com/mabelgladwin134";

const aiProjects = [
  {
    number: "01",
    category: "CONTENT GENERATION",
    title: "RAG Blog Writer",
    description: "Generates keyword-focused blogs using an LLM and humanizes the content using a custom resource pool.",
    url: "https://humanized-blog-writer.vercel.app/"
  },
  {
    number: "02",
    category: "CONTENT STRATEGY",
    title: "Content Strategist",
    description: "Automates keyword research, competitor analysis and content-gap identification to generate SEO-driven content briefs.",
    url: "https://content-strategy-one.vercel.app/"
  },
  {
    number: "03",
    category: "SEO AUTOMATION",
    title: "AI SEO Agent",
    description: "Automates keyword research, SEO audits, content creation and performance tracking using AI agents and n8n.",
    url: "https://cliqover-marketing-automation.vercel.app/seo-automation"
  },
  {
    number: "04",
    category: "MARKETING INTELLIGENCE",
    title: "Marketing Intelligence",
    description: "Tracks emerging marketing trends and recommends relevant applications to improve existing marketing workflows.",
    url: null
  },
  {
    number: "05",
    category: "GO-TO-MARKET PLANNING",
    title: "GTM",
    titleLineTwo: "Builder",
    description: "Analyzes competitors, market opportunities and customer segments to generate tailored go-to-market strategies.",
    url: "https://cliqover-marketing-automation.vercel.app/gtm-builder"
  },
  {
    number: "06",
    category: "CRM & REVENUE OPERATIONS",
    title: "CRM",
    titleLineTwo: "Cliqs",
    description: "Designed to automate lead routing, SLA tracking, deal qualification, revenue management and upselling across markets.",
    url: "https://cliqover-marketing-automation.vercel.app/crm"
  }
];

const marketingWins = [
  { channel: "CONTENT MARKETING", result: "Landed multiple US clients", context: "Through strategic blog content." },
  { channel: "SEO", result: "Generated international enquiries", context: "Through organic search visibility." },
  { channel: "EMAIL MARKETING", result: "5 qualified leads", context: "From a single email campaign." },
  { channel: "PAID MEDIA", result: "$20K in conversion value", context: "Through targeted advertising." }
];

const technologyRows = [
  { capability: "AI & Marketing Automation", tools: "Claude, Excel, AI agent orchestration", application: "Workflow design & automation" },
  { capability: "CRM & Revenue Operations", tools: "HubSpot, Salesforce Marketing Cloud", application: "Lead scoring, routing & lifecycle" },
  { capability: "Campaign & Outreach", tools: "Apollo.io, Instantly, HeyReach, Sales Navigator", application: "Multichannel campaign execution" },
  { capability: "Sales Enablement", tools: "Playbooks, coaching, measurement", application: "Sales team effectiveness" },
  { capability: "GTM & Marketing Strategy", tools: "Segmentation, positioning, budgets", application: "Market growth & marketing ROI" },
  { capability: "Marketing Analytics", tools: "GA4, GTM, Search Console", application: "Attribution, dashboards & reporting" },
  { capability: "SEO, GEO & Content Operations", tools: "AEM, WordPress, backlink analytics", application: "Visibility & discoverability" },
  { capability: "Performance Marketing", tools: "Google Ads, LinkedIn Ads, Meta Ads (exposure)", application: "Creative analytics & A/B testing" }
];

const transformationRows = [
  { stage: "01 / Research", oldProcess: "Manual market and audience research", newProcess: "AI-assisted research, segmentation and ICP" },
  { stage: "02 / Strategy", oldProcess: "Manual campaign planning", newProcess: "Data-informed positioning, channels and funnel design" },
  { stage: "03 / Execution", oldProcess: "Repetitive tasks across disconnected tools", newProcess: "AI-powered workflows and campaign automation" },
  { stage: "04 / Collaboration", oldProcess: "Manual assignments and follow-ups", newProcess: "Automated task allocation and CRM routing" },
  { stage: "05 / Optimization", oldProcess: "Manual reporting and reactive decisions", newProcess: "AI-assisted analysis and human-led decisions" }
];

const transformationResults = [
  { value: "5×", label: "Faster Turnaround Time" },
  { value: "67%", label: "Improvement in Productivity" },
  { value: "5", label: "Qualified Leads from a Single Campaign" }
];

const capabilities = [
  "Marketing Strategy",
  "Marketing Operations",
  "GTM Planning",
  "Brand Positioning",
  "Product Marketing",
  "Market Segmentation",
  "ICP Development",
  "Campaign Management",
  "Budget Planning",
  "Demand Generation",
  "B2B Marketing",
  "Partner Marketing",
  "Stakeholder Management",
  "Team Leadership",
  "Sales Enablement",
  "SDR Management",
  "CRM Management",
  "Lead Routing",
  "Lead Generation",
  "Marketing Automation",
  "AI Workflow Automation",
  "Email Marketing",
  "LinkedIn Marketing",
  "Email Deliverability",
  "Funnel Analytics",
  "Campaign Reporting",
  "Conversion Tracking",
  "SEO",
  "Content Strategy",
  "Event Marketing",
  "Webinar Marketing",
  "Sales Collateral Development",
  "Marketing SOP Development"
];

const experience = [
  { company: "Atna.ai", dates: "Jul 2025 — Present", role: "Digital Sales Manager (Marketing & GTM)" },
  { company: "iSource ITES", dates: "Aug 2024 — Jul 2025", role: "Content Marketer" },
  { company: "ZedBee Technologies", dates: "Jan 2023 — Aug 2024", role: "Senior Associate, Marketing" },
  { company: "Cognizant", dates: "Sep 2022 — Jan 2023", role: "AEM Authoring" },
  { company: "Cube84", dates: "May 2021 — Sep 2022", role: "Junior Content Writer" },
  { company: "W3SQUAD", dates: "Sep 2020 — May 2021", role: "Digital Marketing Executive" }
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon-arrow"><path d="M4 12 12 4M5 4h7v7" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon-arrow"><path d="M2.5 8h10m-4-4 4 4-4 4" /></svg>
  );
}

export default function Home() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <a className="identity" href="#top" aria-label="Mabel Jemima A, home">
          <span className="identity-symbol">M<span>.</span></span>
          <span className="identity-name">MABEL JEMIMA A<small>MARKETING STRATEGY · OPERATIONS</small></span>
        </a>
        <ContactForm />
      </header>

      <main id="main">
        <nav className="journey-nav section-wrap" aria-label="Portfolio flow">
          <span className="journey-label">THE FLOW</span>
          <a href="#top"><b>01</b> HOME</a><i aria-hidden="true">→</i>
          <a href="#expertise-title"><b>02</b> SKILLS</a><i aria-hidden="true">→</i>
          <a href="#content-creation"><b>03</b> AI PROJECTS</a><i aria-hidden="true">→</i>
          <a href="#toolkit-title"><b>04</b> TOOLS</a><i aria-hidden="true">→</i>
          <a href="#how"><b>05</b> AI IN MARKETING</a><i aria-hidden="true">→</i>
        </nav>

        <section className="hero-v2" id="top" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy-v2">
              <p className="hero-kicker"><span className="availability"><i /><span className="sr-only">Status: </span>AVAILABLE FOR MANAGER-LEVEL OPPORTUNITIES</span><span>INDIA / DUBAI</span></p>
              <h1 id="hero-title">I turn marketing strategy into<br /><em>scalable, measurable</em> growth systems.</h1>
              <p className="hero-role">Marketing Strategy &amp; Operations <span>|</span> AI-Powered Marketing Automation</p>
              <p className="hero-description">An engineering professional with over 5 years of marketing experience, combining technical expertise with strategic thinking to translate complex technologies into meaningful brand value. I design AI-powered architectures that automate marketing workflows while leveraging my experience to guide strategic decisions. I am dedicated and dependable, take pride in my work, and seek to instill strong work ethics in others.</p>
              <div className="hero-buttons">
                <a className="button button-lime" href="#impact">Explore the work <ArrowIcon /></a>
                <a className="button button-quiet" href={linkedinUrl} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowIcon diagonal /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="expertise-section" aria-labelledby="expertise-title">
          <div className="section-wrap">
            <div className="expertise-heading"><p className="eyebrow">02 / SKILLS &amp; EXPERTISE</p><h2 id="expertise-title">Skills &amp; <em>Expertise.</em></h2></div>
            <ul className="expertise-list">{capabilities.map((skill) => <li key={skill}><span>{skill}</span></li>)}</ul>
          </div>
        </section>

        <section className="projects-section" id="content-creation" aria-labelledby="projects-title">
          <div className="section-wrap">
            <div className="projects-heading">
              <div><p className="eyebrow">03 / AI PROJECTS</p><h2 id="projects-title">AI that makes<br /><em>marketing work smarter.</em></h2></div>
              <p>Practical AI workflows that turn research, content and trend signals into useful marketing work.</p>
            </div>
            <div className="projects-grid">
              {aiProjects.map((project) => {
                const cardContent = (
                  <>
                    <div className="project-card-top"><span>{project.number}</span><span>{project.category}</span></div>
                    <h3>{project.titleLineTwo ? <>{project.title}<br />{project.titleLineTwo}</> : project.title}</h3>
                    <p>{project.description}</p>
                    {project.url && <span className="project-card-button">View Project <ArrowIcon diagonal /></span>}
                  </>
                );

                return project.url ? (
                  <a className="project-card" href={project.url} target="_blank" rel="noopener noreferrer" key={project.number}>
                    {cardContent}
                  </a>
                ) : (
                  <article className="project-card" key={project.number}>
                    {cardContent}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="toolkit-section section-wrap" aria-labelledby="toolkit-title">
          <div className="toolkit-heading">
            <div>
              <p className="eyebrow">04 / CAPABILITIES &amp; TECHNOLOGY</p>
              <h2 id="toolkit-title">Strategy-driven. Technology-powered.</h2>
              <p className="toolkit-subtitle">Marketing experience and areas of ongoing development.</p>
            </div>
          </div>
          <table className="toolkit-table">
            <thead><tr><th scope="col">Capability</th><th scope="col">Tools &amp; Focus Areas</th><th scope="col">Business Application</th></tr></thead>
            <tbody>{technologyRows.map((row) => <tr key={row.capability}><td>{row.capability}</td><td>{row.tools}</td><td>{row.application}</td></tr>)}</tbody>
          </table>
        </section>

        <section className="transformation-section" id="how" aria-labelledby="transformation-title">
          <div className="section-wrap">
            <div className="transformation-heading">
              <p className="eyebrow">05 / MARKETING TRANSFORMATION</p>
              <h2 id="transformation-title">Old process.<br /><em>New possibilities.</em></h2>
            </div>
            <div className="transformation-table-wrap">
              <table className="transformation-table">
                <thead><tr><th scope="col">Stage</th><th scope="col">Old Process</th><th scope="col">New Process</th></tr></thead>
                <tbody>{transformationRows.map((row) => <tr key={row.stage}><td>{row.stage}</td><td>{row.oldProcess}</td><td>{row.newProcess}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="transformation-results">
              <p className="eyebrow">THE RESULTS</p>
              <div className="transformation-result-grid">
                {transformationResults.map((result) => <article className="transformation-result" key={result.label}><strong>{result.value}</strong><span>{result.label}</span></article>)}
              </div>
            </div>
          </div>
        </section>

        <section className="results-section section-wrap" id="impact" aria-labelledby="impact-title">
          <div className="section-title-row"><div><p className="eyebrow">06 / MARKETING THAT GENERATED REVENUE</p><h2 id="impact-title">Performance with<br /><em>business impact.</em></h2></div><p className="section-note">I use AI and current market trends to move from insight to execution. Here are the outcomes shared across campaigns.</p></div>
          <div className="marketing-wins" aria-label="Marketing outcomes">
              {marketingWins.map((win, index) => (
                <article className="marketing-win" key={win.channel}>
                  <span className="win-number">0{index + 1}</span>
                  <div><span className="win-channel">{win.channel}</span><h3>{win.result}</h3><p>{win.context}</p></div>
                  <span className="win-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
          </div>
        </section>

        <section className="career-section section-wrap" id="experience" aria-labelledby="career-title">
          <div className="section-title-row"><div><p className="eyebrow">07 / CAREER &amp; EDUCATION</p><h2 id="career-title">Built across<br /><em>disciplines.</em></h2></div><p className="section-note">A path spanning digital marketing, content, web publishing and sales-led growth.</p></div>
          <div className="career-list">{experience.map((item, index) => <article className="career-row" key={item.company}><span className="career-number">0{index + 1}</span><span className="career-dates">{item.dates}</span><div><h3>{item.role}</h3><p>{item.company}</p></div><span className="career-arrow">↗</span></article>)}
            <article className="career-row education-row"><span className="career-number">EDU</span><span className="career-dates">2020</span><div><h3>M.Tech, Power System Engineering</h3><p>SRM Institute of Science and Technology</p></div><span className="career-arrow">↗</span></article>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-wrap">
            <div className="contact-meta"><span>THE NEXT CHAPTER</span><span>INDIA · DUBAI</span></div>
            <div className="contact-main"><p className="eyebrow">OPEN TO MANAGER-LEVEL OPPORTUNITIES</p><h2 id="contact-title">Let&apos;s make<br /><em>growth work.</em></h2><p>If you&apos;re building a sharper marketing engine in India or Dubai, I&apos;d love to connect.</p><a className="button button-lime" href={linkedinUrl} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowIcon diagonal /></a></div>
            <div className="contact-links"><a href={linkedinUrl} target="_blank" rel="noreferrer">LINKEDIN <ArrowIcon diagonal /></a><a href={githubUrl} target="_blank" rel="noreferrer">GITHUB <ArrowIcon diagonal /></a></div>
            <div className="contact-orbit" aria-hidden="true"><span>M</span></div>
          </div>
        </section>
      </main>

      <footer className="footer-v2"><a className="identity" href="#top"><span className="identity-symbol">M<span>.</span></span><span className="identity-name">MABEL JEMIMA A<small>MARKETING STRATEGY · OPERATIONS</small></span></a><span>Strategy with systems thinking.</span><a href="#top">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} MABEL JEMIMA A</span></footer>
    </div>
  );
}
