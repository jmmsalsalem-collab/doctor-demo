// Centralized realistic dummy data for the ClearHealth practice-management CRM.
// No real PHI — all names, codes, and figures are fictional but realistic.

export type ApptStatus = "Confirmed" | "Checked In" | "No Show" | "Completed";
export type ApptType = "New Patient" | "Follow-up" | "Annual" | "Urgent";
export type ClaimStatus = "Submitted" | "Approved" | "Denied" | "Pending";

export type Diagnosis = { code: string; label: string; date: string };
export type Prescription = {
  name: string;
  dose: string;
  frequency: string;
  refills: number;
};
export type Visit = {
  date: string;
  type: ApptType;
  provider: string;
  reason: string;
  notes: string;
};
export type PatientDocument = {
  id: string;
  title: string;
  type: "Visit Note" | "Lab Result" | "Imaging" | "Referral" | "Consent";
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
  firstName: string;
  lastName: string;
  dob: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  insurance: string;
  memberId: string;
  primaryProvider: string;
  lastVisit: string;
  nextAppointment: string | null;
  balance: number;
  status: "Active" | "Inactive";
  allergies: string[];
  diagnoses: Diagnosis[];
  prescriptions: Prescription[];
  visits: Visit[];
  documents: PatientDocument[];
  billing: BillingLine[];
};

export const INSURANCE_PROVIDERS = [
  "Blue Shield of California",
  "Aetna",
  "UnitedHealthcare",
  "Cigna",
  "Kaiser Permanente",
  "Anthem Blue Cross",
  "Medicare",
  "Humana",
  "Self-pay",
];

export type StaffMember = {
  id: string;
  name: string;
  role: "MD" | "NP" | "RN" | "Admin";
  specialty: string;
  email: string;
  patientsThisMonth: number;
  schedule: string;
  status: "On duty" | "Off today" | "On leave";
};

export const STAFF: StaffMember[] = [
  {
    id: "DR-01",
    name: "Dr. Amara Okafor",
    role: "MD",
    specialty: "Internal Medicine",
    email: "a.okafor@clearhealth.example",
    patientsThisMonth: 142,
    schedule: "Mon–Fri · 8:00a–4:00p",
    status: "On duty",
  },
  {
    id: "DR-02",
    name: "Dr. Daniel Reyes",
    role: "MD",
    specialty: "Family Medicine",
    email: "d.reyes@clearhealth.example",
    patientsThisMonth: 128,
    schedule: "Mon–Thu · 9:00a–5:00p",
    status: "On duty",
  },
  {
    id: "DR-03",
    name: "Dr. Sofia Linden",
    role: "MD",
    specialty: "Endocrinology",
    email: "s.linden@clearhealth.example",
    patientsThisMonth: 96,
    schedule: "Tue–Fri · 8:30a–4:30p",
    status: "On duty",
  },
  {
    id: "DR-04",
    name: "Dr. Marcus Hale",
    role: "MD",
    specialty: "Psychiatry",
    email: "m.hale@clearhealth.example",
    patientsThisMonth: 74,
    schedule: "Mon/Wed/Fri · 10:00a–6:00p",
    status: "Off today",
  },
  {
    id: "DR-05",
    name: "Dr. Priya Nair",
    role: "MD",
    specialty: "Family Medicine · Telehealth",
    email: "p.nair@clearhealth.example",
    patientsThisMonth: 110,
    schedule: "Mon–Fri · 7:00a–3:00p",
    status: "On duty",
  },
  {
    id: "NP-01",
    name: "Janet Wu",
    role: "NP",
    specialty: "Primary Care",
    email: "j.wu@clearhealth.example",
    patientsThisMonth: 118,
    schedule: "Mon–Fri · 8:00a–4:00p",
    status: "On duty",
  },
  {
    id: "RN-01",
    name: "Robert Sloane",
    role: "RN",
    specialty: "Triage & Vaccinations",
    email: "r.sloane@clearhealth.example",
    patientsThisMonth: 203,
    schedule: "Mon–Fri · 7:30a–3:30p",
    status: "On duty",
  },
  {
    id: "AD-01",
    name: "Lisa Carmichael",
    role: "Admin",
    specialty: "Front Desk & Billing",
    email: "l.carmichael@clearhealth.example",
    patientsThisMonth: 0,
    schedule: "Mon–Fri · 8:00a–5:00p",
    status: "On duty",
  },
];

export const PROVIDERS = STAFF.filter(
  (s) => s.role === "MD" || s.role === "NP"
).map((s) => s.name);

export const PATIENTS: Patient[] = [
  {
    id: "PT-1042",
    firstName: "Marcus",
    lastName: "Thompson",
    dob: "1968-03-14",
    age: 58,
    gender: "Male",
    phone: "(415) 555-0118",
    email: "marcus.thompson@example.com",
    address: "1842 Cole St, San Francisco, CA 94117",
    insurance: "Blue Shield of California",
    memberId: "BSC-884201773",
    primaryProvider: "Dr. Amara Okafor",
    lastVisit: "2026-06-12",
    nextAppointment: "2026-07-08",
    balance: 145.0,
    status: "Active",
    allergies: ["Penicillin"],
    diagnoses: [
      { code: "I10", label: "Essential hypertension", date: "2022-01-19" },
      { code: "E78.5", label: "Hyperlipidemia", date: "2023-04-02" },
    ],
    prescriptions: [
      { name: "Lisinopril", dose: "10 mg", frequency: "Once daily", refills: 2 },
      {
        name: "Atorvastatin",
        dose: "20 mg",
        frequency: "Once daily at bedtime",
        refills: 3,
      },
    ],
    visits: [
      {
        date: "2026-06-12",
        type: "Follow-up",
        provider: "Dr. Amara Okafor",
        reason: "Blood pressure check",
        notes: "BP 128/82. Continue current regimen. Recheck lipids in July.",
      },
      {
        date: "2026-02-03",
        type: "Annual",
        provider: "Dr. Amara Okafor",
        reason: "Annual physical",
        notes: "Stable. Ordered lipid panel and A1C.",
      },
    ],
    documents: [
      { id: "DOC-5501", title: "Visit Note — 06/12/2026", type: "Visit Note", date: "2026-06-12" },
      { id: "DOC-5480", title: "Lipid Panel", type: "Lab Result", date: "2026-06-12" },
    ],
    billing: [
      { invoice: "INV-20418", date: "2026-06-12", amount: 145.0, status: "Pending" },
      { invoice: "INV-20102", date: "2026-02-03", amount: 0.0, status: "Approved" },
    ],
  },
  {
    id: "PT-1043",
    firstName: "Elena",
    lastName: "Vasquez",
    dob: "1991-09-22",
    age: 34,
    gender: "Female",
    phone: "(415) 555-0147",
    email: "elena.vasquez@example.com",
    address: "77 Dolores St, San Francisco, CA 94103",
    insurance: "Aetna",
    memberId: "AET-1190442",
    primaryProvider: "Janet Wu",
    lastVisit: "2026-06-20",
    nextAppointment: "2026-06-29",
    balance: 0.0,
    status: "Active",
    allergies: ["Sulfa drugs"],
    diagnoses: [
      { code: "F41.1", label: "Generalized anxiety disorder", date: "2025-11-10" },
    ],
    prescriptions: [
      { name: "Sertraline", dose: "50 mg", frequency: "Once daily", refills: 1 },
    ],
    visits: [
      {
        date: "2026-06-20",
        type: "Follow-up",
        provider: "Janet Wu",
        reason: "Medication management",
        notes: "Tolerating sertraline well. Symptoms improved. Continue.",
      },
    ],
    documents: [
      { id: "DOC-5602", title: "Visit Note — 06/20/2026", type: "Visit Note", date: "2026-06-20" },
    ],
    billing: [
      { invoice: "INV-20455", date: "2026-06-20", amount: 0.0, status: "Approved" },
    ],
  },
  {
    id: "PT-1044",
    firstName: "James",
    lastName: "O'Brien",
    dob: "1955-12-01",
    age: 70,
    gender: "Male",
    phone: "(415) 555-0162",
    email: "james.obrien@example.com",
    address: "2390 Geary Blvd, San Francisco, CA 94115",
    insurance: "Medicare",
    memberId: "MCR-7G41-XK2",
    primaryProvider: "Dr. Sofia Linden",
    lastVisit: "2026-06-24",
    nextAppointment: "2026-06-27",
    balance: 320.5,
    status: "Active",
    allergies: ["None known"],
    diagnoses: [
      {
        code: "E11.9",
        label: "Type 2 diabetes mellitus",
        date: "2019-06-15",
      },
      { code: "I10", label: "Essential hypertension", date: "2018-03-22" },
    ],
    prescriptions: [
      { name: "Metformin", dose: "1000 mg", frequency: "Twice daily", refills: 5 },
      { name: "Amlodipine", dose: "5 mg", frequency: "Once daily", refills: 3 },
    ],
    visits: [
      {
        date: "2026-06-24",
        type: "Follow-up",
        provider: "Dr. Sofia Linden",
        reason: "Diabetes management",
        notes: "A1C 7.1, improved. Reinforced diet. Continue metformin.",
      },
    ],
    documents: [
      { id: "DOC-5710", title: "Hemoglobin A1C", type: "Lab Result", date: "2026-06-24" },
      { id: "DOC-5711", title: "Visit Note — 06/24/2026", type: "Visit Note", date: "2026-06-24" },
    ],
    billing: [
      { invoice: "INV-20488", date: "2026-06-24", amount: 320.5, status: "Denied" },
    ],
  },
  {
    id: "PT-1045",
    firstName: "Aisha",
    lastName: "Rahman",
    dob: "1987-07-30",
    age: 38,
    gender: "Female",
    phone: "(415) 555-0173",
    email: "aisha.rahman@example.com",
    address: "915 Valencia St, San Francisco, CA 94110",
    insurance: "UnitedHealthcare",
    memberId: "UHC-552014889",
    primaryProvider: "Dr. Daniel Reyes",
    lastVisit: "2026-05-29",
    nextAppointment: "2026-06-30",
    balance: 75.0,
    status: "Active",
    allergies: ["Latex"],
    diagnoses: [
      { code: "J45.909", label: "Unspecified asthma", date: "2010-09-04" },
    ],
    prescriptions: [
      { name: "Albuterol HFA", dose: "90 mcg", frequency: "As needed", refills: 2 },
      { name: "Fluticasone", dose: "110 mcg", frequency: "Twice daily", refills: 2 },
    ],
    visits: [
      {
        date: "2026-05-29",
        type: "Follow-up",
        provider: "Dr. Daniel Reyes",
        reason: "Asthma review",
        notes: "Well controlled. Spirometry normal. Refilled inhalers.",
      },
    ],
    documents: [
      { id: "DOC-5421", title: "Spirometry Report", type: "Imaging", date: "2026-05-29" },
    ],
    billing: [
      { invoice: "INV-20377", date: "2026-05-29", amount: 75.0, status: "Submitted" },
    ],
  },
  {
    id: "PT-1046",
    firstName: "Robert",
    lastName: "Chen",
    dob: "1973-02-18",
    age: 53,
    gender: "Male",
    phone: "(415) 555-0190",
    email: "robert.chen@example.com",
    address: "488 Hayes St, San Francisco, CA 94102",
    insurance: "Cigna",
    memberId: "CIG-3398472",
    primaryProvider: "Dr. Amara Okafor",
    lastVisit: "2025-12-15",
    nextAppointment: null,
    balance: 0.0,
    status: "Active",
    allergies: ["None known"],
    diagnoses: [
      { code: "K21.9", label: "GERD", date: "2024-08-11" },
    ],
    prescriptions: [
      { name: "Omeprazole", dose: "20 mg", frequency: "Once daily", refills: 1 },
    ],
    visits: [
      {
        date: "2025-12-15",
        type: "Follow-up",
        provider: "Dr. Amara Okafor",
        reason: "Reflux symptoms",
        notes: "Symptoms controlled on omeprazole. Lifestyle counseling given.",
      },
    ],
    documents: [
      { id: "DOC-5188", title: "Visit Note — 12/15/2025", type: "Visit Note", date: "2025-12-15" },
    ],
    billing: [
      { invoice: "INV-19844", date: "2025-12-15", amount: 0.0, status: "Approved" },
    ],
  },
  {
    id: "PT-1047",
    firstName: "Sofia",
    lastName: "Martinez",
    dob: "2001-04-05",
    age: 25,
    gender: "Female",
    phone: "(415) 555-0205",
    email: "sofia.martinez@example.com",
    address: "1233 Folsom St, San Francisco, CA 94103",
    insurance: "Kaiser Permanente",
    memberId: "KP-009881245",
    primaryProvider: "Janet Wu",
    lastVisit: "2026-06-25",
    nextAppointment: "2026-06-27",
    balance: 50.0,
    status: "Active",
    allergies: ["Ibuprofen"],
    diagnoses: [
      { code: "J06.9", label: "Acute upper respiratory infection", date: "2026-06-25" },
    ],
    prescriptions: [],
    visits: [
      {
        date: "2026-06-25",
        type: "Urgent",
        provider: "Janet Wu",
        reason: "Sore throat, congestion",
        notes: "Likely viral URI. Supportive care. Rapid strep negative.",
      },
    ],
    documents: [
      { id: "DOC-5740", title: "Rapid Strep Test", type: "Lab Result", date: "2026-06-25" },
    ],
    billing: [
      { invoice: "INV-20501", date: "2026-06-25", amount: 50.0, status: "Pending" },
    ],
  },
  {
    id: "PT-1048",
    firstName: "David",
    lastName: "Goldberg",
    dob: "1962-11-08",
    age: 63,
    gender: "Male",
    phone: "(415) 555-0221",
    email: "david.goldberg@example.com",
    address: "560 Divisadero St, San Francisco, CA 94117",
    insurance: "Anthem Blue Cross",
    memberId: "ABC-7741209",
    primaryProvider: "Dr. Sofia Linden",
    lastVisit: "2026-06-18",
    nextAppointment: "2026-07-15",
    balance: 210.0,
    status: "Active",
    allergies: ["Codeine"],
    diagnoses: [
      { code: "E11.9", label: "Type 2 diabetes mellitus", date: "2020-10-30" },
      { code: "E78.5", label: "Hyperlipidemia", date: "2021-02-14" },
    ],
    prescriptions: [
      { name: "Metformin", dose: "500 mg", frequency: "Twice daily", refills: 4 },
      { name: "Rosuvastatin", dose: "10 mg", frequency: "Once daily", refills: 2 },
    ],
    visits: [
      {
        date: "2026-06-18",
        type: "Follow-up",
        provider: "Dr. Sofia Linden",
        reason: "Diabetes & lipid review",
        notes: "A1C 6.9. LDL improved. Continue therapy. Recheck in 3 months.",
      },
    ],
    documents: [
      { id: "DOC-5650", title: "Comprehensive Metabolic Panel", type: "Lab Result", date: "2026-06-18" },
    ],
    billing: [
      { invoice: "INV-20461", date: "2026-06-18", amount: 210.0, status: "Submitted" },
    ],
  },
  {
    id: "PT-1049",
    firstName: "Grace",
    lastName: "Kim",
    dob: "1996-01-27",
    age: 30,
    gender: "Female",
    phone: "(415) 555-0238",
    email: "grace.kim@example.com",
    address: "201 Brannan St, San Francisco, CA 94107",
    insurance: "Aetna",
    memberId: "AET-2204518",
    primaryProvider: "Dr. Daniel Reyes",
    lastVisit: "2026-06-22",
    nextAppointment: null,
    balance: 0.0,
    status: "Active",
    allergies: ["None known"],
    diagnoses: [
      { code: "Z00.00", label: "General adult medical exam", date: "2026-06-22" },
    ],
    prescriptions: [],
    visits: [
      {
        date: "2026-06-22",
        type: "Annual",
        provider: "Dr. Daniel Reyes",
        reason: "Annual wellness exam",
        notes: "Healthy. Routine labs ordered. Up to date on vaccinations.",
      },
    ],
    documents: [
      { id: "DOC-5688", title: "CBC with Differential", type: "Lab Result", date: "2026-06-22" },
    ],
    billing: [
      { invoice: "INV-20470", date: "2026-06-22", amount: 0.0, status: "Approved" },
    ],
  },
  {
    id: "PT-1050",
    firstName: "William",
    lastName: "Foster",
    dob: "1949-05-19",
    age: 77,
    gender: "Male",
    phone: "(415) 555-0254",
    email: "william.foster@example.com",
    address: "812 Clement St, San Francisco, CA 94118",
    insurance: "Medicare",
    memberId: "MCR-9P22-LM8",
    primaryProvider: "Dr. Amara Okafor",
    lastVisit: "2025-11-04",
    nextAppointment: null,
    balance: 488.75,
    status: "Inactive",
    allergies: ["Aspirin"],
    diagnoses: [
      { code: "I10", label: "Essential hypertension", date: "2015-07-21" },
      { code: "M54.5", label: "Low back pain", date: "2024-03-09" },
    ],
    prescriptions: [
      { name: "Hydrochlorothiazide", dose: "25 mg", frequency: "Once daily", refills: 0 },
    ],
    visits: [
      {
        date: "2025-11-04",
        type: "Follow-up",
        provider: "Dr. Amara Okafor",
        reason: "Hypertension & back pain",
        notes: "BP elevated. Adjusted meds. PT referral for back pain.",
      },
    ],
    documents: [
      { id: "DOC-5099", title: "Lumbar X-Ray", type: "Imaging", date: "2025-11-04" },
      { id: "DOC-5100", title: "PT Referral", type: "Referral", date: "2025-11-04" },
    ],
    billing: [
      { invoice: "INV-19720", date: "2025-11-04", amount: 488.75, status: "Denied" },
    ],
  },
  {
    id: "PT-1051",
    firstName: "Priya",
    lastName: "Sharma",
    dob: "1984-08-12",
    age: 41,
    gender: "Female",
    phone: "(415) 555-0269",
    email: "priya.sharma@example.com",
    address: "350 Mission Bay Blvd, San Francisco, CA 94158",
    insurance: "UnitedHealthcare",
    memberId: "UHC-661233047",
    primaryProvider: "Dr. Priya Nair",
    lastVisit: "2026-06-26",
    nextAppointment: "2026-06-27",
    balance: 95.0,
    status: "Active",
    allergies: ["None known"],
    diagnoses: [
      { code: "R51", label: "Headache", date: "2026-06-26" },
    ],
    prescriptions: [
      { name: "Sumatriptan", dose: "50 mg", frequency: "As needed for migraine", refills: 1 },
    ],
    visits: [
      {
        date: "2026-06-26",
        type: "Follow-up",
        provider: "Dr. Priya Nair",
        reason: "Recurrent migraines",
        notes: "Telehealth visit. Started triptan. Headache diary advised.",
      },
    ],
    documents: [
      { id: "DOC-5760", title: "Telehealth Visit Note — 06/26/2026", type: "Visit Note", date: "2026-06-26" },
    ],
    billing: [
      { invoice: "INV-20510", date: "2026-06-26", amount: 95.0, status: "Submitted" },
    ],
  },
  {
    id: "PT-1052",
    firstName: "Carlos",
    lastName: "Mendoza",
    dob: "1979-10-03",
    age: 46,
    gender: "Male",
    phone: "(415) 555-0277",
    email: "carlos.mendoza@example.com",
    address: "1100 Sunnydale Ave, San Francisco, CA 94134",
    insurance: "Self-pay",
    memberId: "—",
    primaryProvider: "Dr. Daniel Reyes",
    lastVisit: "2026-06-10",
    nextAppointment: null,
    balance: 260.0,
    status: "Active",
    allergies: ["None known"],
    diagnoses: [
      { code: "N39.0", label: "Urinary tract infection", date: "2026-06-10" },
    ],
    prescriptions: [
      { name: "Nitrofurantoin", dose: "100 mg", frequency: "Twice daily x5 days", refills: 0 },
    ],
    visits: [
      {
        date: "2026-06-10",
        type: "Urgent",
        provider: "Dr. Daniel Reyes",
        reason: "Dysuria",
        notes: "Uncomplicated UTI. Urine culture sent. Antibiotics started.",
      },
    ],
    documents: [
      { id: "DOC-5400", title: "Urinalysis & Culture", type: "Lab Result", date: "2026-06-10" },
    ],
    billing: [
      { invoice: "INV-20360", date: "2026-06-10", amount: 260.0, status: "Pending" },
    ],
  },
  {
    id: "PT-1053",
    firstName: "Hannah",
    lastName: "Bergstrom",
    dob: "1993-06-17",
    age: 33,
    gender: "Female",
    phone: "(415) 555-0288",
    email: "hannah.bergstrom@example.com",
    address: "2020 Lombard St, San Francisco, CA 94123",
    insurance: "Humana",
    memberId: "HUM-4408821",
    primaryProvider: "Dr. Marcus Hale",
    lastVisit: "2026-06-19",
    nextAppointment: "2026-07-03",
    balance: 130.0,
    status: "Active",
    allergies: ["None known"],
    diagnoses: [
      { code: "F41.1", label: "Generalized anxiety disorder", date: "2025-09-01" },
    ],
    prescriptions: [
      { name: "Escitalopram", dose: "10 mg", frequency: "Once daily", refills: 2 },
    ],
    visits: [
      {
        date: "2026-06-19",
        type: "Follow-up",
        provider: "Dr. Marcus Hale",
        reason: "Psychiatric follow-up",
        notes: "Mood improved. Continue escitalopram. Therapy ongoing.",
      },
    ],
    documents: [
      { id: "DOC-5670", title: "Visit Note — 06/19/2026", type: "Visit Note", date: "2026-06-19" },
    ],
    billing: [
      { invoice: "INV-20465", date: "2026-06-19", amount: 130.0, status: "Approved" },
    ],
  },
  {
    id: "PT-1054",
    firstName: "Thomas",
    lastName: "Nguyen",
    dob: "1958-09-28",
    age: 67,
    gender: "Male",
    phone: "(415) 555-0299",
    email: "thomas.nguyen@example.com",
    address: "640 Irving St, San Francisco, CA 94122",
    insurance: "Medicare",
    memberId: "MCR-4T18-QW3",
    primaryProvider: "Dr. Sofia Linden",
    lastVisit: "2025-10-21",
    nextAppointment: null,
    balance: 0.0,
    status: "Inactive",
    allergies: ["Shellfish"],
    diagnoses: [
      { code: "E11.9", label: "Type 2 diabetes mellitus", date: "2016-05-12" },
    ],
    prescriptions: [
      { name: "Glipizide", dose: "5 mg", frequency: "Once daily", refills: 1 },
    ],
    visits: [
      {
        date: "2025-10-21",
        type: "Follow-up",
        provider: "Dr. Sofia Linden",
        reason: "Diabetes management",
        notes: "Stable. Encouraged follow-up; patient overdue for visit.",
      },
    ],
    documents: [
      { id: "DOC-5010", title: "Hemoglobin A1C", type: "Lab Result", date: "2025-10-21" },
    ],
    billing: [
      { invoice: "INV-19602", date: "2025-10-21", amount: 0.0, status: "Approved" },
    ],
  },
  {
    id: "PT-1055",
    firstName: "Olivia",
    lastName: "Park",
    dob: "2015-02-09",
    age: 11,
    gender: "Female",
    phone: "(415) 555-0301",
    email: "park.family@example.com",
    address: "3300 Taraval St, San Francisco, CA 94116",
    insurance: "Blue Shield of California",
    memberId: "BSC-771902244",
    primaryProvider: "Dr. Daniel Reyes",
    lastVisit: "2026-06-23",
    nextAppointment: "2026-06-27",
    balance: 0.0,
    status: "Active",
    allergies: ["Peanuts"],
    diagnoses: [
      { code: "Z00.00", label: "Routine child wellness exam", date: "2026-06-23" },
    ],
    prescriptions: [],
    visits: [
      {
        date: "2026-06-23",
        type: "Annual",
        provider: "Dr. Daniel Reyes",
        reason: "Well-child visit",
        notes: "Growth on track. Vaccinations updated. EpiPen renewed.",
      },
    ],
    documents: [
      { id: "DOC-5695", title: "Immunization Record", type: "Visit Note", date: "2026-06-23" },
    ],
    billing: [
      { invoice: "INV-20475", date: "2026-06-23", amount: 0.0, status: "Approved" },
    ],
  },
];

export type Appointment = {
  id: string;
  patient: string;
  patientId: string;
  provider: string;
  type: ApptType;
  room: string;
  day: string; // e.g. "Mon", anchored to demo week of Jun 22–28 2026
  date: string;
  time: string;
  durationMin: number;
  status: ApptStatus;
};

// Demo week anchored to Mon Jun 22 – Sun Jun 28, 2026. "Today" = Sat Jun 27.
export const TODAY_LABEL = "Saturday, June 27, 2026";

export const APPOINTMENTS: Appointment[] = [
  { id: "APT-9001", patient: "James O'Brien", patientId: "PT-1044", provider: "Dr. Sofia Linden", type: "Follow-up", room: "Room 3", day: "Sat", date: "2026-06-27", time: "8:00 AM", durationMin: 30, status: "Checked In" },
  { id: "APT-9002", patient: "Sofia Martinez", patientId: "PT-1047", provider: "Janet Wu", type: "Urgent", room: "Room 1", day: "Sat", date: "2026-06-27", time: "8:30 AM", durationMin: 20, status: "Confirmed" },
  { id: "APT-9003", patient: "Olivia Park", patientId: "PT-1055", provider: "Dr. Daniel Reyes", type: "Annual", room: "Room 2", day: "Sat", date: "2026-06-27", time: "9:00 AM", durationMin: 40, status: "Confirmed" },
  { id: "APT-9004", patient: "Priya Sharma", patientId: "PT-1051", provider: "Dr. Priya Nair", type: "Follow-up", room: "Telehealth", day: "Sat", date: "2026-06-27", time: "9:30 AM", durationMin: 20, status: "Confirmed" },
  { id: "APT-9005", patient: "Marcus Thompson", patientId: "PT-1042", provider: "Dr. Amara Okafor", type: "Follow-up", room: "Room 4", day: "Sat", date: "2026-06-27", time: "10:15 AM", durationMin: 30, status: "Completed" },
  { id: "APT-9006", patient: "Carlos Mendoza", patientId: "PT-1052", provider: "Dr. Daniel Reyes", type: "New Patient", room: "Room 2", day: "Sat", date: "2026-06-27", time: "11:00 AM", durationMin: 45, status: "No Show" },
  { id: "APT-9007", patient: "Grace Kim", patientId: "PT-1049", provider: "Dr. Daniel Reyes", type: "Follow-up", room: "Room 2", day: "Sat", date: "2026-06-27", time: "1:00 PM", durationMin: 30, status: "Confirmed" },
  { id: "APT-9008", patient: "David Goldberg", patientId: "PT-1048", provider: "Dr. Sofia Linden", type: "Follow-up", room: "Room 3", day: "Sat", date: "2026-06-27", time: "2:30 PM", durationMin: 30, status: "Confirmed" },

  { id: "APT-9101", patient: "Elena Vasquez", patientId: "PT-1043", provider: "Janet Wu", type: "Follow-up", room: "Room 1", day: "Mon", date: "2026-06-22", time: "9:00 AM", durationMin: 30, status: "Completed" },
  { id: "APT-9102", patient: "Aisha Rahman", patientId: "PT-1045", provider: "Dr. Daniel Reyes", type: "Follow-up", room: "Room 2", day: "Tue", date: "2026-06-23", time: "10:30 AM", durationMin: 30, status: "Completed" },
  { id: "APT-9103", patient: "Hannah Bergstrom", patientId: "PT-1053", provider: "Dr. Marcus Hale", type: "Follow-up", room: "Room 5", day: "Wed", date: "2026-06-24", time: "2:00 PM", durationMin: 45, status: "Completed" },
  { id: "APT-9104", patient: "David Goldberg", patientId: "PT-1048", provider: "Dr. Sofia Linden", type: "Annual", room: "Room 3", day: "Thu", date: "2026-06-25", time: "11:15 AM", durationMin: 40, status: "Completed" },
  { id: "APT-9105", patient: "Robert Chen", patientId: "PT-1046", provider: "Dr. Amara Okafor", type: "Follow-up", room: "Room 4", day: "Fri", date: "2026-06-26", time: "3:00 PM", durationMin: 30, status: "No Show" },
  { id: "APT-9106", patient: "Marcus Thompson", patientId: "PT-1042", provider: "Dr. Amara Okafor", type: "New Patient", room: "Room 4", day: "Fri", date: "2026-06-26", time: "9:45 AM", durationMin: 45, status: "Completed" },
];

export const INVOICES: BillingLine[] = PATIENTS.flatMap((p) =>
  p.billing.map((b) => ({ ...b }))
);

export type InvoiceRow = {
  invoice: string;
  patient: string;
  patientId: string;
  date: string;
  services: string;
  status: ClaimStatus;
  balance: number;
  total: number;
};

const GROSS_BY_INVOICE: Record<string, number> = {
  "INV-20418": 385.0,
  "INV-20102": 420.0,
  "INV-20455": 240.0,
  "INV-20488": 510.5,
  "INV-20377": 295.0,
  "INV-20501": 215.0,
  "INV-20461": 460.0,
  "INV-20470": 380.0,
  "INV-19844": 180.0,
  "INV-19720": 688.75,
  "INV-20510": 220.0,
  "INV-20360": 410.0,
  "INV-20465": 330.0,
  "INV-19602": 165.0,
  "INV-20475": 295.0,
};

const SERVICE_BY_INVOICE: Record<string, string> = {
  "INV-20418": "Office visit (99213), Lipid panel (80061)",
  "INV-20102": "Annual physical (99395)",
  "INV-20455": "Behavioral health follow-up (99214)",
  "INV-20488": "Office visit (99214), A1C (83036)",
  "INV-20377": "Office visit (99213), Spirometry (94010)",
  "INV-20501": "Urgent visit (99214), Rapid strep (87880)",
  "INV-20461": "Office visit (99214), CMP (80053)",
  "INV-20470": "Annual wellness (99395), CBC (85025)",
  "INV-19844": "Office visit (99213)",
  "INV-19720": "Office visit (99214), Lumbar X-ray (72100)",
  "INV-20510": "Telehealth visit (99214)",
  "INV-20360": "Urgent visit (99213), Urinalysis (81001)",
  "INV-20465": "Psychiatric follow-up (90833)",
  "INV-19602": "Office visit (99213)",
  "INV-20475": "Well-child visit (99393), Immunizations (90460)",
};

export const INVOICE_ROWS: InvoiceRow[] = PATIENTS.flatMap((p) =>
  p.billing.map((b) => ({
    invoice: b.invoice,
    patient: `${p.firstName} ${p.lastName}`,
    patientId: p.id,
    date: b.date,
    services: SERVICE_BY_INVOICE[b.invoice] ?? "Office visit (99213)",
    status: b.status,
    balance: b.amount,
    total: GROSS_BY_INVOICE[b.invoice] ?? b.amount,
  }))
).sort((a, b) => (a.date < b.date ? 1 : -1));

export const ALL_RECORDS = PATIENTS.flatMap((p) =>
  p.documents.map((d) => ({
    ...d,
    patient: `${p.firstName} ${p.lastName}`,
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
  revenueThisMonth: 48250,
};

export const APPTS_BY_DAY = [
  { day: "Mon", count: 14 },
  { day: "Tue", count: 18 },
  { day: "Wed", count: 16 },
  { day: "Thu", count: 21 },
  { day: "Fri", count: 19 },
  { day: "Sat", count: 8 },
];

export const REVENUE_BY_MONTH = [
  { month: "Jul", value: 39200 },
  { month: "Aug", value: 41800 },
  { month: "Sep", value: 38600 },
  { month: "Oct", value: 44100 },
  { month: "Nov", value: 42900 },
  { month: "Dec", value: 47300 },
  { month: "Jan", value: 40500 },
  { month: "Feb", value: 43700 },
  { month: "Mar", value: 45900 },
  { month: "Apr", value: 46200 },
  { month: "May", value: 49100 },
  { month: "Jun", value: 48250 },
];

export function formatCurrency(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function formatCurrencyCents(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`;
}

export function getPatient(id: string): Patient | undefined {
  return PATIENTS.find((p) => p.id === id);
}
