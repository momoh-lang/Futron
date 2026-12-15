import { useEffect, useState } from "react";
import InteractiveBackdrop from "./components/InteractiveBackdrop";
import LoginPage from "./features/auth/LoginPage";
import {
  ArrowUpRight, ArrowLeft, Sparkles, Command, Menu, X, Sun, Moon,
  MessageSquare, Bot, Code2, Image, GraduationCap, Store, Workflow,
  ShieldCheck, Globe2, Play, Check, Layers3,
  Mic2, FileText, Search, WandSparkles, Boxes, Plus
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
    stat1: "وحدات مترابطة", stat2: "لغتان للواجهة", stat3: "مساحة عمل واحدة",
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
    previewOnlyNotice: "تمت معاينة فكرتك محلياً فقط؛ لم يتم إرسالها إلى نموذج ذكاء اصطناعي.", previewEmpty: "اكتب فكرتك أولاً لتظهر رسالة المعاينة.",
    saveDraft: "احفظ الفكرة على هذا الجهاز", savedDrafts: "الأفكار المحفوظة", noDrafts: "لا توجد أفكار محفوظة بعد.", clearDrafts: "مسح الكل", deleteDraft: "حذف", draftSaved: "تم حفظ الفكرة على هذا الجهاز فقط.", draftUpdated: "تم تحديث الفكرة المحفوظة على هذا الجهاز.", draftStorageError: "تعذر الحفظ على هذا الجهاز. تحقق من مساحة التخزين وإعدادات المتصفح.",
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
    stat1: "Connected modules", stat2: "Interface languages", stat3: "Unified workspace",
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
    previewOnlyNotice: "Your idea was previewed locally only; it was not sent to an AI model.", previewEmpty: "Write an idea first to preview it.",
    saveDraft: "Save idea on this device", savedDrafts: "Saved ideas", noDrafts: "No saved ideas yet.", clearDrafts: "Clear all", deleteDraft: "Delete", draftSaved: "Idea saved on this device only.", draftUpdated: "Saved idea updated on this device.", draftStorageError: "Could not save on this device. Check browser storage settings and available space.",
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
type WorkflowKey = "ai" | "build" | "create" | "learn";
type WorkspaceDraft = { id: string; content: string; createdAt: string };
type AcademyLesson = { id:string; title:string; body:string; task:string };
type AcademyCourse = { id:string; title:string; level:string; summary:string; lessons:AcademyLesson[] };
const academyCourses: Record<Language, AcademyCourse[]> = {
 ar:[
  {id:"web",title:"أساسيات تطوير الويب",level:"مبتدئ",summary:"افهم صفحات الويب وابدأ بأول صفحة.",lessons:[
   {id:"web-1",title:"ما هو الويب؟",body:"الويب مجموعة صفحات وتطبيقات تتواصل عبر الإنترنت. المتصفح يعرض الصفحة، والخادم يرسل الملفات والبيانات التي يحتاجها المتصفح.",task:"افتح موقعاً ولاحظ شريط العنوان وحدد اسم النطاق."},
   {id:"web-2",title:"دور HTML",body:"HTML تنظّم محتوى الصفحة بعناصر مثل العناوين والفقرات والروابط والصور. اجعل ترتيب العناوين منطقياً ليسهل فهم الصفحة.",task:"اكتب صفحة تحتوي على عنوان رئيسي وفقرة ورابط."},
   {id:"web-3",title:"لماذا CSS؟",body:"CSS تتحكم في شكل العناصر: الألوان والمسافات والخطوط وتوزيع المحتوى. اختبر الصفحة على شاشة هاتف صغيرة.",task:"غيّر لون العنوان وأضف مسافة داخلية حول عنصر."}
  ]},
  {id:"ai",title:"فهم الذكاء الاصطناعي",level:"مبتدئ",summary:"تعرف على النماذج والطلبات الجيدة وحدود النتائج.",lessons:[
   {id:"ai-1",title:"ما هو نموذج الذكاء الاصطناعي؟",body:"النموذج يتعلم أنماطاً من بيانات التدريب وينتج مخرجات بناءً على المدخلات. قد يساعد في الشرح والتلخيص، لكنه قد يخطئ.",task:"اكتب سؤالاً واضحاً في موضوع تعرفه وراجع الإجابة بمصدر موثوق."},
   {id:"ai-2",title:"كتابة طلب واضح",body:"الطلب الجيد يحدد الهدف والسياق والجمهور وشكل الإجابة والقيود. قسّم المهمة الكبيرة إلى خطوات.",task:"حوّل طلباً عاماً إلى طلب يحدد الهدف والجمهور وطول الإجابة."},
   {id:"ai-3",title:"التحقق والخصوصية",body:"لا تتعامل مع المخرجات كحقائق مؤكدة. قارن المعلومات بمراجع موثوقة ولا تضع كلمات مرور أو بيانات خاصة في أدوات غير مناسبة.",task:"اختر ادعاءً من إجابة مولدة وابحث عن مصدر مستقل يؤكده."}
  ]},
  {id:"digital",title:"المهارات الرقمية",level:"مبتدئ",summary:"تنظيم الملفات والبحث الآمن والتعاون.",lessons:[
   {id:"digital-1",title:"تنظيم الملفات",body:"استخدم أسماء واضحة ومجلدات حسب المشروع والتاريخ. احتفظ بنسخة احتياطية من الملفات المهمة.",task:"أنشئ مجلداً لمشروعك ومجلدات فرعية للملفات والمراجع والنتائج."},
   {id:"digital-2",title:"تقييم المصادر",body:"راجع الجهة الناشرة وتاريخ النشر والأدلة. قارن أكثر من مصدر مستقل ولا تعتمد على عنوان مثير وحده.",task:"ابحث عن معلومة وقارن مصدرين من حيث التاريخ والموثوقية."},
   {id:"digital-3",title:"السلامة الرقمية",body:"استخدم كلمات مرور فريدة وفعّل التحقق بخطوتين متى أمكن وافحص الروابط قبل فتحها.",task:"راجع إعدادات أمان حساب واحد وفعّل وسيلة تحقق إضافية إن توفرت."}
  ]}
 ],
 en:[
  {id:"web",title:"Web Development Basics",level:"Beginner",summary:"Understand web pages and create your first page.",lessons:[
   {id:"web-1",title:"What is the web?",body:"The web is a collection of pages and apps communicating over the internet. A browser displays a page while a server provides the files and data it needs.",task:"Open a website and identify its domain in the address bar."},
   {id:"web-2",title:"The role of HTML",body:"HTML structures content with headings, paragraphs, links, and images. Keep heading order logical and meaningful.",task:"Create a page with a main heading, a paragraph, and a link."},
   {id:"web-3",title:"Why CSS?",body:"CSS controls colors, spacing, typography, and layout. Test your page on a narrow mobile screen.",task:"Change a heading color and add padding to an element."}
  ]},
  {id:"ai",title:"Understanding AI",level:"Beginner",summary:"Learn about models, useful prompts, and limitations.",lessons:[
   {id:"ai-1",title:"What is an AI model?",body:"A model learns patterns from training data and produces outputs from inputs. It can help explain and summarize, but it can also make mistakes.",task:"Ask a clear question about a topic you know and verify it with a reliable source."},
   {id:"ai-2",title:"Write a clear prompt",body:"A useful prompt states the goal, context, audience, output format, and constraints. Break large tasks into smaller steps.",task:"Rewrite a vague request to specify its goal, audience, and desired length."},
   {id:"ai-3",title:"Verification and privacy",body:"Do not treat generated output as confirmed fact. Check reliable references and never enter passwords or confidential data into unsuitable tools.",task:"Choose one generated claim and find an independent source to verify it."}
  ]},
  {id:"digital",title:"Digital Skills",level:"Beginner",summary:"Organize files, research safely, and collaborate online.",lessons:[
   {id:"digital-1",title:"Organizing files",body:"Use clear names and folders by project and date. Keep backups of important files.",task:"Create a project folder with subfolders for files, references, and outputs."},
   {id:"digital-2",title:"Research quality",body:"Check who published a source, when it was published, and what evidence it provides. Compare independent sources.",task:"Find one fact and compare two sources for date and reliability."},
   {id:"digital-3",title:"Digital safety",body:"Use unique passwords, enable two-step verification when available, and inspect links before opening them.",task:"Review one account's security settings and enable an extra verification method if available."}
  ]}
 ]
};

const moduleDetails = {
  ar: [
    ["محادثات ذكية", "مساعدون متخصصون", "تنظيم الأفكار والمهام"],
    ["إنشاء المشاريع", "محرر وملفات الكود", "معاينة واختبارات"],
    ["إنشاء الصور والمحتوى", "إدارة المراجع والملفات", "مراجعة الأعمال الإبداعية"],
    ["مسارات تعليمية", "دروس تطبيقية", "مشاريع للتدريب"],
    ["اكتشاف الأدوات والقوالب", "صفحات للمبدعين", "تقييمات ومعلومات المنتجات"],
    ["تصميم تدفقات العمل", "ربط خطوات متعددة", "مراجعة وموافقة قبل التنفيذ"]
  ],
  en: [
    ["AI conversations", "Specialized assistants", "Organize ideas and tasks"],
    ["Project creation", "Code editor and files", "Preview and testing"],
    ["Image and content creation", "Reference and asset management", "Creative review"],
    ["Guided learning paths", "Practical lessons", "Hands-on projects"],
    ["Discover tools and templates", "Creator pages", "Product details and reviews"],
    ["Design workflows", "Connect multiple steps", "Review and approve before execution"]
  ]
};

const workflowContent = {
  ar: {
    eyebrow: "شاهد طريقة العمل",
    title: "من الفكرة إلى سير عمل واضح",
    description: "استكشف كيف يمكن أن تتصل أدوات FUTRON داخل مساحة واحدة. هذه نماذج تفاعلية توضيحية وليست خدمات مفعّلة بعد.",
    tabs: [
      { id: "ai" as const, label: "الذكاء الاصطناعي", title: "حوّل السؤال إلى خطة", description: "ابدأ بمحادثة، اجمع المعلومات، ثم حوّل النتيجة إلى خطوات قابلة للتنفيذ.", steps: ["اكتب هدفك وسياقه", "نظّم الأفكار والبحث", "حوّل النتيجة إلى مهام"] },
      { id: "build" as const, label: "بناء التطبيقات", title: "ابنِ مشروعك خطوة بخطوة", description: "انتقل من وصف الفكرة إلى ملفات المشروع ومعاينة الواجهة والاختبارات.", steps: ["حدّد فكرة التطبيق", "أنشئ هيكل المشروع", "راجع المعاينة والاختبارات"] },
      { id: "create" as const, label: "الإبداع", title: "اجمع أدوات صناعة المحتوى", description: "نظّم الفكرة والمراجع والملفات الإبداعية في مساحة عمل واحدة.", steps: ["حدّد نوع المحتوى", "اجمع المراجع والملفات", "راجع الناتج ونظّمه"] },
      { id: "learn" as const, label: "التعلّم", title: "تعلّم بالتطبيق لا بالمشاهدة فقط", description: "قسّم هدفك إلى مسار تعلّم ودروس ومشاريع تدريبية.", steps: ["اختر المهارة", "اتبع مساراً تدريجياً", "طبّق ما تعلمته في مشروع"] }
    ]
  },
  en: {
    eyebrow: "SEE THE WORKFLOW",
    title: "Move from an idea to a clear workflow",
    description: "Explore how FUTRON tools could connect in one workspace. These are interactive concepts, not yet-active services.",
    tabs: [
      { id: "ai" as const, label: "AI", title: "Turn a question into a plan", description: "Start a conversation, organize information, and turn the outcome into actionable steps.", steps: ["Describe your goal and context", "Organize ideas and research", "Turn the result into tasks"] },
      { id: "build" as const, label: "Build", title: "Build your project step by step", description: "Move from an idea to project files, an interface preview, and quality checks.", steps: ["Define the app idea", "Create the project structure", "Review the preview and tests"] },
      { id: "create" as const, label: "Create", title: "Bring creative work together", description: "Keep your brief, references, and creative files organized in one workspace.", steps: ["Choose a content format", "Collect references and files", "Review and organize the result"] },
      { id: "learn" as const, label: "Learn", title: "Learn by building, not only watching", description: "Turn a learning goal into a guided path, lessons, and practical projects.", steps: ["Choose a skill", "Follow a progressive path", "Apply what you learned in a project"] }
    ]
  }
};


export default function App() {
  const [language, setLanguage] = useState<Language>("ar");
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState(false);
  const [savedDrafts, setSavedDrafts] = useState<WorkspaceDraft[]>([]);
  const [draftStatus, setDraftStatus] = useState("");
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowKey>("ai");
  const [authOpen, setAuthOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<number | null>(null);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiPreview, setAiPreview] = useState("");
  const [projectName, setProjectName] = useState("");
  const [projectIdea, setProjectIdea] = useState("");
  const [projectPlan, setProjectPlan] = useState("");
  const [creativeTitle, setCreativeTitle] = useState("");
  const [creativeFormat, setCreativeFormat] = useState("social");
  const [creativeAudience, setCreativeAudience] = useState("");
  const [creativeGoal, setCreativeGoal] = useState("");
  const [creativeBrief, setCreativeBrief] = useState("");
  const [academyCourse, setAcademyCourse] = useState("web");
  const [academyLesson, setAcademyLesson] = useState("web-1");
  const [academyCompleted, setAcademyCompleted] = useState<string[]>([]);
  const [academyStorageReady, setAcademyStorageReady] = useState(true);
  const [marketSearch, setMarketSearch] = useState("");
  const [marketFilter, setMarketFilter] = useState("all");
  const [savedMarketItems, setSavedMarketItems] = useState<string[]>([]);
  const [automationName, setAutomationName] = useState("");
  const [automationTrigger, setAutomationTrigger] = useState("manual");
  const [automationSteps, setAutomationSteps] = useState<string[]>(["collect", "review"]);
  const [automationApproval, setAutomationApproval] = useState(true);
  const [automationStatus, setAutomationStatus] = useState("");
  const [savedAutomations, setSavedAutomations] = useState<Array<{id:string;name:string;trigger:string;steps:string[]}>>([]);
  type FutronProject = {id:string;name:string;idea:string;notes:string;tasks:Array<{id:string;title:string;done:boolean}>;updatedAt:number};
  const [workspaceProjects,setWorkspaceProjects] = useState<FutronProject[]>([]);
  const [selectedWorkspaceProject,setSelectedWorkspaceProject] = useState("");
  const [workspaceTask,setWorkspaceTask] = useState("");
  const [workspaceNote,setWorkspaceNote] = useState("");
  const [workspaceStatus,setWorkspaceStatus] = useState("");
  useEffect(() => {
    try {
      const raw=window.localStorage.getItem("futron.workspace.projects.v1");
      if(raw){
        const parsed:unknown=JSON.parse(raw);
        if(Array.isArray(parsed)){
          const valid=parsed.filter((p):p is FutronProject=>p&&typeof p.id==="string"&&typeof p.name==="string"&&typeof p.idea==="string"&&typeof p.notes==="string"&&Array.isArray(p.tasks)).slice(0,50);
          setWorkspaceProjects(valid);
          if(valid[0]){setSelectedWorkspaceProject(valid[0].id);setWorkspaceNote(valid[0].notes);}
        }
      }
    }catch{/* Local project data may be unavailable when storage is blocked. */}
  },[]);
  const persistWorkspace=(next:FutronProject[])=>{
    try{window.localStorage.setItem("futron.workspace.projects.v1",JSON.stringify(next));setWorkspaceProjects(next);setWorkspaceStatus(rtl?"تم الحفظ على هذا الجهاز.":"Saved on this device.");}
    catch{setWorkspaceStatus(rtl?"تعذر الحفظ في مساحة المتصفح.":"Browser storage is unavailable.");}
  };
  const createWorkspaceProject=()=>{
    if(!projectName.trim()||!projectIdea.trim())return;
    const p:FutronProject={id:`project-${Date.now()}`,name:projectName.trim(),idea:projectIdea.trim(),notes:"",tasks:[],updatedAt:Date.now()};
    const next=[p,...workspaceProjects].slice(0,50);
    persistWorkspace(next);setSelectedWorkspaceProject(p.id);setWorkspaceNote("");setWorkspaceTask("");
  };
  const currentWorkspaceProject=workspaceProjects.find(p=>p.id===selectedWorkspaceProject);
  const updateCurrentWorkspace=(patch:Partial<FutronProject>)=>{
    if(!currentWorkspaceProject)return;
    persistWorkspace(workspaceProjects.map(p=>p.id===currentWorkspaceProject.id?{...p,...patch,updatedAt:Date.now()}:p));
  };
  const addWorkspaceTask=()=>{
    if(!currentWorkspaceProject||!workspaceTask.trim())return;
    updateCurrentWorkspace({tasks:[...currentWorkspaceProject.tasks,{id:`task-${Date.now()}`,title:workspaceTask.trim(),done:false}]});
    setWorkspaceTask("");
  };


  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("futron.automations.saved.v1");
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedAutomations(parsed.filter((item): item is {id:string;name:string;trigger:string;steps:string[]} =>
          item && typeof item.id === "string" && typeof item.name === "string" && typeof item.trigger === "string" && Array.isArray(item.steps)
        ).slice(0, 30));
      }
    } catch { /* Saved workflows remain unavailable if browser storage is blocked. */ }
  }, []);

  const automationStepOptions = [
    {id:"collect",ar:"جمع المعلومات أو المدخلات",en:"Collect information or inputs"},
    {id:"process",ar:"تنظيم البيانات وتجهيز النتيجة",en:"Organize data and prepare a result"},
    {id:"review",ar:"مراجعة النتيجة",en:"Review the result"},
    {id:"notify",ar:"إعداد إشعار للمستخدم",en:"Prepare a user notification"}
  ];
  const saveAutomation = () => {
    if (!automationName.trim() || automationSteps.length === 0) return;
    const next = [{id: `flow-${Date.now()}`,name:automationName.trim(),trigger:automationTrigger,steps:automationSteps}, ...savedAutomations].slice(0,30);
    try {
      window.localStorage.setItem("futron.automations.saved.v1", JSON.stringify(next));
      setSavedAutomations(next);
      setAutomationStatus(rtl ? "تم حفظ التدفق على هذا الجهاز." : "Workflow saved on this device.");
    } catch {
      setAutomationStatus(rtl ? "تعذر الحفظ؛ تحقق من مساحة المتصفح." : "Could not save. Check browser storage.");
    }
  };
  const simulateAutomation = () => {
    if (!automationApproval || automationSteps.length === 0) return;
    setAutomationStatus(rtl ? "اكتملت المحاكاة محلياً. لم يتم تشغيل أي خدمة أو إرسال بيانات." : "Local simulation complete. No service ran and no data was sent.");
  };

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("futron.marketplace.saved.v1");
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedMarketItems(parsed.filter((item): item is string => typeof item === "string").slice(0, 100));
      }
    } catch { /* Favorites remain available for this session. */ }
  }, []);

  const toggleMarketSave = (itemId: string) => {
    const next = savedMarketItems.includes(itemId)
      ? savedMarketItems.filter(id => id !== itemId)
      : [...savedMarketItems, itemId];
    setSavedMarketItems(next);
    try { window.localStorage.setItem("futron.marketplace.saved.v1", JSON.stringify(next)); }
    catch { /* The current session state is still updated. */ }
  };

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("futron.academy.completed.v1");
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setAcademyCompleted(parsed.filter((item): item is string => typeof item === "string").slice(0, 100));
      }
    } catch { setAcademyStorageReady(false); }
  }, []);

  const toggleAcademyLesson = (lessonId: string) => {
    const next = academyCompleted.includes(lessonId) ? academyCompleted.filter(id => id !== lessonId) : [...academyCompleted, lessonId];
    try {
      window.localStorage.setItem("futron.academy.completed.v1", JSON.stringify(next));
      setAcademyCompleted(next);
      setAcademyStorageReady(true);
    } catch { setAcademyStorageReady(false); }
  };

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("futron.workspace.drafts.v1");
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((item): item is WorkspaceDraft =>
          Boolean(item && typeof item.id === "string" && typeof item.content === "string" && typeof item.createdAt === "string")
        ).slice(0, 5);
        setSavedDrafts(valid);
      }
    } catch {
      setDraftStatus("unavailable");
    }
  }, []);

  const saveDraft = () => {
    const content = prompt.trim();
    if (!content) {
      setNotice(true);
      setDraftStatus("empty");
      return;
    }
    const existing = savedDrafts.find(draft => draft.content.trim() === content);
    const next = [{ id: existing?.id ?? `draft-${Date.now()}`, content, createdAt: new Date().toISOString() }, ...savedDrafts.filter(draft => draft.content.trim() !== content)].slice(0, 5);
    try {
      window.localStorage.setItem("futron.workspace.drafts.v1", JSON.stringify(next));
      setSavedDrafts(next);
      setDraftStatus(existing ? "updated" : "saved");
      setNotice(false);
    } catch {
      setDraftStatus("unavailable");
    }
  };

  const deleteDraft = (id: string) => {
    const next = savedDrafts.filter(draft => draft.id !== id);
    try {
      window.localStorage.setItem("futron.workspace.drafts.v1", JSON.stringify(next));
      setSavedDrafts(next);
      setDraftStatus("");
    } catch {
      setDraftStatus("unavailable");
    }
  };

  const clearDrafts = () => {
    try {
      window.localStorage.removeItem("futron.workspace.drafts.v1");
      setSavedDrafts([]);
      setDraftStatus("");
    } catch {
      setDraftStatus("unavailable");
    }
  };

  const t = copy[language];
  const rtl = language === "ar";
  const marketplaceItems = [
    {id:"starter-site",category:"template",price:"free",titleAr:"قالب موقع تعريفي",titleEn:"Starter business website",descriptionAr:"هيكل صفحات بسيط لموقع تعريفي أو شخصي.",descriptionEn:"A clean page structure for a small business or personal site.",tagAr:"قالب موقع",tagEn:"Website template"},
    {id:"content-brief",category:"template",price:"free",titleAr:"قالب موجز المحتوى",titleEn:"Content brief template",descriptionAr:"نموذج لتنظيم الجمهور والهدف والرسالة قبل الإنتاج.",descriptionEn:"A structured brief for audience, goals, and messaging.",tagAr:"قالب عمل",tagEn:"Workflow template"},
    {id:"open-source-editor",category:"tool",price:"free",titleAr:"محرر أكواد مفتوح المصدر",titleEn:"Open-source code editor",descriptionAr:"مثال توضيحي لأداة تطوير مجانية ضمن كتالوج FUTRON.",descriptionEn:"A sample listing for a free developer tool in the FUTRON catalog.",tagAr:"أداة",tagEn:"Developer tool"},
    {id:"web-learning",category:"resource",price:"free",titleAr:"مسار تعلم الويب",titleEn:"Web learning path",descriptionAr:"موارد تمهيدية لفهم HTML وCSS ومبادئ الويب.",descriptionEn:"Introductory resources for HTML, CSS, and web fundamentals.",tagAr:"مورد تعليمي",tagEn:"Learning resource"},
    {id:"pro-dashboard",category:"template",price:"paid",titleAr:"تصميم لوحة تحكم احترافية",titleEn:"Pro dashboard concept",descriptionAr:"عنصر تجريبي لشرح شكل القوائم المدفوعة مستقبلاً، غير متاح للشراء.",descriptionEn:"A demo of how a paid listing could appear later; not available for purchase.",tagAr:"نموذج مدفوع تجريبي",tagEn:"Paid listing concept"},
    {id:"creator-kit",category:"tool",price:"paid",titleAr:"حزمة أدوات المبدعين",titleEn:"Creator toolkit concept",descriptionAr:"بطاقة عرض توضيحية فقط؛ لا يوجد بائع أو دفع أو تنزيل فعلي.",descriptionEn:"Display-only concept; no seller, payment, or actual download exists.",tagAr:"نموذج مدفوع تجريبي",tagEn:"Paid listing concept"}
  ];
  const visibleMarketItems = marketplaceItems.filter(item => {
    const text = `${item.titleAr} ${item.titleEn} ${item.descriptionAr} ${item.descriptionEn}`.toLowerCase();
    const matchesSearch = text.includes(marketSearch.trim().toLowerCase());
    const matchesFilter = marketFilter === "all" || (marketFilter === "saved" ? savedMarketItems.includes(item.id) : marketFilter === item.price || marketFilter === item.category);
    return matchesSearch && matchesFilter;
  });

  const capabilities = rtl
    ? ["محادثات ومساعدون أذكياء", "بحث واكتشاف", "تفاعل صوتي", "إدارة الملفات", "مشاريع ومساحات عمل", "أمان وخصوصية", "تجربة متعددة اللغات", "منظومة أدوات متكاملة"]
    : ["AI conversations & assistants", "Search & discovery", "Voice interaction", "File management", "Projects & workspaces", "Security & privacy", "Multilingual experience", "Connected tool ecosystem"];

  return (
    <div className={`app ${theme} ${rtl ? "rtl" : "ltr"}`} dir={rtl ? "rtl" : "ltr"}>
      <InteractiveBackdrop />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="FUTRON home">
          <span className="brand-mark"><Command size={22} strokeWidth={2.4}/></span>
          <span className="brand-name">FUTRON<span className="brand-dot">.</span></span>
        </a>
        {menuOpen && <button type="button" className="sidebar-backdrop" aria-label={rtl ? "إغلاق القائمة" : "Close menu"} onClick={() => setMenuOpen(false)} />}
        <nav id="futron-sidebar" aria-label={rtl ? "قائمة المنصة" : "Platform menu"} aria-hidden={!menuOpen} className={`nav-links ${menuOpen ? "open" : ""}`}>
          <div className="drawer-head">
            <div className="drawer-brand">
              <span className="drawer-brand-mark"><Command size={19}/></span>
              <span><b>FUTRON</b><small>{rtl ? "مساحة أدواتك" : "YOUR DIGITAL SPACE"}</small></span>
            </div>
            <button type="button" className="drawer-close" aria-label={rtl ? "إغلاق القائمة" : "Close menu"} onClick={() => setMenuOpen(false)}><X size={19}/></button>
          </div>
          <div className="drawer-intro">
            <span className="drawer-kicker">{rtl ? "تنقّل بسهولة" : "QUICK NAVIGATION"}</span>
            <strong>{rtl ? "اكتشف FUTRON بطريقتك." : "Explore FUTRON your way."}</strong>
            <small>{rtl ? "اختر القسم الذي تريد زيارته." : "Choose a section to explore."}</small>
          </div>
          <div className="drawer-section-label">{rtl ? "الأقسام الرئيسية" : "MAIN SECTIONS"}</div>
          <a className="drawer-link" href="#home" onClick={() => setMenuOpen(false)}><Command size={17}/><span>{rtl ? "الرئيسية" : "Home"}</span><ArrowUpRight size={14}/></a>
          <a className="drawer-link" href="#platform" onClick={() => setMenuOpen(false)}><Layers3 size={17}/><span>{t.nav[0]}</span><ArrowUpRight size={14}/></a>
          <a className="drawer-link" href="#experience" onClick={() => setMenuOpen(false)}><Sparkles size={17}/><span>{rtl ? "التجربة" : "Experience"}</span><ArrowUpRight size={14}/></a>
          <a className="drawer-link" href="#capabilities" onClick={() => setMenuOpen(false)}><Boxes size={17}/><span>{t.nav[1]}</span><ArrowUpRight size={14}/></a>
          <a className="drawer-link" href="#pricing" onClick={() => setMenuOpen(false)}><Globe2 size={17}/><span>{rtl ? "الخطط والأسعار" : "Plans & pricing"}</span><ArrowUpRight size={14}/></a>
          <div className="drawer-section-label drawer-tools-label">{rtl ? "أدوات المنصة" : "PLATFORM TOOLS"}</div>
          <div className="drawer-modules">
            {t.modules.map((module, index) => {
              const ModuleIcon = iconMap[index];
              return (
                <button
                  key={module[3]}
                  type="button"
                  className={`drawer-module drawer-module-${index}`}
                  onClick={() => { setMenuOpen(false); setActiveModule(index); }}
                  aria-label={module[0]}
                >
                  <span className="sidebar-module-icon"><ModuleIcon size={19}/></span>
                  <span className="sidebar-module-copy">
                    <b>{module[0]}</b>
                    <small>{module[1]}</small>
                  </span>
                  <ArrowUpRight size={15}/>
                </button>
              );
            })}
          </div>
          <div className="drawer-bottom">
            <button className="nav-auth drawer-auth" type="button" onClick={() => { setMenuOpen(false); setAuthOpen(true); }}>{t.signIn}<ArrowUpRight size={15}/></button>
            <div className="drawer-footnote"><span className="drawer-live-dot"/>{rtl ? "منصة FUTRON قيد التطوير" : "FUTRON PLATFORM PREVIEW"}</div>
          </div>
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
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-a"/>
            <div className="orbit orbit-b"/>
            <div className="orbit orbit-c"/>
            <div className="core-glow"/>
            <div className="core"><div className="core-inner"><Command size={76} strokeWidth={1.5}/></div></div>
            <div className="float-card float-ai">
              <span className="float-icon purple"><Sparkles size={16}/></span>
              <span><b>{rtl ? "مركز الذكاء الاصطناعي" : "AI COMMAND"}</b><small>{rtl ? "أفكار تتحول إلى خطوات" : "IDEAS INTO ACTION"}</small></span>
              <i className="live-dot"/>
            </div>
            <div className="float-card float-build">
              <span className="float-icon blue"><Code2 size={16}/></span>
              <span><b>{rtl ? "استوديو التطوير" : "BUILD STUDIO"}</b><small>{rtl ? "خطط وابنِ مشاريعك" : "PLAN & BUILD"}</small></span>
            </div>
            <div className="float-card float-create">
              <span className="float-icon pink"><Image size={16}/></span>
              <span><b>{rtl ? "استوديو الإبداع" : "CREATIVE STUDIO"}</b><small>{rtl ? "اصنع محتوى جديداً" : "CREATE SOMETHING NEW"}</small></span>
            </div>
            <div className="art-caption"><span>FUTRON / ECOSYSTEM</span><span>01 — 06</span></div>
          </div>
          <div className="hero-stats">
            <div><strong>06</strong><span>{t.stat1}</span></div>
            <div><strong>02</strong><span>{t.stat2}</span></div>
            <div><strong>01</strong><span>{t.stat3}</span></div>
          </div>
        </section>

        <section className="section ecosystem" id="platform">
          <div className="section-heading"><div><div className="section-tag"><span/> {t.sectionTag}</div><h2>{t.sectionTitle}</h2></div><p>{t.sectionDesc}</p></div>
          
        </section>


        <section className="section workflow-showcase" id="experience">
          <div className="section-heading">
            <div><div className="section-tag"><span/>{workflowContent[language].eyebrow}</div><h2>{workflowContent[language].title}</h2></div>
            <p>{workflowContent[language].description}</p>
          </div>
          <div className="workflow-layout">
            <div className="workflow-tabs" role="tablist" aria-label={rtl ? "مسارات العمل" : "Workflow examples"}>
              {workflowContent[language].tabs.map((item) => (
                <button key={item.id} type="button" role="tab" aria-selected={activeWorkflow === item.id} className={activeWorkflow === item.id ? "workflow-tab active" : "workflow-tab"} onClick={() => setActiveWorkflow(item.id)}>
                  <span className="workflow-tab-index">0{workflowContent[language].tabs.findIndex(tab => tab.id === item.id) + 1}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15}/>
                </button>
              ))}
            </div>
            <div className="workflow-preview" role="tabpanel" aria-live="polite">
              <div className="workflow-preview-bar"><span><i/> FUTRON / WORKFLOW</span><small>{rtl ? "تصور تفاعلي" : "INTERACTIVE CONCEPT"}</small></div>
              <div className="workflow-preview-body">
                <div className="workflow-preview-icon">{activeWorkflow === "ai" ? <Sparkles/> : activeWorkflow === "build" ? <Code2/> : activeWorkflow === "create" ? <WandSparkles/> : <GraduationCap/>}</div>
                <div className="workflow-preview-copy">
                  <span className="workflow-kicker">{rtl ? "مسار مقترح" : "SUGGESTED FLOW"}</span>
                  <h3>{workflowContent[language].tabs.find(item => item.id === activeWorkflow)?.title}</h3>
                  <p>{workflowContent[language].tabs.find(item => item.id === activeWorkflow)?.description}</p>
                </div>
                <ol>
                  {workflowContent[language].tabs.find(item => item.id === activeWorkflow)?.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}<Check size={15}/></li>)}
                </ol>
              </div>
              <div className="workflow-preview-foot"><span>{rtl ? "نموذج واجهة — ليس تنفيذاً فعلياً" : "UI concept — not a live execution"}</span><span>FUTRON / 01</span></div>
            </div>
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
              <div className="window-main"><div className="preview-label">{t.previewLabel}</div><h3>{t.previewTitle}</h3><div className="suggestion-row"><button type="button" onClick={() => {setPrompt(rtl ? "أريد بناء موقع إلكتروني احترافي..." : "I want to build a professional website...");setNotice(false);setDraftStatus("");}}><Code2 size={14}/>{rtl ? "ابنِ موقعاً" : "Build a website"}</button><button type="button" onClick={() => {setPrompt(rtl ? "أريد كتابة محتوى احترافي عن..." : "I want to write professional content about...");setNotice(false);setDraftStatus("");}}><FileText size={14}/>{rtl ? "اكتب محتوى" : "Write content"}</button></div><div className="prompt-box"><textarea value={prompt} onChange={e => {setPrompt(e.target.value);setNotice(false);}} placeholder={t.prompt} rows={2}/><button type="button" onClick={() => setNotice(true)} aria-label={rtl ? "معاينة الفكرة" : "Preview idea"}><ArrowUpRight size={18}/></button></div><div className="preview-hint" role="status" aria-live="polite">{draftStatus === "saved" ? t.draftSaved : draftStatus === "updated" ? t.draftUpdated : draftStatus === "unavailable" ? t.draftStorageError : notice ? t.previewOnlyNotice : t.promptHint}</div><div className="draft-actions"><button type="button" onClick={saveDraft}>{t.saveDraft}</button>{savedDrafts.length > 0 && <button type="button" onClick={clearDrafts}>{t.clearDrafts}</button>}</div>{savedDrafts.length > 0 && <div className="saved-drafts"><div className="saved-drafts-title">{t.savedDrafts} ({savedDrafts.length}/5)</div>{savedDrafts.map(draft => <div key={draft.id} className="saved-draft-row"><button type="button" className="saved-draft" onClick={() => {setPrompt(draft.content);setDraftStatus("");setNotice(false);}}><span>{draft.content}</span><small>{new Date(draft.createdAt).toLocaleDateString(language === "ar" ? "ar-EG" : "en-US")}</small></button><button type="button" className="saved-draft-delete" onClick={() => deleteDraft(draft.id)} aria-label={`${t.deleteDraft}: ${draft.content}`}>{t.deleteDraft}</button></div>)}</div>}{draftStatus === "empty" && <div className="preview-hint" role="status">{rtl ? "اكتب فكرتك أولاً قبل الحفظ." : "Write an idea before saving."}</div>}<div className="window-footer"><span><span className="tiny-live"/> {rtl ? "مساحة تجريبية" : "Preview workspace"}</span><span>FUTRON v0.1</span></div></div>
            </div>
          </div>
        </section>

        <section className="section capabilities" id="capabilities">
          <div className="section-heading"><div><div className="section-tag"><span/>{t.capabilities}</div><h2>{t.capabilityTitle}</h2></div><p>{t.capabilityDesc}</p></div>
          <div className="capability-grid">{capabilities.map((item, index) => {const Icon = capabilityIcons[index]; return <div className="capability-item" key={item}><span><Icon size={19}/></span><b>{item}</b><ArrowUpRight size={15} className="cap-arrow"/></div>;})}</div>
        </section>

        <section className="pricing-section" id="pricing"><div className="pricing-glow"/><div className="section-tag"><span/>{rtl ? "ابدأ رحلتك" : "START YOUR JOURNEY"}</div><h2>{t.ctaTitle}</h2><p>{t.ctaDesc}</p><div className="price-card"><div><span className="free-pill">{t.free}</span><h3>FUTRON <span>STARTER</span></h3><div className="price-value">$0 <small>/ {rtl ? "دائماً" : "forever"}</small></div></div><ul>{t.featureList.map(x => <li key={x}><Check size={15}/>{x}</li>)}</ul><button type="button" onClick={() => setAuthOpen(true)} className="button button-primary price-button">{t.plan}<ArrowUpRight size={17}/></button><small className="coming-note">{t.soon}: {rtl ? "باقي الخدمات" : "More capabilities"}</small></div></section>
      </main>

      {activeModule !== null && (
        <div className="module-detail-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setActiveModule(null); }}>
          <section className="module-detail-panel" role="dialog" aria-modal="true" aria-labelledby="module-detail-title" dir={rtl ? "rtl" : "ltr"}>
            <div className="module-detail-top">
              <span className="module-detail-brand"><Command size={17}/> FUTRON / MODULE 0{activeModule + 1}</span>
              <button type="button" className="module-detail-close" onClick={() => setActiveModule(null)} aria-label={rtl ? "إغلاق" : "Close"}><X size={19}/></button>
            </div>
            <div className="module-detail-icon">{(() => { const DetailIcon = iconMap[activeModule]; return <DetailIcon size={27}/>; })()}</div>
            <span className="module-detail-kicker">{rtl ? "مساحة الوحدة" : "MODULE SPACE"}</span>
            <h2 id="module-detail-title">{t.modules[activeModule][0]}</h2>
            <p className="module-detail-description">{t.modules[activeModule][1]}</p>
            {activeModule === 4 && (
              <div className="marketplace-local-workspace">
                <div className="ai-local-label">{rtl ? "سوق FUTRON التجريبي" : "FUTRON MARKETPLACE PREVIEW"}</div>
                <p className="marketplace-intro">{rtl ? "كتالوج محلي تجريبي للأدوات والقوالب والموارد. العناصر المعروضة أمثلة وليست عروضاً من بائعين حقيقيين." : "A local sample catalog of tools, templates, and resources. Listings are examples, not offers from real sellers."}</p>
                <label className="marketplace-search-label" htmlFor="futron-market-search">{rtl ? "ابحث في السوق" : "Search marketplace"}</label>
                <input id="futron-market-search" value={marketSearch} onChange={event => setMarketSearch(event.target.value)} placeholder={rtl ? "ابحث عن قالب أو أداة أو مورد..." : "Search templates, tools, or resources..."}/>
                <div className="marketplace-filters" role="group" aria-label={rtl ? "تصفية عناصر السوق" : "Marketplace filters"}>
                  {[
                    ["all",rtl ? "الكل" : "All"],
                    ["free",rtl ? "مجاني" : "Free"],
                    ["paid",rtl ? "مدفوع تجريبي" : "Paid concepts"],
                    ["template",rtl ? "قوالب" : "Templates"],
                    ["tool",rtl ? "أدوات" : "Tools"],
                    ["resource",rtl ? "موارد" : "Resources"],
                    ["saved",rtl ? "المحفوظات" : "Saved"]
                  ].map(([value,label]) => <button key={value} type="button" className={marketFilter===value?"active":""} aria-pressed={marketFilter===value} onClick={()=>setMarketFilter(value)}>{label}</button>)}
                </div>
                <div className="marketplace-grid">
                  {visibleMarketItems.map(item => (
                    <article className="marketplace-item" key={item.id}>
                      <div className="marketplace-item-top"><span className="marketplace-item-icon">{item.category==="template"?"▧":item.category==="tool"?"⌘":"✦"}</span><span className={item.price==="free"?"marketplace-price free":"marketplace-price demo"}>{item.price==="free"?(rtl?"مجاني":"FREE"):(rtl?"مدفوع · عرض فقط":"PAID · DEMO ONLY")}</span></div>
                      <span className="marketplace-item-tag">{rtl?item.tagAr:item.tagEn}</span>
                      <h3>{rtl?item.titleAr:item.titleEn}</h3>
                      <p>{rtl?item.descriptionAr:item.descriptionEn}</p>
                      <button type="button" className={savedMarketItems.includes(item.id)?"marketplace-save saved":"marketplace-save"} onClick={()=>toggleMarketSave(item.id)} aria-pressed={savedMarketItems.includes(item.id)}>{savedMarketItems.includes(item.id)?(rtl?"تم الحفظ":"Saved"):(rtl?"حفظ العنصر":"Save item")} <span>{savedMarketItems.includes(item.id)?"★":"☆"}</span></button>
                    </article>
                  ))}
                  {visibleMarketItems.length===0 && <div className="marketplace-empty">{rtl?"لا توجد عناصر تطابق البحث أو التصفية.":"No listings match this search or filter."}</div>}
                </div>
                <p className="ai-local-disclaimer">{rtl?"الكتالوج تجريبي ومحلي. لا توجد عمليات شراء أو مدفوعات أو بائعون حقيقيون، والعناصر المدفوعة مجرد نماذج عرض غير قابلة للشراء.":"This is a local demo catalog. There are no purchases, payments, or real sellers; paid entries are display concepts and cannot be purchased."}</p>
              </div>
            )}
            {activeModule === 5 && (
              <div className="automation-local-workspace">
                <div className="ai-local-label">{rtl ? "منشئ تدفقات العمل المحلي" : "LOCAL WORKFLOW BUILDER"}</div>
                <p className="automation-intro">{rtl ? "صمّم خطوات متتابعة واحفظها على جهازك. هذه نسخة تجريبية لا تتصل بخدمات خارجية." : "Design a sequence of steps and save it on this device. This prototype does not connect to external services."}</p>
                <label htmlFor="futron-automation-name">{rtl ? "اسم التدفق" : "Workflow name"}</label>
                <input id="futron-automation-name" value={automationName} maxLength={70} onChange={event => {setAutomationName(event.target.value);setAutomationStatus("");}} placeholder={rtl ? "مثال: تنظيم طلبات العملاء" : "Example: Organize customer requests"}/>
                <label htmlFor="futron-automation-trigger">{rtl ? "متى يبدأ؟" : "When should it start?"}</label>
                <select id="futron-automation-trigger" value={automationTrigger} onChange={event => {setAutomationTrigger(event.target.value);setAutomationStatus("");}}>
                  <option value="manual">{rtl ? "عند الضغط يدوياً" : "When started manually"}</option>
                  <option value="schedule">{rtl ? "في موعد محدد (تصميم فقط)" : "On a schedule (design only)"}</option>
                  <option value="event">{rtl ? "عند حدوث حدث (تصميم فقط)" : "When an event occurs (design only)"}</option>
                </select>
                <div className="automation-step-heading">{rtl ? "خطوات التدفق" : "Workflow steps"}</div>
                <div className="automation-step-list">
                  {automationStepOptions.map((step,index) => (
                    <label className="automation-step-option" key={step.id}>
                      <input type="checkbox" checked={automationSteps.includes(step.id)} onChange={event => {
                        setAutomationSteps(current => event.target.checked ? [...current,step.id] : current.filter(id => id!==step.id));
                        setAutomationStatus("");
                      }}/>
                      <span className="automation-step-number">0{index+1}</span>
                      <span>{rtl?step.ar:step.en}</span>
                    </label>
                  ))}
                </div>
                <label className="automation-approval">
                  <input type="checkbox" checked={automationApproval} onChange={event => {setAutomationApproval(event.target.checked);setAutomationStatus("");}}/>
                  <span>{rtl ? "أطلب موافقتي قبل أي تنفيذ" : "Require my approval before any execution"}</span>
                </label>
                <div className="automation-actions">
                  <button type="button" className="button button-primary ai-local-submit" disabled={!automationName.trim() || automationSteps.length===0} onClick={saveAutomation}>{rtl?"حفظ التدفق":"Save workflow"} <Check size={15}/></button>
                  <button type="button" className="build-download" disabled={!automationApproval || automationSteps.length===0} onClick={simulateAutomation}>{rtl?"محاكاة بموافقتي":"Simulate with my approval"} <Play size={14}/></button>
                </div>
                {automationStatus && <p className="automation-status" role="status">{automationStatus}</p>}
                {savedAutomations.length>0 && <div className="automation-saved-list">
                  <b>{rtl?"تدفقاتك المحفوظة":"Your saved workflows"}</b>
                  {savedAutomations.map(flow=><div className="automation-saved-item" key={flow.id}><span>{flow.name}</span><small>{flow.steps.length} {rtl?"خطوات":"steps"}</small></div>)}
                </div>}
                <p className="ai-local-disclaimer">{rtl?"المحاكاة تعرض حالة محلية فقط. لا توجد جدولة فعلية أو تكاملات أو تشغيل وكلاء أو إرسال رسائل حالياً.":"Simulation only updates local UI state. No real scheduling, integrations, agent execution, or messages are active."}</p>
              </div>
            )}
            {activeModule === 3 && (() => {
              const courses = academyCourses[language];
              const course = courses.find(item => item.id === academyCourse) ?? courses[0];
              const lesson = course.lessons.find(item => item.id === academyLesson) ?? course.lessons[0];
              const total = courses.reduce((sum,item) => sum + item.lessons.length,0);
              const done = academyCompleted.filter(id => courses.some(item => item.lessons.some(entry => entry.id === id))).length;
              return <div className="academy-local-workspace">
                <div className="ai-local-label">{rtl ? "أكاديمية FUTRON" : "FUTRON ACADEMY"}</div>
                <p className="academy-intro">{rtl ? "مسارات قصيرة للمبتدئين. افتح الدرس، اقرأ الشرح، ونفّذ المهمة بنفسك." : "Beginner-friendly paths. Open a lesson, read the guide, and complete the task yourself."}</p>
                <div className="academy-progress-card"><div><b>{rtl ? "تقدمك الكلي" : "Overall progress"}</b><strong>{done}/{total}</strong></div><div className="academy-progress-track"><span style={{width:`${total ? done/total*100 : 0}%`}}/></div><small>{rtl ? "يُحفظ التقدم على هذا الجهاز فقط." : "Progress is saved on this device only."}</small></div>
                <div className="academy-course-grid">{courses.map(item => {const count=item.lessons.filter(entry=>academyCompleted.includes(entry.id)).length;return <button type="button" key={item.id} className={academyCourse===item.id?"academy-course-card selected":"academy-course-card"} onClick={()=>{setAcademyCourse(item.id);setAcademyLesson(item.lessons[0].id);}}><span className="academy-course-level">{item.level}</span><b>{item.title}</b><small>{item.summary}</small><span className="academy-course-count">{count}/{item.lessons.length} {rtl?"دروس مكتملة":"lessons complete"}</span><span className="academy-course-track"><i style={{width:`${count/item.lessons.length*100}%`}}/></span></button>;})}</div>
                <div className="academy-lesson-layout"><div className="academy-lesson-list"><b>{rtl?"دروس المسار":"Course lessons"}</b>{course.lessons.map((item,index)=><button type="button" key={item.id} className={academyLesson===item.id?"academy-lesson-link active":"academy-lesson-link"} onClick={()=>setAcademyLesson(item.id)}><span>{String(index+1).padStart(2,"0")}</span><span>{item.title}</span>{academyCompleted.includes(item.id)&&<Check size={15}/>}</button>)}</div>
                <article className="academy-lesson-content"><span className="academy-lesson-eyebrow">{rtl?"الدرس":"LESSON"} · {String(course.lessons.findIndex(item=>item.id===lesson.id)+1).padStart(2,"0")}</span><h3>{lesson.title}</h3><p>{lesson.body}</p><div className="academy-task"><b>{rtl?"مهمتك العملية":"PRACTICE TASK"}</b><p>{lesson.task}</p></div><button type="button" className={academyCompleted.includes(lesson.id)?"button academy-complete done":"button button-primary academy-complete"} onClick={()=>toggleAcademyLesson(lesson.id)}>{academyCompleted.includes(lesson.id)?(rtl?"إلغاء إكمال الدرس":"Mark as not complete"):(rtl?"علّمت الدرس كمكتمل":"Mark lesson complete")} <Check size={16}/></button>{!academyStorageReady&&<small className="academy-storage-warning">{rtl?"تعذر حفظ التقدم محلياً؛ قد لا يُحفظ التغيير.":"Could not save progress locally; this change may not persist."}</small>}</article></div>
                <p className="ai-local-disclaimer">{rtl?"المحتوى التمهيدي يعمل دون اتصال بعد تحميل الصفحة. لا يوجد مدرس AI أو شهادات معتمدة حالياً.":"Introductory content works offline after the page loads. No AI tutor or accredited certificates are available yet."}</p>
              </div>;
            })()}
            {activeModule === 2 && (
              <div className="creative-local-workspace">
                <div className="ai-local-label">{rtl ? "استوديو الإبداع المحلي" : "LOCAL CREATIVE STUDIO"}</div>
                <p className="creative-intro">{rtl ? "جهّز موجزاً إبداعياً منظماً قبل البدء في التصميم أو كتابة المحتوى." : "Prepare a clear creative brief before designing or producing content."}</p>
                <label htmlFor="futron-creative-title">{rtl ? "عنوان الفكرة" : "Idea title"}</label>
                <input id="futron-creative-title" value={creativeTitle} onChange={event => { setCreativeTitle(event.target.value); setCreativeBrief(""); }} maxLength={90} placeholder={rtl ? "مثال: حملة إطلاق منتج جديد" : "Example: New product launch campaign"}/>
                <label htmlFor="futron-creative-format">{rtl ? "نوع المحتوى" : "Content format"}</label>
                <select id="futron-creative-format" value={creativeFormat} onChange={event => { setCreativeFormat(event.target.value); setCreativeBrief(""); }}>
                  <option value="social">{rtl ? "منشور وسائل التواصل" : "Social media post"}</option>
                  <option value="video">{rtl ? "فيديو قصير" : "Short video"}</option>
                  <option value="article">{rtl ? "مقال أو مدونة" : "Article or blog"}</option>
                  <option value="brand">{rtl ? "هوية أو حملة علامة تجارية" : "Brand identity or campaign"}</option>
                </select>
                <label htmlFor="futron-creative-audience">{rtl ? "الجمهور المستهدف" : "Target audience"}</label>
                <input id="futron-creative-audience" value={creativeAudience} onChange={event => { setCreativeAudience(event.target.value); setCreativeBrief(""); }} maxLength={140} placeholder={rtl ? "من تريد الوصول إليه؟" : "Who do you want to reach?"}/>
                <label htmlFor="futron-creative-goal">{rtl ? "الهدف والرسالة الأساسية" : "Goal and key message"}</label>
                <textarea id="futron-creative-goal" value={creativeGoal} onChange={event => { setCreativeGoal(event.target.value); setCreativeBrief(""); }} rows={4} maxLength={1000} placeholder={rtl ? "ما الذي تريد أن يفهمه أو يفعله الجمهور؟" : "What should the audience understand or do?"}/>
                <button type="button" className="button button-primary ai-local-submit" disabled={!creativeTitle.trim() || !creativeAudience.trim() || !creativeGoal.trim()} onClick={() => {
                  const formats: Record<string, {ar:string;en:string}> = {
                    social: {ar:"منشور وسائل التواصل",en:"Social media post"},
                    video: {ar:"فيديو قصير",en:"Short video"},
                    article: {ar:"مقال أو مدونة",en:"Article or blog"},
                    brand: {ar:"هوية أو حملة علامة تجارية",en:"Brand identity or campaign"}
                  };
                  const format = formats[creativeFormat] ?? formats.social;
                  const brief = rtl
                    ? `# ${creativeTitle.trim()}\n\n- نوع المحتوى: ${format.ar}\n- الجمهور: ${creativeAudience.trim()}\n- الهدف والرسالة: ${creativeGoal.trim()}\n\n## هيكل العمل المقترح\n1. تحديد الفكرة الرئيسية والنبرة المناسبة.\n2. جمع المراجع والأصول والتأكد من حقوق استخدامها.\n3. إعداد مسودة أولى ومراجعة وضوح الرسالة.\n4. تحسين النسخة وتجهيز المقاسات أو التنسيق المطلوب.\n5. مراجعة الجودة وإتاحة المحتوى قبل النشر.\n\n## قائمة مراجعة\n- [ ] الرسالة واضحة ومناسبة للجمهور.\n- [ ] المراجع والمواد مسموح باستخدامها.\n- [ ] تمت مراجعة النص والهوية البصرية.\n- [ ] النسخة النهائية جاهزة للمراجعة البشرية.\n\nملاحظة: تم إنشاء هذا الموجز محلياً؛ لم يتم توليد صور أو فيديو أو الاتصال بخدمة خارجية.`
                    : `# ${creativeTitle.trim()}\n\n- Format: ${format.en}\n- Audience: ${creativeAudience.trim()}\n- Goal and key message: ${creativeGoal.trim()}\n\n## Suggested production workflow\n1. Define the core idea and appropriate tone.\n2. Collect references and assets; verify usage rights.\n3. Prepare a first draft and review message clarity.\n4. Refine the content and prepare required dimensions or formatting.\n5. Run a quality review and submit for human approval.\n\n## Review checklist\n- [ ] The message is clear and audience-appropriate.\n- [ ] References and assets are cleared for use.\n- [ ] Copy and visual identity have been reviewed.\n- [ ] The final version is ready for human review.\n\nNote: This brief was created locally; no images or video were generated and no external service was contacted.`;
                  setCreativeBrief(brief);
                }}>{rtl ? "إنشاء موجز المحتوى" : "Create content brief"} <ArrowUpRight size={16}/></button>
                {creativeBrief && <div className="creative-brief-result" role="status">
                  <b>{rtl ? "موجزك الإبداعي" : "Your creative brief"}</b>
                  <pre>{creativeBrief}</pre>
                  <button type="button" className="build-download" onClick={() => {
                    const blob = new Blob([creativeBrief], {type:"text/markdown;charset=utf-8"});
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = "futron-creative-brief.md";
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                    URL.revokeObjectURL(url);
                  }}>{rtl ? "تحميل الموجز كملف Markdown" : "Download brief as Markdown"} <FileText size={15}/></button>
                </div>}
                <p className="ai-local-disclaimer">{rtl ? "أداة تنظيم محلية مجانية. لا تنشئ صوراً أو فيديو ولا تستخدم نموذج AI حالياً." : "A free local planning tool. It does not create images or videos or use an AI model yet."}</p>
              </div>
            )}
            {activeModule === 1 && (
              <div className="build-local-workspace">
                <div className="ai-local-label">{rtl ? "استوديو تطوير محلي" : "LOCAL DEVELOPMENT STUDIO"}</div>
                <label htmlFor="futron-project-name">{rtl ? "اسم المشروع" : "Project name"}</label>
                <input id="futron-project-name" value={projectName} onChange={event => { setProjectName(event.target.value); setProjectPlan(""); }} maxLength={60} placeholder={rtl ? "مثال: متجري الإلكتروني" : "Example: My online store"}/>
                <label htmlFor="futron-project-idea">{rtl ? "اشرح فكرتك باختصار" : "Describe your idea"}</label>
                <textarea id="futron-project-idea" value={projectIdea} onChange={event => { setProjectIdea(event.target.value); setProjectPlan(""); }} rows={4} maxLength={1200} placeholder={rtl ? "ما المشكلة التي يحلها المشروع؟ ومن سيستخدمه؟" : "What problem will it solve, and who will use it?"}/>
                <button type="button" className="button button-primary ai-local-submit" disabled={!projectName.trim() || !projectIdea.trim()} onClick={() => setProjectPlan(projectIdea.trim())}>{rtl ? "جهّز خطة المشروع" : "Create project plan"} <ArrowUpRight size={16}/></button>
                {projectPlan && <div className="build-plan-result" role="status">
                  <b>{rtl ? "خطة بداية المشروع" : "Project starter plan"}</b>
                  <h4>{projectName.trim()}</h4>
                  <p>{projectPlan}</p>
                  <ol>{(rtl ? ["تحديد المستخدمين والهدف الأساسي","رسم الصفحات والوظائف المطلوبة","اختيار التقنيات وتجهيز هيكل المشروع","تنفيذ الوظائف الأساسية","اختبار الاستخدام والأمان قبل الإطلاق"] : ["Define users and the primary goal","Map required pages and features","Choose the stack and scaffold the project","Implement the core features","Test usability and security before launch"]).map(step => <li key={step}>{step}</li>)}</ol>
                  <button type="button" className="build-download" onClick={() => {
                    const heading = rtl ? "خطة مشروع FUTRON" : "FUTRON Project Plan";
                    const steps = rtl ? ["تحديد المستخدمين والهدف الأساسي","رسم الصفحات والوظائف المطلوبة","اختيار التقنيات وتجهيز هيكل المشروع","تنفيذ الوظائف الأساسية","اختبار الاستخدام والأمان قبل الإطلاق"] : ["Define users and the primary goal","Map required pages and features","Choose the stack and scaffold the project","Implement the core features","Test usability and security before launch"];
                    const markdown = `# ${projectName.trim()}\n\n## ${heading}\n\n${projectPlan}\n\n## ${rtl ? "خطوات التنفيذ" : "Implementation steps"}\n\n${steps.map((step, index) => `${index + 1}. [ ] ${step}`).join("\n")}\n\n---\n${rtl ? "تم إنشاء هذه الخطة محلياً بواسطة FUTRON. لم يتم إنشاء كود أو الاتصال بخدمة خارجية." : "Generated locally by FUTRON. No code was generated and no external service was contacted."}\n`;
                    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = `${projectName.trim().replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "futron-project"}-plan.md`;
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                    URL.revokeObjectURL(url);
                  }}>{rtl ? "تحميل الخطة كملف Markdown" : "Download plan as Markdown"} <FileText size={15}/></button>
                  <small>{rtl ? "هذه خطة تنظيمية أولية فقط؛ لم يتم إنشاء ملفات كود أو تشغيل أدوات بناء." : "This is an initial planning document only; no source files were generated and no build tools ran."}</small>
                </div>}

                <div className="project-workspace">
                  <div className="ai-local-label">{rtl?"إدارة المشاريع ومساحات العمل":"PROJECTS & WORKSPACES"}</div>
                  <p className="workspace-intro">{rtl?"حوّل الفكرة إلى مشروع محفوظ، وأضف المهام والملاحظات وتابع التقدم.":"Turn your idea into a saved project, add tasks and notes, and track progress."}</p>
                  <button type="button" className="button button-primary ai-local-submit" disabled={!projectName.trim()||!projectIdea.trim()} onClick={createWorkspaceProject}>{rtl?"إنشاء مساحة عمل من الفكرة الحالية":"Create workspace from current idea"} <Plus size={15}/></button>
                  {workspaceProjects.length>0&&<>
                    <label htmlFor="futron-workspace-select">{rtl?"مشروعاتك":"Your projects"}</label>
                    <select id="futron-workspace-select" value={selectedWorkspaceProject} onChange={e=>{setSelectedWorkspaceProject(e.target.value);const p=workspaceProjects.find(x=>x.id===e.target.value);setWorkspaceNote(p?.notes??"");setWorkspaceStatus("");}}>
                      {workspaceProjects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </>}
                  {currentWorkspaceProject&&<>
                    <div className="workspace-project-summary"><b>{currentWorkspaceProject.name}</b><span>{currentWorkspaceProject.tasks.filter(t=>t.done).length}/{currentWorkspaceProject.tasks.length} {rtl?"مهام مكتملة":"tasks complete"}</span></div>
                    <div className="workspace-progress"><i style={{width:`${currentWorkspaceProject.tasks.length?currentWorkspaceProject.tasks.filter(t=>t.done).length/currentWorkspaceProject.tasks.length*100:0}%`}}/></div>
                    <label htmlFor="futron-workspace-task">{rtl?"إضافة مهمة":"Add a task"}</label>
                    <div className="workspace-task-entry"><input id="futron-workspace-task" value={workspaceTask} maxLength={120} onChange={e=>setWorkspaceTask(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addWorkspaceTask();}} placeholder={rtl?"اكتب المهمة...":"Write a task..."}/><button type="button" disabled={!workspaceTask.trim()} onClick={addWorkspaceTask} aria-label={rtl?"إضافة مهمة":"Add task"}><Plus size={17}/></button></div>
                    <div className="workspace-task-list">
                      {currentWorkspaceProject.tasks.map(task=><label className="workspace-task" key={task.id}><input type="checkbox" checked={task.done} onChange={e=>updateCurrentWorkspace({tasks:currentWorkspaceProject.tasks.map(t=>t.id===task.id?{...t,done:e.target.checked}:t)})}/><span className={task.done?"done":""}>{task.title}</span><button type="button" aria-label={rtl?"حذف المهمة":"Delete task"} onClick={()=>updateCurrentWorkspace({tasks:currentWorkspaceProject.tasks.filter(t=>t.id!==task.id)})}><X size={14}/></button></label>)}
                      {currentWorkspaceProject.tasks.length===0&&<small>{rtl?"لا توجد مهام بعد. أضف أول مهمة للبدء.":"No tasks yet. Add your first task to get started."}</small>}
                    </div>
                    <label htmlFor="futron-workspace-notes">{rtl?"ملاحظات المشروع":"Project notes"}</label>
                    <textarea id="futron-workspace-notes" rows={4} maxLength={3000} value={workspaceNote} onChange={e=>setWorkspaceNote(e.target.value)} placeholder={rtl?"سجل القرارات والأفكار المهمة...":"Record decisions and useful ideas..."}/>
                    <button type="button" className="build-download" onClick={()=>updateCurrentWorkspace({notes:workspaceNote})}>{rtl?"حفظ الملاحظات":"Save notes"} <Check size={14}/></button>
                  </>}
                  {workspaceStatus&&<p className="automation-status" role="status">{workspaceStatus}</p>}
                  <p className="ai-local-disclaimer">{rtl?"المشروعات والمهام والملاحظات محفوظة محلياً على هذا الجهاز فقط، وليست متزامنة مع السحابة.":"Projects, tasks, and notes are stored locally on this device only and are not cloud-synced."}</p>
                </div>
                <p className="ai-local-disclaimer">{rtl ? "الأدوات هنا تعمل محلياً على جهازك. ربط محرر الكود والبناء الفعلي سيأتي لاحقاً." : "These tools run locally in your browser. A connected code editor and real build system will come later."}</p>
              </div>
            )}
            {activeModule === 0 && (
              <div className="ai-local-workspace">
                <div className="ai-local-label">{rtl ? "مساحة تجربة محلية" : "LOCAL WORKSPACE PREVIEW"}</div>
                <label htmlFor="futron-ai-idea">{rtl ? "اكتب فكرتك أو المهمة التي تريد تنظيمها" : "Describe the idea or task you want to organize"}</label>
                <textarea id="futron-ai-idea" value={aiPrompt} onChange={event => { setAiPrompt(event.target.value); setAiPreview(""); }} rows={4} placeholder={rtl ? "مثال: أريد إنشاء متجر إلكتروني..." : "Example: I want to build an online store..."}/>
                <button type="button" className="button button-primary ai-local-submit" disabled={!aiPrompt.trim()} onClick={() => setAiPreview(aiPrompt.trim())}>{rtl ? "إنشاء معاينة للمهمة" : "Preview task"} <ArrowUpRight size={16}/></button>
                {aiPreview && <div className="ai-local-result" role="status"><b>{rtl ? "مسودتك المحلية" : "Your local draft"}</b><p>{aiPreview}</p><small>{rtl ? "تم عرض النص على هذا الجهاز فقط. لم يتم الاتصال بنموذج ذكاء اصطناعي أو إرسال بيانات." : "Displayed on this device only. No AI model was contacted and no data was sent."}</small></div>}
                <p className="ai-local-disclaimer">{rtl ? "هذه تجربة واجهة تعمل محلياً فقط، وليست مساعداً ذكياً متصلاً بعد." : "This is a local interface prototype, not a connected AI assistant yet."}</p>
              </div>
            )}
            <div className="module-detail-status"><span className="module-status-dot"/>{rtl ? "واجهة الوحدة قيد التطوير" : "Module interface in development"}</div>
            <div className="module-detail-features">
              {moduleDetails[language][activeModule].map((feature, index) => <div className="module-detail-feature" key={feature}><span>0{index + 1}</span><b>{feature}</b><Check size={16}/></div>)}
            </div>
            <p className="module-detail-note">{rtl ? "فتح الوحدة يتم مباشرة الآن. الوظائف المتصلة بالذكاء الاصطناعي أو الخدمات الخارجية ستظهر هنا بعد ربطها واختبارها." : "The module opens directly here. AI-powered and external services will appear once they are connected and tested."}</p>
            <button type="button" className="button button-primary module-detail-back" onClick={() => setActiveModule(null)}>{rtl ? "العودة إلى المنصة" : "Back to platform"} <ArrowLeft size={16}/></button>
          </section>
        </div>
      )}
      <footer id="about"><a className="brand" href="#home"><span className="brand-mark"><Command size={19}/></span><span className="brand-name">FUTRON<span className="brand-dot">.</span></span></a><span className="footer-motto">{t.footer}</span><span className="footer-note">{t.footerNote}</span><span className="copyright">© 2026 FUTRON</span></footer>
      {authOpen && <LoginPage language={language} onClose={() => setAuthOpen(false)} />}
    </div>
  );
}