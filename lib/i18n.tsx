"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Lang = "en" | "ar";
export type Localized = { en: string; ar: string };

const STORAGE_KEY = "clearhealth.lang";

export function loc(value: Localized, lang: Lang): string {
  return value[lang];
}

// ---- Translation dictionary ----------------------------------------------

const DICT = {
  nav: {
    dashboard: { en: "Dashboard", ar: "لوحة التحكم" },
    patients: { en: "Patients", ar: "المرضى" },
    appointments: { en: "Appointments", ar: "المواعيد" },
    billing: { en: "Billing", ar: "الفواتير" },
    staff: { en: "Doctors & Staff", ar: "الكادر الطبي" },
    records: { en: "Records", ar: "السجلات" },
    assistant: { en: "AI Assistant", ar: "المساعد الذكي" },
    settings: { en: "Settings", ar: "الإعدادات" },
    practiceCRM: { en: "Practice CRM", ar: "نظام إدارة العيادة" },
    practiceManager: { en: "Practice Manager", ar: "مديرة العيادة" },
  },
  common: {
    search: { en: "Search patients, invoices, records…", ar: "ابحث عن المرضى أو الفواتير أو السجلات…" },
    viewAll: { en: "View all", ar: "عرض الكل" },
    add: { en: "Add", ar: "إضافة" },
    export: { en: "Export", ar: "تصدير" },
    save: { en: "Save changes", ar: "حفظ التغييرات" },
    reset: { en: "Reset", ar: "إعادة تعيين" },
    saved: { en: "Saved", ar: "تم الحفظ" },
    all: { en: "All", ar: "الكل" },
    status: { en: "Status", ar: "الحالة" },
    of: { en: "of", ar: "من" },
    showing: { en: "Showing", ar: "عرض" },
    years: { en: "y", ar: "سنة" },
    noMatch: { en: "No results match your filters.", ar: "لا توجد نتائج مطابقة." },
    download: { en: "Download", ar: "تنزيل" },
    min: { en: "min", ar: "دقيقة" },
  },
  topbar: {
    today: { en: "Saturday, June 27, 2026", ar: "السبت، ٢٧ يونيو ٢٠٢٦" },
  },
  apptType: {
    "New Patient": { en: "New Patient", ar: "مريض جديد" },
    "Follow-up": { en: "Follow-up", ar: "مراجعة" },
    Annual: { en: "Annual", ar: "فحص سنوي" },
    Urgent: { en: "Urgent", ar: "طارئ" },
  },
  apptStatus: {
    Confirmed: { en: "Confirmed", ar: "مؤكد" },
    "Checked In": { en: "Checked In", ar: "تم الحضور" },
    "No Show": { en: "No Show", ar: "لم يحضر" },
    Completed: { en: "Completed", ar: "مكتمل" },
  },
  claimStatus: {
    Submitted: { en: "Submitted", ar: "مُقدّم" },
    Approved: { en: "Approved", ar: "مقبول" },
    Denied: { en: "Denied", ar: "مرفوض" },
    Pending: { en: "Pending", ar: "قيد الانتظار" },
  },
  docType: {
    "Visit Note": { en: "Visit Note", ar: "تقرير زيارة" },
    "Lab Result": { en: "Lab Result", ar: "نتيجة مختبر" },
    Imaging: { en: "Imaging", ar: "أشعة" },
    Referral: { en: "Referral", ar: "إحالة" },
    Consent: { en: "Consent", ar: "موافقة" },
  },
  role: {
    MD: { en: "Physician", ar: "طبيب" },
    NP: { en: "Nurse Practitioner", ar: "ممارس تمريض" },
    RN: { en: "Registered Nurse", ar: "ممرض مسجّل" },
    Admin: { en: "Administrative", ar: "إداري" },
  },
  staffStatus: {
    "On duty": { en: "On duty", ar: "في الخدمة" },
    "Off today": { en: "Off today", ar: "إجازة اليوم" },
    "On leave": { en: "On leave", ar: "في إجازة" },
  },
  dashboard: {
    title: { en: "Dashboard", ar: "لوحة التحكم" },
    overview: { en: "Practice overview", ar: "نظرة عامة على العيادة" },
    newAppt: { en: "New Appointment", ar: "موعد جديد" },
    seenToday: { en: "Patients Seen Today", ar: "المرضى اليوم" },
    apptsWeek: { en: "Appointments This Week", ar: "مواعيد هذا الأسبوع" },
    outstanding: { en: "Outstanding Invoices", ar: "فواتير مستحقة" },
    newPatients: { en: "New Patients (Jun)", ar: "مرضى جدد (يونيو)" },
    revenue: { en: "Revenue (Jun)", ar: "الإيرادات (يونيو)" },
    vsYesterday: { en: "vs. yesterday", ar: "عن الأمس" },
    vsLastWeek: { en: "vs. last week", ar: "عن الأسبوع الماضي" },
    unpaidClaims: { en: "unpaid claims", ar: "مطالبات غير مدفوعة" },
    vsMay: { en: "vs. May", ar: "عن مايو" },
    momGrowth: { en: "MoM growth", ar: "نمو شهري" },
    apptsByDay: { en: "Appointments by Day", ar: "المواعيد حسب اليوم" },
    revenue12: { en: "Revenue — Last 12 Months", ar: "الإيرادات — آخر ١٢ شهراً" },
    todaysSchedule: { en: "Today's Schedule", ar: "جدول اليوم" },
  },
  patients: {
    title: { en: "Patients", ar: "المرضى" },
    subtitle: { en: "total patients in your practice", ar: "إجمالي المرضى في العيادة" },
    add: { en: "Add Patient", ar: "إضافة مريض" },
    search: { en: "Search by name, ID, email, or phone…", ar: "ابحث بالاسم أو الرقم أو البريد أو الهاتف…" },
    allInsurance: { en: "All insurance", ar: "كل التأمينات" },
    allStatus: { en: "All status", ar: "كل الحالات" },
    active: { en: "Active", ar: "نشط" },
    inactive: { en: "Inactive", ar: "غير نشط" },
    id: { en: "Patient ID", ar: "رقم المريض" },
    name: { en: "Name", ar: "الاسم" },
    dob: { en: "DOB", ar: "تاريخ الميلاد" },
    phone: { en: "Phone", ar: "الهاتف" },
    insurance: { en: "Insurance", ar: "التأمين" },
    lastVisit: { en: "Last Visit", ar: "آخر زيارة" },
    nextAppt: { en: "Next Appt", ar: "الموعد القادم" },
    balance: { en: "Balance", ar: "الرصيد" },
  },
  detail: {
    back: { en: "Back to patients", ar: "العودة إلى المرضى" },
    balanceOwed: { en: "Balance owed", ar: "الرصيد المستحق" },
    schedule: { en: "Schedule visit", ar: "حجز موعد" },
    demographics: { en: "Demographics", ar: "البيانات الشخصية" },
    phone: { en: "Phone", ar: "الهاتف" },
    email: { en: "Email", ar: "البريد الإلكتروني" },
    address: { en: "Address", ar: "العنوان" },
    insurance: { en: "Insurance", ar: "التأمين" },
    memberId: { en: "Member ID", ar: "رقم العضوية" },
    allergies: { en: "Allergies", ar: "الحساسية" },
    overview: { en: "Overview", ar: "نظرة عامة" },
    visits: { en: "Visits", ar: "الزيارات" },
    prescriptions: { en: "Prescriptions", ar: "الوصفات" },
    documents: { en: "Documents", ar: "المستندات" },
    billing: { en: "Billing", ar: "الفواتير" },
    activeDiagnoses: { en: "Active Diagnoses", ar: "التشخيصات الحالية" },
    diagnosed: { en: "Diagnosed", ar: "تم التشخيص" },
    currentMeds: { en: "Current Medications", ar: "الأدوية الحالية" },
    refillsLeft: { en: "refills left", ar: "إعادة صرف متبقية" },
    noRx: { en: "No active prescriptions.", ar: "لا توجد وصفات نشطة." },
    medication: { en: "Medication", ar: "الدواء" },
    dose: { en: "Dose", ar: "الجرعة" },
    frequency: { en: "Frequency", ar: "التكرار" },
    refills: { en: "Refills", ar: "إعادة الصرف" },
    invoice: { en: "Invoice", ar: "الفاتورة" },
    date: { en: "Date", ar: "التاريخ" },
    claim: { en: "Claim", ar: "المطالبة" },
  },
  appointments: {
    title: { en: "Appointments", ar: "المواعيد" },
    weekOf: { en: "Week of June 22–28, 2026", ar: "أسبوع ٢٢–٢٨ يونيو ٢٠٢٦" },
    scheduled: { en: "scheduled", ar: "موعد مجدول" },
    newAppt: { en: "New Appointment", ar: "موعد جديد" },
    calendar: { en: "Calendar", ar: "التقويم" },
    list: { en: "List", ar: "قائمة" },
    day: { en: "Day", ar: "يوم" },
    week: { en: "Week", ar: "أسبوع" },
    month: { en: "Month", ar: "شهر" },
    today: { en: "Today", ar: "اليوم" },
    noAppts: { en: "No appointments", ar: "لا مواعيد" },
    apptsToday: { en: "appointments today", ar: "مواعيد اليوم" },
    date: { en: "Date", ar: "التاريخ" },
    time: { en: "Time", ar: "الوقت" },
    patient: { en: "Patient", ar: "المريض" },
    doctor: { en: "Doctor", ar: "الطبيب" },
    type: { en: "Type", ar: "النوع" },
    room: { en: "Room", ar: "الغرفة" },
  },
  billing: {
    title: { en: "Billing & Claims", ar: "الفواتير والمطالبات" },
    invoices: { en: "invoices", ar: "فاتورة" },
    deniedAttention: { en: "denied claims need attention", ar: "مطالبات مرفوضة تحتاج متابعة" },
    allClaims: { en: "All claims", ar: "كل المطالبات" },
    invoiceNo: { en: "Invoice #", ar: "رقم الفاتورة" },
    patient: { en: "Patient", ar: "المريض" },
    date: { en: "Date", ar: "التاريخ" },
    services: { en: "Services", ar: "الخدمات" },
    claim: { en: "Claim", ar: "المطالبة" },
    balance: { en: "Balance", ar: "الرصيد" },
    total: { en: "Total", ar: "الإجمالي" },
    totalBilled: { en: "Total Billed (Jun)", ar: "إجمالي الفوترة (يونيو)" },
    collected: { en: "Collected", ar: "المحصّل" },
    outstanding: { en: "Outstanding Balance", ar: "الرصيد المستحق" },
    claimsByStatus: { en: "Claims by Status", ar: "المطالبات حسب الحالة" },
  },
  staff: {
    title: { en: "Doctors & Staff", ar: "الكادر الطبي" },
    members: { en: "team members", ar: "عضو في الفريق" },
    onDutyToday: { en: "on duty today", ar: "في الخدمة اليوم" },
    add: { en: "Add Staff", ar: "إضافة موظف" },
    allRoles: { en: "All roles", ar: "كل المسميات" },
    physicians: { en: "Physicians (MD)", ar: "الأطباء" },
    nps: { en: "Nurse Practitioners", ar: "ممارسو التمريض" },
    rns: { en: "Registered Nurses", ar: "الممرضون" },
    admin: { en: "Administrative", ar: "الإداريون" },
    patientsThisMonth: { en: "Patients this month", ar: "مرضى هذا الشهر" },
  },
  records: {
    title: { en: "Medical Records", ar: "السجلات الطبية" },
    subtitle: {
      en: "documents · visit notes, labs, imaging & referrals (demo data — no real PHI)",
      ar: "مستند · تقارير زيارات ومختبرات وأشعة وإحالات (بيانات تجريبية — لا معلومات حقيقية)",
    },
    search: { en: "Search documents or patients…", ar: "ابحث في المستندات أو المرضى…" },
    allTypes: { en: "All types", ar: "كل الأنواع" },
  },
  assistant: {
    title: { en: "ClearHealth AI Agent", ar: "مساعد كلير هيلث الذكي" },
    subtitle: {
      en: "Ask questions about your practice data in plain English.",
      ar: "اسأل عن بيانات عيادتك بلغة طبيعية.",
    },
    addKey: { en: "Add API Key to Activate", ar: "أضف مفتاح API للتفعيل" },
    active: { en: "Active", ar: "مُفعّل" },
    example: { en: "Example conversation", ar: "محادثة توضيحية" },
    q1: {
      en: "Which patients haven't been seen in over 6 months?",
      ar: "أي المرضى لم تتم مراجعتهم منذ أكثر من ٦ أشهر؟",
    },
    a1intro: {
      en: "I found 3 patients with no visit since before December 27, 2025:",
      ar: "وجدت ٣ مرضى بدون زيارة منذ ما قبل ٢٧ ديسمبر ٢٠٢٥:",
    },
    a1note1: { en: "Type 2 diabetes — overdue for A1C", ar: "سكري النوع الثاني — متأخر عن فحص السكر التراكمي" },
    a1note2: { en: "Hypertension — marked inactive", ar: "ضغط الدم — مُعلّم كغير نشط" },
    a1note3: { en: "GERD follow-up recommended", ar: "يُنصح بمراجعة ارتجاع المريء" },
    a1follow: {
      en: "Want me to draft recall messages for these patients?",
      ar: "هل تريد أن أصيغ رسائل تذكير لهؤلاء المرضى؟",
    },
    q2: { en: "What's our no-show rate this month?", ar: "ما نسبة عدم الحضور هذا الشهر؟" },
    a2intro: {
      en: "Your no-show rate for June is 6.8% — 14 missed appointments out of 206 booked.",
      ar: "نسبة عدم الحضور في يونيو هي ٦.٨٪ — ١٤ موعداً فائتاً من أصل ٢٠٦ محجوزة.",
    },
    a2down: { en: "Down from 8.1% in May (−1.3 pts)", ar: "انخفاضاً من ٨.١٪ في مايو (−١.٣ نقطة)" },
    a2tip: {
      en: "Urgent visits have the highest no-show rate (11%). Automated SMS reminders 24h prior could help reduce this further.",
      ar: "الزيارات الطارئة لديها أعلى نسبة عدم حضور (١١٪). تذكير تلقائي بالرسائل قبل ٢٤ ساعة قد يساعد في خفضها.",
    },
    q3: { en: "Summarize Dr. Al-Hashem's schedule for tomorrow.", ar: "لخّص جدول د. الهاشم ليوم غد." },
    a3intro: {
      en: "Dr. Khaled Al-Hashem has 5 appointments tomorrow (Sun, Jun 28) — 3h 20m of booked time:",
      ar: "د. خالد الهاشم لديه ٥ مواعيد غداً (الأحد ٢٨ يونيو) — ٣ ساعات و٢٠ دقيقة محجوزة:",
    },
    a3gap: {
      en: "There's a 1h 15m gap between 12:00 and 1:30 PM if you need to fit in an urgent visit.",
      ar: "هناك فجوة ساعة و١٥ دقيقة بين ١٢:٠٠ و١:٣٠ ظهراً إذا احتجت إدراج زيارة طارئة.",
    },
    composer: { en: "Ask about your practice data…", ar: "اسأل عن بيانات عيادتك…" },
    composerLocked: { en: "Ask about your practice data… (locked)", ar: "اسأل عن بيانات عيادتك… (مقفل)" },
    s1: { en: "Which patients are overdue for a visit?", ar: "أي المرضى متأخرون عن زيارة؟" },
    s2: { en: "Show me denied insurance claims", ar: "أظهر المطالبات المرفوضة" },
    s3: { en: "What's driving revenue this quarter?", ar: "ما الذي يقود الإيرادات هذا الربع؟" },
    bannerLocked: {
      en: "Connect your API key in Settings to activate live responses.",
      ar: "اربط مفتاح API في الإعدادات لتفعيل الردود المباشرة.",
    },
    bannerActiveA: { en: "Connected and live · running on", ar: "متصل ومباشر · يعمل على" },
    bannerActiveB: {
      en: ". Responses query your practice data in real time.",
      ar: ". الردود تستعلم بيانات عيادتك مباشرة.",
    },
    askAi: { en: "Ask AI", ar: "اسأل المساعد" },
  },
  settings: {
    title: { en: "Settings", ar: "الإعدادات" },
    subtitle: {
      en: "Customize this CRM for any practice. Changes save to your browser and update the app live.",
      ar: "خصّص هذا النظام لأي عيادة. تُحفظ التغييرات في متصفحك وتُحدّث التطبيق فوراً.",
    },
    branding: { en: "Clinic & Branding", ar: "العيادة والهوية" },
    brandingDesc: { en: "Identity shown across the CRM.", ar: "الهوية الظاهرة في النظام." },
    clinicName: { en: "Clinic name", ar: "اسم العيادة" },
    tagline: { en: "Tagline", ar: "الشعار" },
    colorTheme: { en: "Color theme", ar: "لون الواجهة" },
    contactHours: { en: "Contact & Hours", ar: "التواصل والأوقات" },
    phone: { en: "Phone", ar: "الهاتف" },
    email: { en: "Email", ar: "البريد الإلكتروني" },
    address: { en: "Address", ar: "العنوان" },
    hours: { en: "Hours", ar: "أوقات العمل" },
    providers: { en: "Providers", ar: "الأطباء" },
    providersDesc: { en: "Doctors and clinicians in the roster.", ar: "الأطباء والممارسون في القائمة." },
    providerName: { en: "Provider name", ar: "اسم الطبيب" },
    specialty: { en: "Specialty", ar: "التخصص" },
    addProvider: { en: "Add provider", ar: "إضافة طبيب" },
    specialties: { en: "Specialties", ar: "التخصصات" },
    addSpecialty: { en: "Add a specialty…", ar: "أضف تخصصاً…" },
    insurance: { en: "Insurance Providers Accepted", ar: "شركات التأمين المقبولة" },
    addInsurance: { en: "Add an insurance provider…", ar: "أضف شركة تأمين…" },
    aiIntegration: { en: "AI Integration", ar: "تكامل الذكاء الاصطناعي" },
    aiDesc: {
      en: "Power the ClearHealth AI Agent with your own Anthropic key.",
      ar: "شغّل المساعد الذكي بمفتاح Anthropic الخاص بك.",
    },
    active: { en: "Active", ar: "مُفعّل" },
    inactive: { en: "Inactive", ar: "غير مُفعّل" },
    apiKey: { en: "Anthropic API Key", ar: "مفتاح Anthropic API" },
    keyHelper: {
      en: "Your key is stored locally and never sent to our servers. Get a key at",
      ar: "يُحفظ مفتاحك محلياً ولا يُرسل إلى خوادمنا أبداً. احصل على مفتاح من",
    },
    aiModel: { en: "AI Model", ar: "نموذج الذكاء الاصطناعي" },
    enableAssistant: { en: "Enable AI Assistant", ar: "تفعيل المساعد الذكي" },
    enableDesc: {
      en: "Show the assistant as active and unlock the chat input.",
      ar: "إظهار المساعد كمُفعّل وفتح حقل المحادثة.",
    },
  },
} as const;

type Dict = typeof DICT;
type Section = keyof Dict;

// ---- Context --------------------------------------------------------------

type LanguageContextValue = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  t: <S extends Section>(section: S, key: keyof Dict[S]) => string;
  loc: (value: Localized) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored =
      (typeof window !== "undefined" &&
        (window.localStorage.getItem(STORAGE_KEY) as Lang)) ||
      "en";
    applyLang(stored);
    setLangState(stored);
  }, []);

  const applyLang = (l: Lang) => {
    const dir = l === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", l);
    document.body.classList.toggle("font-arabic", l === "ar");
  };

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
    applyLang(l);
  }, []);

  const t = useCallback(
    <S extends Section>(section: S, key: keyof Dict[S]) => {
      const entry = DICT[section][key] as unknown as Localized;
      return entry[lang];
    },
    [lang]
  );

  const value: LanguageContextValue = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    setLang,
    t,
    loc: (value: Localized) => value[lang],
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
