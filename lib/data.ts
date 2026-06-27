// Centralized bilingual (EN/AR) dummy data for the ClearHealth practice CRM.
// No real PHI — names, codes, and figures are fictional but realistic for a
// private hospital in Kuwait City. Currency is Kuwaiti Dinar (KWD).

export type Localized = { en: string; ar: string };

export type ApptStatus = "Confirmed" | "Checked In" | "No Show" | "Completed";
export type ApptType = "New Patient" | "Follow-up" | "Annual" | "Urgent";
export type ClaimStatus = "Submitted" | "Approved" | "Denied" | "Pending";
export type DocType = "Visit Note" | "Lab Result" | "Imaging" | "Referral" | "Consent";

export type Diagnosis = { code: string; label: Localized; date: string };
export type Prescription = {
  name: string;
  dose: string;
  frequency: Localized;
  refills: number;
};
export type Visit = {
  date: string;
  type: ApptType;
  provider: Localized;
  reason: Localized;
  notes: Localized;
};
export type PatientDocument = {
  id: string;
  title: Localized;
  type: DocType;
  date: string;
};
export type BillingLine = {
  invoice: string;
  date: string;
  amount: number;
  status: ClaimStatus;
};

export type Patient = {
  id: string;
  name: Localized;
  initials: string;
  dob: string;
  age: number;
  gender: Localized;
  phone: string;
  email: string;
  address: Localized;
  insurance: string;
  memberId: string;
  primaryProvider: Localized;
  lastVisit: string;
  nextAppointment: string | null;
  balance: number;
  status: "Active" | "Inactive";
  allergies: Localized[];
  diagnoses: Diagnosis[];
  prescriptions: Prescription[];
  visits: Visit[];
  documents: PatientDocument[];
  billing: BillingLine[];
};

export const CURRENCY: Localized = { en: "KD", ar: "د.ك" };

export const INSURANCE_PROVIDERS = [
  "Gulf Insurance Group",
  "Al-Ahleia Insurance",
  "Warba Insurance",
  "Bupa Arabia",
  "AXA Gulf",
  "MetLife Gulf",
  "Kuwait Insurance Co.",
  "Self-pay",
];

export type StaffMember = {
  id: string;
  name: Localized;
  initials: string;
  role: "MD" | "NP" | "RN" | "Admin";
  specialty: Localized;
  email: string;
  patientsThisMonth: number;
  schedule: Localized;
  status: "On duty" | "Off today" | "On leave";
};

const WEEKDAYS: Localized = {
  en: "Mon–Fri",
  ar: "الأحد–الخميس",
};

export const STAFF: StaffMember[] = [
  {
    id: "DR-01",
    name: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
    initials: "KH",
    role: "MD",
    specialty: { en: "Internal Medicine", ar: "الباطنية" },
    email: "k.alhashem@clearhealth.kw",
    patientsThisMonth: 142,
    schedule: { en: "Sun–Thu · 8:00a–4:00p", ar: "الأحد–الخميس · ٨ص–٤م" },
    status: "On duty",
  },
  {
    id: "DR-02",
    name: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
    initials: "FS",
    role: "MD",
    specialty: { en: "Family Medicine", ar: "طب الأسرة" },
    email: "f.alsabah@clearhealth.kw",
    patientsThisMonth: 128,
    schedule: { en: "Sun–Wed · 9:00a–5:00p", ar: "الأحد–الأربعاء · ٩ص–٥م" },
    status: "On duty",
  },
  {
    id: "DR-03",
    name: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
    initials: "YO",
    role: "MD",
    specialty: { en: "Endocrinology", ar: "الغدد الصماء" },
    email: "y.alotaibi@clearhealth.kw",
    patientsThisMonth: 96,
    schedule: { en: "Mon–Thu · 8:30a–4:30p", ar: "الإثنين–الخميس · ٨:٣٠ص–٤:٣٠م" },
    status: "On duty",
  },
  {
    id: "DR-04",
    name: { en: "Dr. Mona Al-Rashid", ar: "د. منى الرشيد" },
    initials: "MR",
    role: "MD",
    specialty: { en: "Psychiatry", ar: "الطب النفسي" },
    email: "m.alrashid@clearhealth.kw",
    patientsThisMonth: 74,
    schedule: { en: "Sun/Tue/Thu · 10:00a–6:00p", ar: "الأحد/الثلاثاء/الخميس · ١٠ص–٦م" },
    status: "Off today",
  },
  {
    id: "DR-05",
    name: { en: "Dr. Ahmad Al-Failakawi", ar: "د. أحمد الفيلكاوي" },
    initials: "AF",
    role: "MD",
    specialty: { en: "Family Medicine · Telehealth", ar: "طب الأسرة · عن بُعد" },
    email: "a.alfailakawi@clearhealth.kw",
    patientsThisMonth: 110,
    schedule: { en: "Sun–Thu · 7:00a–3:00p", ar: "الأحد–الخميس · ٧ص–٣م" },
    status: "On duty",
  },
  {
    id: "NP-01",
    name: { en: "Layla Al-Mutairi, NP", ar: "ليلى المطيري، ممارس تمريض" },
    initials: "LM",
    role: "NP",
    specialty: { en: "Primary Care", ar: "الرعاية الأولية" },
    email: "l.almutairi@clearhealth.kw",
    patientsThisMonth: 118,
    schedule: WEEKDAYS,
    status: "On duty",
  },
  {
    id: "RN-01",
    name: { en: "Sara Abdullah, RN", ar: "سارة عبدالله، ممرضة" },
    initials: "SA",
    role: "RN",
    specialty: { en: "Triage & Vaccinations", ar: "الفرز والتطعيمات" },
    email: "s.abdullah@clearhealth.kw",
    patientsThisMonth: 203,
    schedule: { en: "Sun–Thu · 7:30a–3:30p", ar: "الأحد–الخميس · ٧:٣٠ص–٣:٣٠م" },
    status: "On duty",
  },
  {
    id: "AD-01",
    name: { en: "Noura Al-Enezi", ar: "نورة العنزي" },
    initials: "NE",
    role: "Admin",
    specialty: { en: "Front Desk & Billing", ar: "الاستقبال والفوترة" },
    email: "n.alenezi@clearhealth.kw",
    patientsThisMonth: 0,
    schedule: { en: "Sun–Thu · 8:00a–5:00p", ar: "الأحد–الخميس · ٨ص–٥م" },
    status: "On duty",
  },
];

// Helper builders to keep patient records compact.
const G_M: Localized = { en: "Male", ar: "ذكر" };
const G_F: Localized = { en: "Female", ar: "أنثى" };
const NONE: Localized = { en: "None known", ar: "لا يوجد" };

export const PATIENTS: Patient[] = [
  {
    id: "PT-1042",
    name: { en: "Yousef Al-Hamad", ar: "يوسف الحمد" },
    initials: "YH",
    dob: "1968-03-14",
    age: 58,
    gender: G_M,
    phone: "+965 9912 4418",
    email: "y.alhamad@example.kw",
    address: { en: "Block 4, Salmiya, Kuwait", ar: "قطعة ٤، السالمية، الكويت" },
    insurance: "Gulf Insurance Group",
    memberId: "GIG-884201773",
    primaryProvider: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
    lastVisit: "2026-06-12",
    nextAppointment: "2026-07-08",
    balance: 18.0,
    status: "Active",
    allergies: [{ en: "Penicillin", ar: "البنسلين" }],
    diagnoses: [
      { code: "I10", label: { en: "Essential hypertension", ar: "ارتفاع ضغط الدم الأساسي" }, date: "2022-01-19" },
      { code: "E78.5", label: { en: "Hyperlipidemia", ar: "ارتفاع دهون الدم" }, date: "2023-04-02" },
    ],
    prescriptions: [
      { name: "Lisinopril", dose: "10 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 2 },
      { name: "Atorvastatin", dose: "20 mg", frequency: { en: "Once daily at bedtime", ar: "مرة يومياً عند النوم" }, refills: 3 },
    ],
    visits: [
      {
        date: "2026-06-12",
        type: "Follow-up",
        provider: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
        reason: { en: "Blood pressure check", ar: "متابعة ضغط الدم" },
        notes: { en: "BP 128/82. Continue current regimen. Recheck lipids in July.", ar: "الضغط ١٢٨/٨٢. الاستمرار على العلاج الحالي. إعادة فحص الدهون في يوليو." },
      },
    ],
    documents: [
      { id: "DOC-5501", title: { en: "Visit Note — 12/06/2026", ar: "تقرير زيارة — ١٢/٠٦/٢٠٢٦" }, type: "Visit Note", date: "2026-06-12" },
      { id: "DOC-5480", title: { en: "Lipid Panel", ar: "تحليل الدهون" }, type: "Lab Result", date: "2026-06-12" },
    ],
    billing: [{ invoice: "INV-20418", date: "2026-06-12", amount: 18.0, status: "Pending" }],
  },
  {
    id: "PT-1043",
    name: { en: "Mariam Al-Kandari", ar: "مريم الكندري" },
    initials: "MK",
    dob: "1991-09-22",
    age: 34,
    gender: G_F,
    phone: "+965 6650 7791",
    email: "m.alkandari@example.kw",
    address: { en: "Block 2, Jabriya, Kuwait", ar: "قطعة ٢، الجابرية، الكويت" },
    insurance: "Bupa Arabia",
    memberId: "BUP-1190442",
    primaryProvider: { en: "Layla Al-Mutairi, NP", ar: "ليلى المطيري، ممارس تمريض" },
    lastVisit: "2026-06-20",
    nextAppointment: "2026-06-29",
    balance: 0.0,
    status: "Active",
    allergies: [{ en: "Sulfa drugs", ar: "أدوية السلفا" }],
    diagnoses: [
      { code: "F41.1", label: { en: "Generalized anxiety disorder", ar: "اضطراب القلق العام" }, date: "2025-11-10" },
    ],
    prescriptions: [
      { name: "Sertraline", dose: "50 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 1 },
    ],
    visits: [
      {
        date: "2026-06-20",
        type: "Follow-up",
        provider: { en: "Layla Al-Mutairi, NP", ar: "ليلى المطيري، ممارس تمريض" },
        reason: { en: "Medication management", ar: "متابعة الأدوية" },
        notes: { en: "Tolerating sertraline well. Symptoms improved. Continue.", ar: "تتحمل السيرترالين جيداً. تحسنت الأعراض. الاستمرار." },
      },
    ],
    documents: [
      { id: "DOC-5602", title: { en: "Visit Note — 20/06/2026", ar: "تقرير زيارة — ٢٠/٠٦/٢٠٢٦" }, type: "Visit Note", date: "2026-06-20" },
    ],
    billing: [{ invoice: "INV-20455", date: "2026-06-20", amount: 0.0, status: "Approved" }],
  },
  {
    id: "PT-1044",
    name: { en: "Abdullah Al-Sabah", ar: "عبدالله الصباح" },
    initials: "AS",
    dob: "1955-12-01",
    age: 70,
    gender: G_M,
    phone: "+965 9988 0162",
    email: "a.alsabah@example.kw",
    address: { en: "Block 1, Mishref, Kuwait", ar: "قطعة ١، مشرف، الكويت" },
    insurance: "Al-Ahleia Insurance",
    memberId: "AHL-7G41-XK2",
    primaryProvider: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
    lastVisit: "2026-06-24",
    nextAppointment: "2026-06-27",
    balance: 35.0,
    status: "Active",
    allergies: [NONE],
    diagnoses: [
      { code: "E11.9", label: { en: "Type 2 diabetes mellitus", ar: "السكري من النوع الثاني" }, date: "2019-06-15" },
      { code: "I10", label: { en: "Essential hypertension", ar: "ارتفاع ضغط الدم الأساسي" }, date: "2018-03-22" },
    ],
    prescriptions: [
      { name: "Metformin", dose: "1000 mg", frequency: { en: "Twice daily", ar: "مرتين يومياً" }, refills: 5 },
      { name: "Amlodipine", dose: "5 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 3 },
    ],
    visits: [
      {
        date: "2026-06-24",
        type: "Follow-up",
        provider: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
        reason: { en: "Diabetes management", ar: "متابعة السكري" },
        notes: { en: "A1C 7.1, improved. Reinforced diet. Continue metformin.", ar: "السكر التراكمي ٧.١، تحسن. تعزيز الحمية. الاستمرار على الميتفورمين." },
      },
    ],
    documents: [
      { id: "DOC-5710", title: { en: "Hemoglobin A1C", ar: "السكر التراكمي" }, type: "Lab Result", date: "2026-06-24" },
      { id: "DOC-5711", title: { en: "Visit Note — 24/06/2026", ar: "تقرير زيارة — ٢٤/٠٦/٢٠٢٦" }, type: "Visit Note", date: "2026-06-24" },
    ],
    billing: [{ invoice: "INV-20488", date: "2026-06-24", amount: 35.0, status: "Denied" }],
  },
  {
    id: "PT-1045",
    name: { en: "Nora Al-Ajmi", ar: "نورة العجمي" },
    initials: "NA",
    dob: "1987-07-30",
    age: 38,
    gender: G_F,
    phone: "+965 5573 0173",
    email: "n.alajmi@example.kw",
    address: { en: "Block 6, Hawalli, Kuwait", ar: "قطعة ٦، حولي، الكويت" },
    insurance: "AXA Gulf",
    memberId: "AXA-552014889",
    primaryProvider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
    lastVisit: "2026-05-29",
    nextAppointment: "2026-06-30",
    balance: 12.0,
    status: "Active",
    allergies: [{ en: "Latex", ar: "اللاتكس" }],
    diagnoses: [
      { code: "J45.909", label: { en: "Unspecified asthma", ar: "ربو غير محدد" }, date: "2010-09-04" },
    ],
    prescriptions: [
      { name: "Albuterol HFA", dose: "90 mcg", frequency: { en: "As needed", ar: "عند اللزوم" }, refills: 2 },
      { name: "Fluticasone", dose: "110 mcg", frequency: { en: "Twice daily", ar: "مرتين يومياً" }, refills: 2 },
    ],
    visits: [
      {
        date: "2026-05-29",
        type: "Follow-up",
        provider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
        reason: { en: "Asthma review", ar: "مراجعة الربو" },
        notes: { en: "Well controlled. Spirometry normal. Refilled inhalers.", ar: "مسيطر عليه جيداً. وظائف التنفس طبيعية. تجديد البخاخات." },
      },
    ],
    documents: [
      { id: "DOC-5421", title: { en: "Spirometry Report", ar: "تقرير وظائف التنفس" }, type: "Imaging", date: "2026-05-29" },
    ],
    billing: [{ invoice: "INV-20377", date: "2026-05-29", amount: 12.0, status: "Submitted" }],
  },
  {
    id: "PT-1046",
    name: { en: "Khaled Al-Dosari", ar: "خالد الدوسري" },
    initials: "KD",
    dob: "1973-02-18",
    age: 53,
    gender: G_M,
    phone: "+965 9901 0190",
    email: "k.aldosari@example.kw",
    address: { en: "Block 3, Bayan, Kuwait", ar: "قطعة ٣، بيان، الكويت" },
    insurance: "Warba Insurance",
    memberId: "WRB-3398472",
    primaryProvider: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
    lastVisit: "2025-12-15",
    nextAppointment: null,
    balance: 0.0,
    status: "Active",
    allergies: [NONE],
    diagnoses: [
      { code: "K21.9", label: { en: "GERD", ar: "ارتجاع المريء" }, date: "2024-08-11" },
    ],
    prescriptions: [
      { name: "Omeprazole", dose: "20 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 1 },
    ],
    visits: [
      {
        date: "2025-12-15",
        type: "Follow-up",
        provider: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
        reason: { en: "Reflux symptoms", ar: "أعراض الارتجاع" },
        notes: { en: "Symptoms controlled on omeprazole. Lifestyle counseling given.", ar: "الأعراض مسيطر عليها بالأوميبرازول. تقديم نصائح نمط الحياة." },
      },
    ],
    documents: [
      { id: "DOC-5188", title: { en: "Visit Note — 15/12/2025", ar: "تقرير زيارة — ١٥/١٢/٢٠٢٥" }, type: "Visit Note", date: "2025-12-15" },
    ],
    billing: [{ invoice: "INV-19844", date: "2025-12-15", amount: 0.0, status: "Approved" }],
  },
  {
    id: "PT-1047",
    name: { en: "Fatima Al-Mutairi", ar: "فاطمة المطيري" },
    initials: "FM",
    dob: "2001-04-05",
    age: 25,
    gender: G_F,
    phone: "+965 6604 0205",
    email: "f.almutairi@example.kw",
    address: { en: "Block 9, Farwaniya, Kuwait", ar: "قطعة ٩، الفروانية، الكويت" },
    insurance: "Bupa Arabia",
    memberId: "BUP-009881245",
    primaryProvider: { en: "Layla Al-Mutairi, NP", ar: "ليلى المطيري، ممارس تمريض" },
    lastVisit: "2026-06-25",
    nextAppointment: "2026-06-27",
    balance: 8.0,
    status: "Active",
    allergies: [{ en: "Ibuprofen", ar: "الإيبوبروفين" }],
    diagnoses: [
      { code: "J06.9", label: { en: "Acute upper respiratory infection", ar: "التهاب تنفسي علوي حاد" }, date: "2026-06-25" },
    ],
    prescriptions: [],
    visits: [
      {
        date: "2026-06-25",
        type: "Urgent",
        provider: { en: "Layla Al-Mutairi, NP", ar: "ليلى المطيري، ممارس تمريض" },
        reason: { en: "Sore throat, congestion", ar: "احتقان وألم في الحلق" },
        notes: { en: "Likely viral URI. Supportive care. Rapid strep negative.", ar: "على الأرجح التهاب فيروسي. رعاية داعمة. فحص البكتيريا سلبي." },
      },
    ],
    documents: [
      { id: "DOC-5740", title: { en: "Rapid Strep Test", ar: "فحص البكتيريا السريع" }, type: "Lab Result", date: "2026-06-25" },
    ],
    billing: [{ invoice: "INV-20501", date: "2026-06-25", amount: 8.0, status: "Pending" }],
  },
  {
    id: "PT-1048",
    name: { en: "Omar Haddad", ar: "عمر حداد" },
    initials: "OH",
    dob: "1962-11-08",
    age: 63,
    gender: G_M,
    phone: "+965 9933 0221",
    email: "o.haddad@example.kw",
    address: { en: "Block 7, Salwa, Kuwait", ar: "قطعة ٧، سلوى، الكويت" },
    insurance: "MetLife Gulf",
    memberId: "MET-7741209",
    primaryProvider: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
    lastVisit: "2026-06-18",
    nextAppointment: "2026-07-15",
    balance: 25.0,
    status: "Active",
    allergies: [{ en: "Codeine", ar: "الكوديين" }],
    diagnoses: [
      { code: "E11.9", label: { en: "Type 2 diabetes mellitus", ar: "السكري من النوع الثاني" }, date: "2020-10-30" },
      { code: "E78.5", label: { en: "Hyperlipidemia", ar: "ارتفاع دهون الدم" }, date: "2021-02-14" },
    ],
    prescriptions: [
      { name: "Metformin", dose: "500 mg", frequency: { en: "Twice daily", ar: "مرتين يومياً" }, refills: 4 },
      { name: "Rosuvastatin", dose: "10 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 2 },
    ],
    visits: [
      {
        date: "2026-06-18",
        type: "Follow-up",
        provider: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
        reason: { en: "Diabetes & lipid review", ar: "مراجعة السكري والدهون" },
        notes: { en: "A1C 6.9. LDL improved. Continue therapy. Recheck in 3 months.", ar: "السكر التراكمي ٦.٩. تحسن الكوليسترول. الاستمرار. إعادة الفحص بعد ٣ أشهر." },
      },
    ],
    documents: [
      { id: "DOC-5650", title: { en: "Comprehensive Metabolic Panel", ar: "تحليل الأيض الشامل" }, type: "Lab Result", date: "2026-06-18" },
    ],
    billing: [{ invoice: "INV-20461", date: "2026-06-18", amount: 25.0, status: "Submitted" }],
  },
  {
    id: "PT-1049",
    name: { en: "Dana Al-Saleh", ar: "دانة الصالح" },
    initials: "DS",
    dob: "1996-01-27",
    age: 30,
    gender: G_F,
    phone: "+965 6678 0238",
    email: "d.alsaleh@example.kw",
    address: { en: "Block 5, Shaab, Kuwait", ar: "قطعة ٥، الشعب، الكويت" },
    insurance: "Bupa Arabia",
    memberId: "BUP-2204518",
    primaryProvider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
    lastVisit: "2026-06-22",
    nextAppointment: null,
    balance: 0.0,
    status: "Active",
    allergies: [NONE],
    diagnoses: [
      { code: "Z00.00", label: { en: "General adult medical exam", ar: "فحص طبي عام للبالغين" }, date: "2026-06-22" },
    ],
    prescriptions: [],
    visits: [
      {
        date: "2026-06-22",
        type: "Annual",
        provider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
        reason: { en: "Annual wellness exam", ar: "الفحص السنوي" },
        notes: { en: "Healthy. Routine labs ordered. Up to date on vaccinations.", ar: "بصحة جيدة. طلب تحاليل روتينية. التطعيمات محدثة." },
      },
    ],
    documents: [
      { id: "DOC-5688", title: { en: "CBC with Differential", ar: "تحليل دم شامل" }, type: "Lab Result", date: "2026-06-22" },
    ],
    billing: [{ invoice: "INV-20470", date: "2026-06-22", amount: 0.0, status: "Approved" }],
  },
  {
    id: "PT-1050",
    name: { en: "Ahmad Al-Rashidi", ar: "أحمد الرشيدي" },
    initials: "AR",
    dob: "1949-05-19",
    age: 77,
    gender: G_M,
    phone: "+965 9944 0254",
    email: "a.alrashidi@example.kw",
    address: { en: "Block 8, Rumaithiya, Kuwait", ar: "قطعة ٨، الرميثية، الكويت" },
    insurance: "Al-Ahleia Insurance",
    memberId: "AHL-9P22-LM8",
    primaryProvider: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
    lastVisit: "2025-11-04",
    nextAppointment: null,
    balance: 60.0,
    status: "Inactive",
    allergies: [{ en: "Aspirin", ar: "الأسبرين" }],
    diagnoses: [
      { code: "I10", label: { en: "Essential hypertension", ar: "ارتفاع ضغط الدم الأساسي" }, date: "2015-07-21" },
      { code: "M54.5", label: { en: "Low back pain", ar: "ألم أسفل الظهر" }, date: "2024-03-09" },
    ],
    prescriptions: [
      { name: "Hydrochlorothiazide", dose: "25 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 0 },
    ],
    visits: [
      {
        date: "2025-11-04",
        type: "Follow-up",
        provider: { en: "Dr. Khaled Al-Hashem", ar: "د. خالد الهاشم" },
        reason: { en: "Hypertension & back pain", ar: "ضغط الدم وألم الظهر" },
        notes: { en: "BP elevated. Adjusted meds. PT referral for back pain.", ar: "ارتفاع الضغط. تعديل الأدوية. إحالة للعلاج الطبيعي لألم الظهر." },
      },
    ],
    documents: [
      { id: "DOC-5099", title: { en: "Lumbar X-Ray", ar: "أشعة الفقرات القطنية" }, type: "Imaging", date: "2025-11-04" },
      { id: "DOC-5100", title: { en: "Physiotherapy Referral", ar: "إحالة علاج طبيعي" }, type: "Referral", date: "2025-11-04" },
    ],
    billing: [{ invoice: "INV-19720", date: "2025-11-04", amount: 60.0, status: "Denied" }],
  },
  {
    id: "PT-1051",
    name: { en: "Hessa Al-Otaibi", ar: "حصة العتيبي" },
    initials: "HO",
    dob: "1984-08-12",
    age: 41,
    gender: G_F,
    phone: "+965 6611 0269",
    email: "h.alotaibi@example.kw",
    address: { en: "Block 1, Mangaf, Kuwait", ar: "قطعة ١، المنقف، الكويت" },
    insurance: "AXA Gulf",
    memberId: "AXA-661233047",
    primaryProvider: { en: "Dr. Ahmad Al-Failakawi", ar: "د. أحمد الفيلكاوي" },
    lastVisit: "2026-06-26",
    nextAppointment: "2026-06-27",
    balance: 15.0,
    status: "Active",
    allergies: [NONE],
    diagnoses: [
      { code: "R51", label: { en: "Headache", ar: "الصداع" }, date: "2026-06-26" },
    ],
    prescriptions: [
      { name: "Sumatriptan", dose: "50 mg", frequency: { en: "As needed for migraine", ar: "عند نوبة الشقيقة" }, refills: 1 },
    ],
    visits: [
      {
        date: "2026-06-26",
        type: "Follow-up",
        provider: { en: "Dr. Ahmad Al-Failakawi", ar: "د. أحمد الفيلكاوي" },
        reason: { en: "Recurrent migraines", ar: "صداع نصفي متكرر" },
        notes: { en: "Telehealth visit. Started triptan. Headache diary advised.", ar: "زيارة عن بُعد. بدء التريبتان. يُنصح بتدوين الصداع." },
      },
    ],
    documents: [
      { id: "DOC-5760", title: { en: "Telehealth Visit Note — 26/06/2026", ar: "تقرير زيارة عن بُعد — ٢٦/٠٦/٢٠٢٦" }, type: "Visit Note", date: "2026-06-26" },
    ],
    billing: [{ invoice: "INV-20510", date: "2026-06-26", amount: 15.0, status: "Submitted" }],
  },
  {
    id: "PT-1052",
    name: { en: "Saud Al-Enezi", ar: "سعود العنزي" },
    initials: "SE",
    dob: "1979-10-03",
    age: 46,
    gender: G_M,
    phone: "+965 9977 0277",
    email: "s.alenezi@example.kw",
    address: { en: "Block 11, Jahra, Kuwait", ar: "قطعة ١١، الجهراء، الكويت" },
    insurance: "Self-pay",
    memberId: "—",
    primaryProvider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
    lastVisit: "2026-06-10",
    nextAppointment: null,
    balance: 30.0,
    status: "Active",
    allergies: [NONE],
    diagnoses: [
      { code: "N39.0", label: { en: "Urinary tract infection", ar: "التهاب المسالك البولية" }, date: "2026-06-10" },
    ],
    prescriptions: [
      { name: "Nitrofurantoin", dose: "100 mg", frequency: { en: "Twice daily for 5 days", ar: "مرتين يومياً لمدة ٥ أيام" }, refills: 0 },
    ],
    visits: [
      {
        date: "2026-06-10",
        type: "Urgent",
        provider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
        reason: { en: "Dysuria", ar: "حُرقة في التبول" },
        notes: { en: "Uncomplicated UTI. Urine culture sent. Antibiotics started.", ar: "التهاب مسالك بسيط. إرسال زراعة بول. بدء المضاد الحيوي." },
      },
    ],
    documents: [
      { id: "DOC-5400", title: { en: "Urinalysis & Culture", ar: "تحليل وزراعة البول" }, type: "Lab Result", date: "2026-06-10" },
    ],
    billing: [{ invoice: "INV-20360", date: "2026-06-10", amount: 30.0, status: "Pending" }],
  },
  {
    id: "PT-1053",
    name: { en: "Latifa Al-Failakawi", ar: "لطيفة الفيلكاوي" },
    initials: "LF",
    dob: "1993-06-17",
    age: 33,
    gender: G_F,
    phone: "+965 6622 0288",
    email: "l.alfailakawi@example.kw",
    address: { en: "Block 2, Qadsiya, Kuwait", ar: "قطعة ٢، القادسية، الكويت" },
    insurance: "Kuwait Insurance Co.",
    memberId: "KIC-4408821",
    primaryProvider: { en: "Dr. Mona Al-Rashid", ar: "د. منى الرشيد" },
    lastVisit: "2026-06-19",
    nextAppointment: "2026-07-03",
    balance: 20.0,
    status: "Active",
    allergies: [NONE],
    diagnoses: [
      { code: "F41.1", label: { en: "Generalized anxiety disorder", ar: "اضطراب القلق العام" }, date: "2025-09-01" },
    ],
    prescriptions: [
      { name: "Escitalopram", dose: "10 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 2 },
    ],
    visits: [
      {
        date: "2026-06-19",
        type: "Follow-up",
        provider: { en: "Dr. Mona Al-Rashid", ar: "د. منى الرشيد" },
        reason: { en: "Psychiatric follow-up", ar: "متابعة نفسية" },
        notes: { en: "Mood improved. Continue escitalopram. Therapy ongoing.", ar: "تحسن المزاج. الاستمرار على الإسيتالوبرام. العلاج مستمر." },
      },
    ],
    documents: [
      { id: "DOC-5670", title: { en: "Visit Note — 19/06/2026", ar: "تقرير زيارة — ١٩/٠٦/٢٠٢٦" }, type: "Visit Note", date: "2026-06-19" },
    ],
    billing: [{ invoice: "INV-20465", date: "2026-06-19", amount: 20.0, status: "Approved" }],
  },
  {
    id: "PT-1054",
    name: { en: "Nasser Al-Sabah", ar: "ناصر الصباح" },
    initials: "NS",
    dob: "1958-09-28",
    age: 67,
    gender: G_M,
    phone: "+965 9966 0299",
    email: "n.alsabah@example.kw",
    address: { en: "Block 4, Adailiya, Kuwait", ar: "قطعة ٤، العديلية، الكويت" },
    insurance: "Al-Ahleia Insurance",
    memberId: "AHL-4T18-QW3",
    primaryProvider: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
    lastVisit: "2025-10-21",
    nextAppointment: null,
    balance: 0.0,
    status: "Inactive",
    allergies: [{ en: "Shellfish", ar: "المأكولات البحرية" }],
    diagnoses: [
      { code: "E11.9", label: { en: "Type 2 diabetes mellitus", ar: "السكري من النوع الثاني" }, date: "2016-05-12" },
    ],
    prescriptions: [
      { name: "Glipizide", dose: "5 mg", frequency: { en: "Once daily", ar: "مرة يومياً" }, refills: 1 },
    ],
    visits: [
      {
        date: "2025-10-21",
        type: "Follow-up",
        provider: { en: "Dr. Yousef Al-Otaibi", ar: "د. يوسف العتيبي" },
        reason: { en: "Diabetes management", ar: "متابعة السكري" },
        notes: { en: "Stable. Encouraged follow-up; patient overdue for visit.", ar: "مستقر. تشجيع المتابعة؛ المريض متأخر عن الزيارة." },
      },
    ],
    documents: [
      { id: "DOC-5010", title: { en: "Hemoglobin A1C", ar: "السكر التراكمي" }, type: "Lab Result", date: "2025-10-21" },
    ],
    billing: [{ invoice: "INV-19602", date: "2025-10-21", amount: 0.0, status: "Approved" }],
  },
  {
    id: "PT-1055",
    name: { en: "Reem Al-Khalifa", ar: "ريم الخليفة" },
    initials: "RK",
    dob: "2015-02-09",
    age: 11,
    gender: G_F,
    phone: "+965 9955 0301",
    email: "alkhalifa.family@example.kw",
    address: { en: "Block 3, Surra, Kuwait", ar: "قطعة ٣، السرة، الكويت" },
    insurance: "Gulf Insurance Group",
    memberId: "GIG-771902244",
    primaryProvider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
    lastVisit: "2026-06-23",
    nextAppointment: "2026-06-27",
    balance: 0.0,
    status: "Active",
    allergies: [{ en: "Peanuts", ar: "الفول السوداني" }],
    diagnoses: [
      { code: "Z00.00", label: { en: "Routine child wellness exam", ar: "فحص دوري للأطفال" }, date: "2026-06-23" },
    ],
    prescriptions: [],
    visits: [
      {
        date: "2026-06-23",
        type: "Annual",
        provider: { en: "Dr. Fatima Al-Sabah", ar: "د. فاطمة الصباح" },
        reason: { en: "Well-child visit", ar: "زيارة فحص الطفل" },
        notes: { en: "Growth on track. Vaccinations updated. EpiPen renewed.", ar: "النمو طبيعي. تحديث التطعيمات. تجديد حقنة الحساسية." },
      },
    ],
    documents: [
      { id: "DOC-5695", title: { en: "Immunization Record", ar: "سجل التطعيمات" }, type: "Visit Note", date: "2026-06-23" },
    ],
    billing: [{ invoice: "INV-20475", date: "2026-06-23", amount: 0.0, status: "Approved" }],
  },
];

export type Appointment = {
  id: string;
  patientId: string;
  patient: Localized;
  provider: Localized;
  type: ApptType;
  room: Localized;
  day: string;
  date: string;
  time: string;
  durationMin: number;
  status: ApptStatus;
};

export const TODAY: Localized = {
  en: "Saturday, June 27, 2026",
  ar: "السبت، ٢٧ يونيو ٢٠٢٦",
};

function room(n: number): Localized {
  return { en: `Room ${n}`, ar: `غرفة ${n}` };
}
const TELEHEALTH: Localized = { en: "Telehealth", ar: "عن بُعد" };

const pname = (id: string): Localized =>
  PATIENTS.find((p) => p.id === id)!.name;
const pprov = (id: string): Localized =>
  PATIENTS.find((p) => p.id === id)!.primaryProvider;

export const APPOINTMENTS: Appointment[] = [
  { id: "APT-9001", patientId: "PT-1044", patient: pname("PT-1044"), provider: pprov("PT-1044"), type: "Follow-up", room: room(3), day: "Sat", date: "2026-06-27", time: "8:00 AM", durationMin: 30, status: "Checked In" },
  { id: "APT-9002", patientId: "PT-1047", patient: pname("PT-1047"), provider: pprov("PT-1047"), type: "Urgent", room: room(1), day: "Sat", date: "2026-06-27", time: "8:30 AM", durationMin: 20, status: "Confirmed" },
  { id: "APT-9003", patientId: "PT-1055", patient: pname("PT-1055"), provider: pprov("PT-1055"), type: "Annual", room: room(2), day: "Sat", date: "2026-06-27", time: "9:00 AM", durationMin: 40, status: "Confirmed" },
  { id: "APT-9004", patientId: "PT-1051", patient: pname("PT-1051"), provider: pprov("PT-1051"), type: "Follow-up", room: TELEHEALTH, day: "Sat", date: "2026-06-27", time: "9:30 AM", durationMin: 20, status: "Confirmed" },
  { id: "APT-9005", patientId: "PT-1042", patient: pname("PT-1042"), provider: pprov("PT-1042"), type: "Follow-up", room: room(4), day: "Sat", date: "2026-06-27", time: "10:15 AM", durationMin: 30, status: "Completed" },
  { id: "APT-9006", patientId: "PT-1052", patient: pname("PT-1052"), provider: pprov("PT-1052"), type: "New Patient", room: room(2), day: "Sat", date: "2026-06-27", time: "11:00 AM", durationMin: 45, status: "No Show" },
  { id: "APT-9007", patientId: "PT-1049", patient: pname("PT-1049"), provider: pprov("PT-1049"), type: "Follow-up", room: room(2), day: "Sat", date: "2026-06-27", time: "1:00 PM", durationMin: 30, status: "Confirmed" },
  { id: "APT-9008", patientId: "PT-1048", patient: pname("PT-1048"), provider: pprov("PT-1048"), type: "Follow-up", room: room(3), day: "Sat", date: "2026-06-27", time: "2:30 PM", durationMin: 30, status: "Confirmed" },

  { id: "APT-9101", patientId: "PT-1043", patient: pname("PT-1043"), provider: pprov("PT-1043"), type: "Follow-up", room: room(1), day: "Sun", date: "2026-06-21", time: "9:00 AM", durationMin: 30, status: "Completed" },
  { id: "APT-9102", patientId: "PT-1045", patient: pname("PT-1045"), provider: pprov("PT-1045"), type: "Follow-up", room: room(2), day: "Mon", date: "2026-06-22", time: "10:30 AM", durationMin: 30, status: "Completed" },
  { id: "APT-9103", patientId: "PT-1053", patient: pname("PT-1053"), provider: pprov("PT-1053"), type: "Follow-up", room: room(5), day: "Tue", date: "2026-06-23", time: "2:00 PM", durationMin: 45, status: "Completed" },
  { id: "APT-9104", patientId: "PT-1048", patient: pname("PT-1048"), provider: pprov("PT-1048"), type: "Annual", room: room(3), day: "Wed", date: "2026-06-24", time: "11:15 AM", durationMin: 40, status: "Completed" },
  { id: "APT-9105", patientId: "PT-1046", patient: pname("PT-1046"), provider: pprov("PT-1046"), type: "Follow-up", room: room(4), day: "Thu", date: "2026-06-25", time: "3:00 PM", durationMin: 30, status: "No Show" },
  { id: "APT-9106", patientId: "PT-1042", patient: pname("PT-1042"), provider: pprov("PT-1042"), type: "New Patient", room: room(4), day: "Fri", date: "2026-06-26", time: "9:45 AM", durationMin: 45, status: "Completed" },
];

export type InvoiceRow = {
  invoice: string;
  patient: Localized;
  patientId: string;
  date: string;
  services: Localized;
  status: ClaimStatus;
  balance: number;
  total: number;
};

const GROSS_BY_INVOICE: Record<string, number> = {
  "INV-20418": 48.0,
  "INV-20455": 40.0,
  "INV-20488": 62.0,
  "INV-20377": 38.0,
  "INV-20501": 28.0,
  "INV-20461": 55.0,
  "INV-20470": 50.0,
  "INV-19844": 22.0,
  "INV-19720": 85.0,
  "INV-20510": 30.0,
  "INV-20360": 45.0,
  "INV-20465": 42.0,
  "INV-19602": 25.0,
  "INV-20475": 35.0,
};

const SERVICE_BY_INVOICE: Record<string, Localized> = {
  "INV-20418": { en: "Office visit (99213), Lipid panel (80061)", ar: "زيارة عيادة (٩٩٢١٣)، تحليل دهون (٨٠٠٦١)" },
  "INV-20455": { en: "Behavioral health follow-up (99214)", ar: "متابعة صحة نفسية (٩٩٢١٤)" },
  "INV-20488": { en: "Office visit (99214), A1C (83036)", ar: "زيارة عيادة (٩٩٢١٤)، سكر تراكمي (٨٣٠٣٦)" },
  "INV-20377": { en: "Office visit (99213), Spirometry (94010)", ar: "زيارة عيادة (٩٩٢١٣)، وظائف تنفس (٩٤٠١٠)" },
  "INV-20501": { en: "Urgent visit (99214), Rapid strep (87880)", ar: "زيارة طارئة (٩٩٢١٤)، فحص بكتيريا (٨٧٨٨٠)" },
  "INV-20461": { en: "Office visit (99214), CMP (80053)", ar: "زيارة عيادة (٩٩٢١٤)، تحليل أيض (٨٠٠٥٣)" },
  "INV-20470": { en: "Annual wellness (99395), CBC (85025)", ar: "فحص سنوي (٩٩٣٩٥)، تحليل دم (٨٥٠٢٥)" },
  "INV-19844": { en: "Office visit (99213)", ar: "زيارة عيادة (٩٩٢١٣)" },
  "INV-19720": { en: "Office visit (99214), Lumbar X-ray (72100)", ar: "زيارة عيادة (٩٩٢١٤)، أشعة فقرات (٧٢١٠٠)" },
  "INV-20510": { en: "Telehealth visit (99214)", ar: "زيارة عن بُعد (٩٩٢١٤)" },
  "INV-20360": { en: "Urgent visit (99213), Urinalysis (81001)", ar: "زيارة طارئة (٩٩٢١٣)، تحليل بول (٨١٠٠١)" },
  "INV-20465": { en: "Psychiatric follow-up (90833)", ar: "متابعة نفسية (٩٠٨٣٣)" },
  "INV-19602": { en: "Office visit (99213)", ar: "زيارة عيادة (٩٩٢١٣)" },
  "INV-20475": { en: "Well-child visit (99393), Immunizations (90460)", ar: "فحص طفل (٩٩٣٩٣)، تطعيمات (٩٠٤٦٠)" },
};

export const INVOICE_ROWS: InvoiceRow[] = PATIENTS.flatMap((p) =>
  p.billing.map((b) => ({
    invoice: b.invoice,
    patient: p.name,
    patientId: p.id,
    date: b.date,
    services: SERVICE_BY_INVOICE[b.invoice] ?? { en: "Office visit (99213)", ar: "زيارة عيادة (٩٩٢١٣)" },
    status: b.status,
    balance: b.amount,
    total: GROSS_BY_INVOICE[b.invoice] ?? b.amount,
  }))
).sort((a, b) => (a.date < b.date ? 1 : -1));

export const ALL_RECORDS = PATIENTS.flatMap((p) =>
  p.documents.map((d) => ({
    ...d,
    patient: p.name,
    patientId: p.id,
    provider: p.primaryProvider,
  }))
).sort((a, b) => (a.date < b.date ? 1 : -1));

// ---- Dashboard aggregates -------------------------------------------------

export const KPIS = {
  patientsSeenToday: 6,
  appointmentsThisWeek: APPOINTMENTS.length,
  outstandingInvoices: INVOICE_ROWS.filter((i) => i.balance > 0).reduce(
    (sum, i) => sum + i.balance,
    0
  ),
  newPatientsThisMonth: 9,
  revenueThisMonth: 14820,
};

export const APPTS_BY_DAY = [
  { day: { en: "Sun", ar: "الأحد" }, count: 14 },
  { day: { en: "Mon", ar: "الإثنين" }, count: 18 },
  { day: { en: "Tue", ar: "الثلاثاء" }, count: 16 },
  { day: { en: "Wed", ar: "الأربعاء" }, count: 21 },
  { day: { en: "Thu", ar: "الخميس" }, count: 19 },
  { day: { en: "Sat", ar: "السبت" }, count: 8 },
];

export const REVENUE_BY_MONTH = [
  { month: { en: "Jul", ar: "يوليو" }, value: 11200 },
  { month: { en: "Aug", ar: "أغسطس" }, value: 12400 },
  { month: { en: "Sep", ar: "سبتمبر" }, value: 9800 },
  { month: { en: "Oct", ar: "أكتوبر" }, value: 13100 },
  { month: { en: "Nov", ar: "نوفمبر" }, value: 12900 },
  { month: { en: "Dec", ar: "ديسمبر" }, value: 15300 },
  { month: { en: "Jan", ar: "يناير" }, value: 10500 },
  { month: { en: "Feb", ar: "فبراير" }, value: 13700 },
  { month: { en: "Mar", ar: "مارس" }, value: 14200 },
  { month: { en: "Apr", ar: "أبريل" }, value: 14900 },
  { month: { en: "May", ar: "مايو" }, value: 16100 },
  { month: { en: "Jun", ar: "يونيو" }, value: 14820 },
];

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

// ---- Formatters -----------------------------------------------------------

type Lang = "en" | "ar";

/** KWD with 3 decimals (fils) — for invoices, balances, line items. */
export function formatKWD(n: number, lang: Lang): string {
  const num = n.toLocaleString("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });
  return `${num} ${CURRENCY[lang]}`;
}

/** KWD rounded to whole dinars with grouping — for revenue & KPI totals. */
export function formatKWDk(n: number, lang: Lang): string {
  const num = Math.round(n).toLocaleString("en-US");
  return `${num} ${CURRENCY[lang]}`;
}

export function formatDate(iso: string, lang: Lang): string {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  const months = lang === "ar" ? MONTHS_AR : MONTHS_EN;
  return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
}

export function getPatient(id: string): Patient | undefined {
  return PATIENTS.find((p) => p.id === id);
}
