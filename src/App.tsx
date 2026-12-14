import { useState } from "react";
import {
  ArrowUpRight, ArrowLeft, Sparkles, Command, Menu, X, Sun, Moon,
  MessageSquare, Bot, Code2, Image, GraduationCap, Store, Workflow,
  ShieldCheck, Globe2, Play, Check, Layers3,
  Mic2, FileText, Search, WandSparkles, Boxes
} from "lucide-react";

type Language = "ar" | "en";
type Theme = "dark" | "light";

const copy = {
  ar: {
    nav: ["المنصة", "الإمكانيات", "الأسعار", "عن FUTRON"],
    signIn: "تسجيل الدخول", start: "ابدأ مجاناً",
    eyebrow: "منصة المستقبل — إصدار تجريبي",
    titleA: "كل أدوات", titleB: "المستقبل.", titleC: "في مساحة واحدة.",
    subtitle: "من الذكاء الاصطناعي إلى صناعة التطبيقات والإبداع والتعلّم. مساحة عمل واحدة تجمع أفكارك وأدواتك وتحوّلها إلى إنجاز.",
    explore: "اكتشف المنصة", seeHow: "شاهد كيف تعمل",
    trusted: "مساحة واحدة. احتمالات بلا حدود.",
    stat1: "مساحة موحدة", stat2: "ذكاء اصطناعي", stat3: "لغات متعددة",
    sectionTag: "منظومة FUTRON", sectionTitle: "ليس مجرد أداة أخرى.",
    sectionDesc: "كل ما تحتاجه للتفكير، البناء، التعلّم، وصناعة شيء جديد — مترابط في تجربة واحدة.",
    modules: [
      ["مركز الذكاء الاصطناعي", "محادثات ذكية ووكلاء يساعدونك في البحث والتخطيط وإنجاز المهام.", "استكشف الذكاء الاصطناعي", "chat"],
      ["استوديو التطوير", "ابنِ مواقع وتطبيقات، واكتب واختبر الكود داخل مساحة عمل واحدة.", "ابدأ البناء", "code"],
      ["استوديو الإبداع", "حوّل أفكارك إلى صور ومحتوى وتجارب إبداعية.", "أطلق إبداعك", "creative"],
      ["الأكاديمية", "تعلّم مهارات المستقبل عبر مسارات ومشاريع عملية.", "ابدأ التعلّم", "learn"],
      ["سوق FUTRON", "اكتشف الأدوات والقوالب والأعمال التي يصنعها المجتمع.", "تصفّح السوق", "market"],
      ["الأتمتة والوكلاء", "اربط خطوات عملك وصمّم تدفقات ذكية بموافقتك.", "اكتشف الأتمتة", "automation"]
    ],
    workspaceTag: "مساحة عملك", workspaceTitle: "من فكرتك إلى تنفيذها.",
    workspaceDesc: "واجهة موحدة تساعدك على الانتقال بين الأدوات والمشاريع دون فقدان تركيزك.",
    workspaceItems: ["مساعدك الذكي", "مشاريعك وملفاتك", "أدواتك في مكان واحد"],
    previewLabel: "معاينة الواجهة", previewTitle: "ماذا تريد أن تنجز اليوم؟",
    prompt: "اكتب فكرة أو مهمة تريد العمل عليها...", promptHint: "هذه معاينة للواجهة وليست اتصالاً فعلياً بنموذج ذكاء اصطناعي.",
    capabilities: "إمكانيات المنصة", capabilityTitle: "مصممة لتكبر مع طموحك.",
    capabilityDesc: "ابدأ بالأساسيات، ثم وسّع مساحة عملك مع تطور احتياجاتك.",
    ctaTitle: "المستقبل لا ينتظر.", ctaDesc: "ابدأ رحلتك مع FUTRON — مساحة واحدة لأفكار أكبر.",
    ctaButton: "استكشف FUTRON", footer: "THE FUTURE. ALL IN ONE.", footerNote: "منصة قيد التطوير. بعض الوظائف المعروضة لم يتم تفعيلها بعد.",
    free: "مجاني", plan: "ابدأ مجاناً", soon: "قريباً",
    featureList: ["واجهة عربية وإنجليزية", "مساحة عمل موحدة", "أدوات أساسية مجانية"],
    language: "English"
  },
  en: {
    nav: ["Platform", "Capabilities", "Pricing", "About FUTRON"],
    signIn: "Sign in", start: "Start for free",
    eyebrow: "THE FUTURE PLATFORM — PREVIEW",
    titleA: "Everything", titleB: "future.", titleC: "In one space.",
    subtitle: "From AI to app creation, creativity, and learning. One workspace connecting your ideas and tools to turn them into progress.",
    explore: "Explore platform", seeHow: "See how it works",
    trusted: "One workspace. Limitless possibilities.",
    stat1: "Unified workspace", stat2: "AI powered", stat3: "Multiple languages",
    sectionTag: "THE FUTRON ECOSYSTEM", sectionTitle: "More than another tool.",
    sectionDesc: "Everything you need to think, build, learn, and create — connected in one experience.",
    modules: [
      ["AI Command Center", "Smart conversations and agents for research, planning, and getting things done.", "Explore AI", "chat"],
      ["Development Studio", "Build websites and apps, write and test code in one workspace.", "Start building", "code"],
      ["Creative Studio", "Turn your ideas into visuals, content, and creative experiences.", "Unleash creativity", "creative"],
      ["Academy", "Learn future-ready skills through guided paths and practical projects.", "Start learning", "learn"],
      ["FUTRON Marketplace", "Discover tools, templates, and work made by the community.", "Explore marketplace", "market"],
      ["Automation & Agents", "Connect workflows and design intelligent processes with your approval.", "Explore automation", "automation"]
    ],
    workspaceTag: "YOUR WORKSPACE", workspaceTitle: "From idea to execution.",
    workspaceDesc: "A unified interface to move between tools and projects without losing focus.",
    workspaceItems: ["Your AI assistant", "Projects & files", "All tools in one place"],
    previewLabel: "INTERFACE PREVIEW", previewTitle: "What would you like to create today?",
    prompt: "Describe an idea or task to work on...", promptHint: "This is an interface preview, not a live AI model connection.",
    capabilities: "PLATFORM CAPABILITIES", capabilityTitle: "Built to grow with your ambition.",
    capabilityDesc: "Start with the essentials, then expand your workspace as your needs evolve.",
    ctaTitle: "The future doesn't wait.", ctaDesc: "Start your FUTRON journey — one space for bigger ideas.",
    ctaButton: "Explore FUTRON", footer: "THE FUTURE. ALL IN ONE.", footerNote: "Platform in development. Some displayed features are not active yet.",
    free: "Free", plan: "Start for free", soon: "Coming soon",
    featureList: ["Arabic & English interface", "Unified workspace", "Free core tools"],
    language: "العربية"
  }
};

const iconMap = [MessageSquare, Code2, WandSparkles, GraduationCap, Store, Workflow];
const capabilityIcons = [Bot, Search, Mic2, FileText, Layers3, ShieldCheck, Globe2, Boxes];

export default function App() {
  const [language, setLanguage] = useState<Language>("ar");
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState(false);
  const t = copy[language];
  const rtl = language === "ar";

  const handleSceneMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${x * 18}deg`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * -14}deg`);
  };
  const resetScene = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--pointer-x", "0deg");
    event.currentTarget.style.setProperty("--pointer-y", "0deg");
  };

  const capabilities = rtl
    ? ["محادثات ومساعدون أذكياء", "بحث واكتشاف", "تفاعل صوتي", "إدارة الملفات", "مشاريع ومساحات عمل", "أمان وخصوصية", "تجربة متعددة اللغات", "منظومة أدوات متكاملة"]
    : ["AI conversations & assistants", "Search & discovery", "Voice interaction", "File management", "Projects & workspaces", "Security & privacy", "Multilingual experience", "Connected tool ecosystem"];

  return (
    <div className={`app ${theme} ${rtl ? "rtl" : "ltr"}`} dir={rtl ? "rtl" : "ltr"}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="FUTRON home">
          <span className="brand-mark"><Command size={22} strokeWidth={2.4}/></span>
          <span className="brand-name">FUTRON<span className="brand-dot">.</span></span>
        </a>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#platform" onClick={() => setMenuOpen(false)}>{t.nav[0]}</a>
          <a href="#capabilities" onClick={() => setMenuOpen(false)}>{t.nav[1]}</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>{t.nav[2]}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.nav[3]}</a>
        </nav>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button className="lang-btn" onClick={() => setLanguage(rtl ? "en" : "ar")}>{t.language}</button>
          <a className="button button-small button-primary desktop-start" href="#pricing">{t.start}<ArrowUpRight size={15}/></a>
          <button className="icon-btn menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-pulse"/>{t.eyebrow}</div>
            <h1>{t.titleA}<br/><span className="gradient-text">{t.titleB}</span><br/>{t.titleC}</h1>
            <p className="hero-subtitle">{t.subtitle}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#platform">{t.explore}<ArrowUpRight size={18}/></a>
              <a className="button button-ghost" href="#workspace"><span className="play-icon"><Play size={13} fill="currentColor"/></span>{t.seeHow}</a>
            </div>
            <div className="hero-proof"><div className="proof-line"/><span>{t.trusted}</span></div>
          </div>
          <div className="hero-art ecosystem-visual" aria-label="FUTRON connected tools">
            <div className="visual-heading"><span className="visual-live"/><span>THE FUTRON ECOSYSTEM</span><small>ONE SPACE · MANY POSSIBILITIES</small></div>
            <div className="ecosystem-map">
              <div className="ecosystem-lines" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
              <a className="ecosystem-node node-ai" href="#platform"><span><Sparkles size={22}/></span><b>FUTRON AI</b><small>Think & explore</small></a>
              <a className="ecosystem-node node-build" href="#platform"><span><Code2 size={22}/></span><b>BUILD</b><small>Apps & websites</small></a>
              <a className="ecosystem-node node-create" href="#platform"><span><WandSparkles size={22}/></span><b>CREATE</b><small>Creative studio</small></a>
              <a className="ecosystem-node node-learn" href="#platform"><span><GraduationCap size={22}/></span><b>LEARN</b><small>Future skills</small></a>
              <a className="ecosystem-node node-market" href="#platform"><span><Store size={22}/></span><b>MARKET</b><small>Tools & ideas</small></a>
              <a className="ecosystem-node node-flow" href="#platform"><span><Workflow size={22}/></span><b>AUTOMATE</b><small>Connected work</small></a>
              <div className="ecosystem-core"><span className="core-mark"><Command size={34}/></span><b>FUTRON</b><small>ALL IN ONE</small></div>
            </div>
            <div className="art-caption"><span>CONNECTED BY DESIGN</span><span>01 — 06 MODULES</span></div>
          </div>
          <div className="hero-stats">
            <div><strong>01</strong><span>{t.stat1}</span></div><div><strong>AI+</strong><span>{t.stat2}</span></div><div><strong>∞</strong><span>{t.stat3}</span></div>
          </div>
        </section>

        <section className="section ecosystem" id="platform">
          <div className="section-heading"><div><div className="section-tag"><span/> {t.sectionTag}</div><h2>{t.sectionTitle}</h2></div><p>{t.sectionDesc}</p></div>
          <div className="module-grid">
            {t.modules.map((item, index) => {
              const Icon = iconMap[index];
              return <article className={`module-card module-${index + 1}`} key={item[3]}>
                <div className="module-top"><span className="module-icon"><Icon size={21}/></span><span className="module-number">0{index + 1}</span></div>
                <h3>{item[0]}</h3><p>{item[1]}</p>
                <a href="#workspace" className="text-link">{item[2]} <ArrowLeft size={15}/></a>
                <div className="card-orb"/>
              </article>;
            })}
          </div>
        </section>

        <section className="workspace-section" id="workspace">
          <div className="workspace-copy"><div className="section-tag"><span/>{t.workspaceTag}</div><h2>{t.workspaceTitle}</h2><p>{t.workspaceDesc}</p>
            <ul>{t.workspaceItems.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
            <a href="#pricing" className="button button-primary">{t.start}<ArrowUpRight size={17}/></a>
          </div>
          <div className="workspace-window">
            <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>FUTRON / WORKSPACE</span><span className="window-status"><b/> PREVIEW</span></div>
            <div className="window-body">
              <aside className="window-sidebar"><div className="mini-brand"><Command size={17}/></div><span className="side-active"><Sparkles size={17}/></span><span><MessageSquare size={17}/></span><span><Code2 size={17}/></span><span><Image size={17}/></span><span><GraduationCap size={17}/></span><div className="side-bottom"><ShieldCheck size={17}/></div></aside>
              <div className="window-main"><div className="preview-label">{t.previewLabel}</div><h3>{t.previewTitle}</h3><div className="suggestion-row"><span><Code2 size={14}/>{rtl ? "ابنِ موقعاً" : "Build a website"}</span><span><FileText size={14}/>{rtl ? "اكتب محتوى" : "Write content"}</span></div><div className="prompt-box"><textarea value={prompt} onChange={e => {setPrompt(e.target.value);setNotice(false);}} placeholder={t.prompt} rows={2}/><button onClick={() => setNotice(true)} aria-label="Preview action"><ArrowUpRight size={18}/></button></div><div className="preview-hint">{notice ? t.promptHint : t.promptHint}</div><div className="window-footer"><span><span className="tiny-live"/> {rtl ? "مساحة تجريبية" : "Preview workspace"}</span><span>FUTRON v0.1</span></div></div>
            </div>
          </div>
        </section>

        <section className="section capabilities" id="capabilities">
          <div className="section-heading"><div><div className="section-tag"><span/>{t.capabilities}</div><h2>{t.capabilityTitle}</h2></div><p>{t.capabilityDesc}</p></div>
          <div className="capability-grid">{capabilities.map((item, index) => {const Icon = capabilityIcons[index]; return <div className="capability-item" key={item}><span><Icon size={19}/></span><b>{item}</b><ArrowUpRight size={15} className="cap-arrow"/></div>;})}</div>
        </section>

        <section className="pricing-section" id="pricing"><div className="pricing-glow"/><div className="section-tag"><span/>{rtl ? "ابدأ رحلتك" : "START YOUR JOURNEY"}</div><h2>{t.ctaTitle}</h2><p>{t.ctaDesc}</p><div className="price-card"><div><span className="free-pill">{t.free}</span><h3>FUTRON <span>STARTER</span></h3><div className="price-value">$0 <small>/ {rtl ? "دائماً" : "forever"}</small></div></div><ul>{t.featureList.map(x => <li key={x}><Check size={15}/>{x}</li>)}</ul><a href="https://github.com/momoh-lang/Futron" target="_blank" rel="noreferrer" className="button button-primary price-button">{t.plan}<ArrowUpRight size={17}/></a><small className="coming-note">{t.soon}: {rtl ? "باقي الخدمات" : "More capabilities"}</small></div></section>
      </main>

      <footer id="about"><a className="brand" href="#home"><span className="brand-mark"><Command size={19}/></span><span className="brand-name">FUTRON<span className="brand-dot">.</span></span></a><span className="footer-motto">{t.footer}</span><span className="footer-note">{t.footerNote}</span><span className="copyright">© 2026 FUTRON</span></footer>
    </div>
  );
}