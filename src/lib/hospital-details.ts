import {
  sohanaBranchesFor,
  SOHANA_MOHALI_IMAGES,
  SOHANA_CENTRES,
  SOHANA_DEPARTMENTS,
  SOHANA_DOCTORS,
  SOHANA_FACILITIES,
  SOHANA_SERVICES,
  SOHANA_SOURCE,
  SOHANA_TREATMENTS,
} from "@/src/data/sohana-hospital";
import {
  PGIMER_CENTRES,
  PGIMER_DEPARTMENTS,
  PGIMER_FACILITIES,
  PGIMER_IMAGES,
  PGIMER_SERVICES,
  PGIMER_SOURCE,
} from "@/src/data/pgimer-hospital";
import type { Listing } from "@/src/types/catalog";
import type {
  HospitalDoctor,
  HospitalFaq,
  HospitalNamedItem,
  HospitalNearbyPlace,
  ResolvedHospitalDetail,
} from "@/src/types/hospital";

const HOSPITAL_GALLERY = [
  "/assets/home/popular/doctor.jpg",
  "/assets/home/hero-chandigarh.jpg",
  "/assets/home/hero-image.jpg",
  "/assets/home/popular/cleaning.jpg",
];

const DEFAULT_DEPARTMENTS: HospitalNamedItem[] = [
  { id: "cardiology", name: "Cardiology", icon: "heart", description: "Heart care & cardiovascular health" },
  { id: "neurology", name: "Neurology", icon: "brain", description: "Brain, spine & nervous system" },
  { id: "orthopaedics", name: "Orthopaedics", icon: "bone", description: "Bone, joints & musculoskeletal care" },
  { id: "gynaecology", name: "Gynaecology", icon: "flower", description: "Women's health & reproductive care" },
  { id: "paediatrics", name: "Paediatrics", icon: "baby", description: "Child health & development" },
  { id: "dermatology", name: "Dermatology", icon: "sparkles", description: "Skin, hair & cosmetic care" },
  { id: "ent", name: "ENT", icon: "ear", description: "Ear, nose & throat care" },
  { id: "ophthalmology", name: "Ophthalmology", icon: "eye", description: "Eye care & vision health" },
  { id: "urology", name: "Urology", icon: "droplet", description: "Urinary tract & men's health" },
  { id: "oncology", name: "Oncology", icon: "shield", description: "Cancer care & treatment" },
  { id: "gastroenterology", name: "Gastroenterology", icon: "activity", description: "Digestive system care" },
  { id: "general-medicine", name: "General Medicine", icon: "stethoscope", description: "Primary & preventive healthcare" },
  { id: "nephrology", name: "Nephrology", icon: "droplet", description: "Kidney care & renal health" },
  { id: "pulmonology", name: "Pulmonology", icon: "activity", description: "Lung & respiratory care" },
  { id: "psychiatry", name: "Psychiatry", icon: "brain", description: "Mental health & well-being" },
  { id: "dentistry", name: "Dentistry", icon: "sparkles", description: "Oral health & dental care" },
  { id: "endocrinology", name: "Endocrinology", icon: "clipboard", description: "Hormonal disorders" },
  { id: "plastic-surgery", name: "Plastic Surgery", icon: "scissors", description: "Reconstructive & cosmetic surgery" },
  { id: "diagnostics", name: "Diagnostic & Pathology", icon: "flask", description: "Accurate diagnosis for better care" },
];

const DEFAULT_SERVICES: HospitalNamedItem[] = [
  { id: "emergency", name: "Emergency Care", icon: "siren" },
  { id: "icu", name: "ICU", icon: "activity" },
  { id: "ambulance", name: "Ambulance", icon: "truck" },
  { id: "pharmacy", name: "Pharmacy", icon: "pill" },
  { id: "blood-bank", name: "Blood Bank", icon: "droplet" },
  { id: "diagnostics", name: "Diagnostic Services", icon: "scan" },
  { id: "laboratory", name: "Laboratory", icon: "flask" },
  { id: "health-checkups", name: "Health Checkups", icon: "clipboard" },
  { id: "physiotherapy", name: "Physiotherapy", icon: "person" },
  { id: "maternity", name: "Maternity Care", icon: "baby" },
  { id: "cancer", name: "Cancer Treatment", icon: "shield" },
];

const DEFAULT_FACILITIES: HospitalNamedItem[] = [
  { id: "parking", name: "Parking", icon: "car" },
  { id: "ambulance", name: "Ambulance", icon: "truck" },
  { id: "icu", name: "ICU", icon: "activity" },
  { id: "ot", name: "Operation Theatre", icon: "scissors" },
  { id: "pharmacy", name: "Pharmacy", icon: "pill" },
  { id: "blood-bank", name: "Blood Bank", icon: "droplet" },
  { id: "laboratory", name: "Laboratory", icon: "flask" },
  { id: "lift", name: "Lift", icon: "arrow" },
  { id: "wheelchair", name: "Wheelchair Access", icon: "accessibility" },
  { id: "rooms", name: "Private Rooms", icon: "bed" },
  { id: "wifi", name: "Wi-Fi", icon: "wifi" },
  { id: "cafeteria", name: "Cafeteria", icon: "coffee" },
];

const DEFAULT_DOCTORS: HospitalDoctor[] = [
  {
    id: "doc-amit",
    name: "Dr. Amit Verma",
    qualification: "MD, DM Cardiology",
    speciality: "Cardiologist",
    experienceYears: 18,
    rating: 4.8,
    reviewCount: 124,
    availability: "Mon - Sat",
    timing: "10:00 AM - 2:00 PM",
    imageSrc: "/assets/home/avatar-2.png",
    consultationFee: "₹800",
    languages: ["English", "Hindi", "Punjabi"],
    education: ["DM Cardiology, AIIMS Delhi", "MD Medicine, PGIMER Chandigarh", "MBBS, Government Medical College"],
    areasOfExpertise: ["Interventional Cardiology", "Heart Failure", "Angioplasty", "Preventive Heart Care"],
    bio: "Senior cardiologist with 18 years of experience in interventional procedures, preventive heart care and complex cardiac cases.",
    quote: "Every heartbeat matters. I focus on timely, precise and compassionate cardiac care.",
    slogan: "Protecting hearts today, for a healthier tomorrow.",
    verified: true,
    available: true,
    memberships: ["Cardiological Society of India", "Indian Medical Association"],
    experienceHistory: [
      { role: "Senior Consultant, Cardiology", place: "Current hospital", period: "2016 - Present" },
      { role: "Consultant Cardiologist", place: "Fortis Heart Centre", period: "2012 - 2016" },
    ],
    reviews: [
      { id: "amit-r1", name: "Karan Sethi", rating: 5, postedAt: "3 weeks ago", comment: "Clear diagnosis and a very reassuring consultation." },
      { id: "amit-r2", name: "Meera Gill", rating: 5, postedAt: "1 month ago", comment: "Explained the procedure in simple words and followed up carefully." },
    ],
  },
  {
    id: "doc-priya",
    name: "Dr. Priya Sharma",
    qualification: "MBBS, MD (Obs & Gyn)",
    speciality: "Gynaecologist",
    experienceYears: 12,
    rating: 4.6,
    reviewCount: 98,
    availability: "Mon - Sat",
    timing: "9:00 AM - 1:00 PM",
    imageSrc: "/assets/home/avatar-1.png",
    consultationFee: "₹700",
    languages: ["English", "Hindi"],
    education: ["MD Obstetrics & Gynaecology, GMCH Chandigarh", "MBBS, Government Medical College"],
    areasOfExpertise: ["High-risk Pregnancy", "Laparoscopic Surgery", "Infertility Care", "Women’s Wellness"],
    bio: "Gynaecologist focused on women’s health, maternity care and minimally invasive procedures, with a calm and patient-first approach.",
    quote: "I believe every woman deserves thoughtful, respectful and informed care.",
    slogan: "Supporting women at every stage of life.",
    verified: true,
    available: true,
    memberships: ["FOGSI", "Indian Medical Association"],
    experienceHistory: [
      { role: "Consultant Gynaecologist", place: "Current hospital", period: "2018 - Present" },
      { role: "Senior Resident", place: "GMCH Chandigarh", period: "2014 - 2018" },
    ],
    reviews: [
      { id: "priya-r1", name: "Ananya Bose", rating: 5, postedAt: "2 weeks ago", comment: "Very attentive during pregnancy follow-ups." },
      { id: "priya-r2", name: "Ritika Jain", rating: 4, postedAt: "1 month ago", comment: "Professional, clear and patient with all questions." },
    ],
  },
  {
    id: "doc-rajesh",
    name: "Dr. Rajesh Kapoor",
    qualification: "MBBS, MS (Ortho)",
    speciality: "Orthopaedic Surgeon",
    experienceYears: 15,
    rating: 4.7,
    reviewCount: 110,
    availability: "Mon - Sat",
    timing: "11:00 AM - 3:00 PM",
    imageSrc: "/assets/home/avatar-4.png",
    consultationFee: "₹750",
    languages: ["English", "Hindi", "Punjabi"],
    education: ["MS Orthopaedics, PGIMER Chandigarh", "MBBS, Government Medical College"],
    areasOfExpertise: ["Joint Replacement", "Sports Injuries", "Spine Care", "Trauma Surgery"],
    bio: "Orthopaedic surgeon specialising in joint replacement, trauma and sports injuries, helping patients return to an active lifestyle.",
    quote: "Movement is freedom. My goal is to get patients back on their feet with confidence.",
    slogan: "Restoring mobility, one step at a time.",
    verified: true,
    available: true,
    memberships: ["Indian Orthopaedic Association", "Indian Medical Association"],
    experienceHistory: [
      { role: "Orthopaedic Surgeon", place: "Current hospital", period: "2017 - Present" },
      { role: "Associate Consultant", place: "Max Super Speciality", period: "2011 - 2017" },
    ],
    reviews: [
      { id: "rajesh-r1", name: "Harpreet Singh", rating: 5, postedAt: "2 weeks ago", comment: "Knee pain reduced quickly after the treatment plan." },
      { id: "rajesh-r2", name: "Nidhi Arora", rating: 4, postedAt: "3 weeks ago", comment: "Straightforward advice and a well-managed recovery." },
    ],
  },
  {
    id: "doc-neha",
    name: "Dr. Neha Gupta",
    qualification: "MD (Paediatrics)",
    speciality: "Paediatrician",
    experienceYears: 10,
    rating: 4.5,
    reviewCount: 86,
    availability: "Mon - Sat",
    timing: "9:30 AM - 1:30 PM",
    imageSrc: "/assets/home/avatar-5.png",
    consultationFee: "₹600",
    languages: ["English", "Hindi"],
    education: ["MD Paediatrics, GMCH Chandigarh", "MBBS, Government Medical College"],
    areasOfExpertise: ["Newborn Care", "Childhood Immunisation", "Growth & Nutrition", "Childhood Infections"],
    bio: "Paediatrician dedicated to child health, immunisation and developmental care for infants, toddlers and growing children.",
    quote: "Dedicated to providing compassionate care for every child's brighter tomorrow.",
    slogan: "Caring for little lives today, for a healthier tomorrow.",
    verified: true,
    available: true,
    memberships: ["Indian Academy of Paediatrics", "National Neonatology Forum"],
    experienceHistory: [
      { role: "Consultant Paediatrician", place: "Current hospital", period: "2019 - Present" },
      { role: "Paediatric Resident", place: "GMCH Chandigarh", period: "2016 - 2019" },
    ],
    reviews: [
      { id: "neha-r1", name: "Rohit Mehta", rating: 5, postedAt: "2 weeks ago", comment: "Very gentle with children and explains everything clearly to parents." },
      { id: "neha-r2", name: "Sneha Kapoor", rating: 4, postedAt: "1 month ago", comment: "Helpful immunisation guidance and a calm, patient manner." },
    ],
  },
  {
    id: "doc-vikram",
    name: "Dr. Vikram Singh",
    qualification: "MS (ENT)",
    speciality: "ENT Specialist",
    experienceYears: 11,
    rating: 4.6,
    reviewCount: 72,
    availability: "Mon - Sat",
    timing: "10:00 AM - 1:00 PM",
    imageSrc: "/assets/home/avatar-2.png",
    languages: ["English", "Hindi", "Punjabi"],
    education: ["MS ENT, GMCH Chandigarh", "MBBS, Government Medical College"],
    areasOfExpertise: ["Sinus Care", "Hearing Loss", "Tonsil Surgery"],
    bio: "ENT specialist treating sinus, ear and throat conditions with a focus on clear diagnosis and recovery.",
    verified: true,
    available: false,
  },
  {
    id: "doc-anjali",
    name: "Dr. Anjali Mehta",
    qualification: "MD (Dermatology)",
    speciality: "Dermatologist",
    experienceYears: 9,
    rating: 4.4,
    reviewCount: 64,
    availability: "Tue - Sat",
    timing: "11:00 AM - 3:00 PM",
    imageSrc: "/assets/home/avatar-1.png",
    languages: ["English", "Hindi"],
    education: ["MD Dermatology, PGIMER Chandigarh"],
    areasOfExpertise: ["Acne Care", "Skin Allergies", "Cosmetic Dermatology"],
    bio: "Dermatologist helping patients with skin, hair and allergy concerns through practical treatment plans.",
    verified: true,
    available: false,
  },
  {
    id: "doc-sandeep",
    name: "Dr. Sandeep Rao",
    qualification: "DM Neurology",
    speciality: "Neurologist",
    experienceYears: 14,
    rating: 4.7,
    reviewCount: 91,
    availability: "Mon - Fri",
    timing: "10:30 AM - 2:30 PM",
    imageSrc: "/assets/home/avatar-4.png",
    languages: ["English", "Hindi"],
    education: ["DM Neurology, AIIMS Delhi", "MD Medicine, PGIMER Chandigarh"],
    areasOfExpertise: ["Stroke Care", "Headache Clinic", "Epilepsy"],
    bio: "Neurologist experienced in stroke, migraine and seizure care, with a calm and detailed consultation style.",
    verified: true,
    available: true,
  },
  {
    id: "doc-kavita",
    name: "Dr. Kavita Bansal",
    qualification: "MD, DM Oncology",
    speciality: "Oncologist",
    experienceYears: 13,
    rating: 4.8,
    reviewCount: 77,
    availability: "Mon - Sat",
    timing: "9:00 AM - 12:30 PM",
    imageSrc: "/assets/home/avatar-5.png",
    languages: ["English", "Hindi"],
    education: ["DM Oncology, Tata Memorial Hospital", "MD Medicine, GMCH Chandigarh"],
    areasOfExpertise: ["Medical Oncology", "Chemotherapy", "Cancer Screening"],
    bio: "Oncologist focused on early detection and personalised cancer treatment with clear family counselling.",
    verified: true,
    available: true,
  },
];

const DEFAULT_INSURANCE = [
  "Ayushman Bharat",
  "Star Health",
  "HDFC ERGO",
  "ICICI Lombard",
  "Niva Bupa",
  "TATA AIG",
];

const DEFAULT_PAYMENTS = ["Cash", "Credit Card", "Debit Card", "UPI", "Insurance", "Cashless Insurance"];

const DEFAULT_NEARBY: HospitalNearbyPlace[] = [
  { id: "nb-1", name: "Apollo Pharmacy", distance: "0.3 km", area: "Sector 9, Chandigarh", type: "pharmacy" },
  { id: "nb-2", name: "MedPlus Pharmacy", distance: "0.5 km", area: "Sector 8, Chandigarh", type: "pharmacy" },
  { id: "nb-3", name: "Health Care Medical Store", distance: "0.8 km", area: "Sector 10, Chandigarh", type: "pharmacy" },
  { id: "nb-4", name: "SRL Diagnostics", distance: "0.6 km", area: "Sector 9, Chandigarh", type: "lab" },
  { id: "nb-5", name: "Dr Lal PathLabs", distance: "1.1 km", area: "Sector 11, Chandigarh", type: "lab" },
  { id: "nb-6", name: "Cafe 17", distance: "0.4 km", area: "Sector 17, Chandigarh", type: "restaurant" },
];

type HospitalExtra = Partial<
  Pick<
    ResolvedHospitalDetail,
    | "email"
    | "website"
    | "tagline"
    | "fullDescription"
    | "emergencyPhone"
    | "locality"
    | "pincode"
    | "establishedYear"
    | "ownership"
    | "totalBeds"
    | "icuBeds"
    | "accreditation"
    | "ambulanceAvailable"
    | "emergencyAvailable"
    | "highlights"
    | "departments"
    | "doctors"
    | "services"
    | "facilities"
    | "insurance"
    | "paymentMethods"
    | "weeklyTimings"
    | "serviceTimings"
    | "faqs"
    | "nearbyPlaces"
    | "reviews"
    | "gallery"
    | "centersOfExcellence"
    | "treatments"
    | "branches"
    | "emergencyServices"
    | "helpline"
    | "appointmentUrl"
    | "staffCount"
    | "sourceWebsite"
  >
> & {
  usePublishedDataOnly?: boolean;
};

const HOSPITAL_EXTRAS: Record<string, HospitalExtra> = {
  "sohana-hospital-mohali": {
    usePublishedDataOnly: true,
    email: "info@sghshospitals.com",
    website: "https://www.sghshospitals.com/",
    sourceWebsite: SOHANA_SOURCE.website,
    tagline: "Your Single Destination for Quality Healthcare Since 1995.",
    fullDescription:
      "Sohana Hospital Mohali is a leading 400-bed super specialty hospital in the heart of Punjab. Set across 7.5 acres of calm, healing surroundings, we offer spacious, comforting spaces, advanced care, and compassionate experts. With 2500+ caring staff including doctors, nurses & GDAs available round the clock, we ensure safe, patient-first care every moment. For 28+ years, we’ve been committed to world-class, honest healthcare under complete and undisputed accreditation by NABH, NABL & ISO standards. Sohana Hospital blends trust, technology, and warmth and is a destination of complete care for the people of North India.",
    emergencyPhone: "8725001324",
    helpline: "8725001155",
    locality: "Sector 77",
    pincode: "140308",
    establishedYear: "1995",
    totalBeds: "400",
    staffCount: "2500+",
    accreditation: "NABH, NABL & ISO",
    ambulanceAvailable: true,
    emergencyAvailable: true,
    highlights: ["24×7 Emergency", "400 Beds", "NABH Accredited", "2500+ Staff"],
    departments: SOHANA_DEPARTMENTS,
    centersOfExcellence: SOHANA_CENTRES,
    treatments: SOHANA_TREATMENTS,
    doctors: SOHANA_DOCTORS,
    services: SOHANA_SERVICES,
    facilities: SOHANA_FACILITIES,
    branches: sohanaBranchesFor("sohana-hospital-mohali"),
    emergencyServices: ["Trauma Care", "ICU & Critical Care", "Ambulance Service", "Cardiac Emergency", "Stroke Emergency"],
    gallery: [...SOHANA_MOHALI_IMAGES],
    reviews: [],
    faqs: [],
    nearbyPlaces: [],
    insurance: [],
    paymentMethods: [],
    weeklyTimings: [],
    serviceTimings: [{ label: "Emergency", hours: "24×7" }],
  },
  "sohana-hospital-ludhiana": {
    usePublishedDataOnly: true,
    email: "info@sghshospitals.com",
    website: "https://www.sghshospitals.com/",
    sourceWebsite: SOHANA_SOURCE.website,
    fullDescription: "Sohana Hospital - Ludhiana is listed as a Sohana Hospital branch on the official hospital website.",
    helpline: "8725001336",
    locality: "Pakhowal Road",
    departments: [],
    centersOfExcellence: [],
    treatments: [],
    doctors: [],
    services: [],
    facilities: [],
    branches: sohanaBranchesFor("sohana-hospital-ludhiana"),
    emergencyServices: [],
    gallery: [],
    reviews: [],
    faqs: [],
    nearbyPlaces: [],
    insurance: [],
    paymentMethods: [],
    weeklyTimings: [],
    serviceTimings: [],
    highlights: [],
  },
  "sohana-hospital-khanna": {
    usePublishedDataOnly: true,
    email: "info@sghshospitals.com",
    website: "https://www.sghshospitals.com/",
    sourceWebsite: SOHANA_SOURCE.website,
    fullDescription: "Sohana Hospital - Khanna is listed as a Sohana Hospital branch on the official hospital website.",
    helpline: "8725001352",
    locality: "Malerkotla Road",
    departments: [],
    centersOfExcellence: [],
    treatments: [],
    doctors: [],
    services: [],
    facilities: [],
    branches: sohanaBranchesFor("sohana-hospital-khanna"),
    emergencyServices: [],
    gallery: [],
    reviews: [],
    faqs: [],
    nearbyPlaces: [],
    insurance: [],
    paymentMethods: [],
    weeklyTimings: [],
    serviceTimings: [],
    highlights: [],
  },
  "city-care-hospital": {
    email: "info@citycarehospital.com",
    website: "www.citycarehospital.com",
    tagline: "Advanced Care. Healthier Tomorrow.",
    fullDescription:
      "City Care Hospital, established in 2008, is a trusted multispeciality hospital in Chandigarh providing comprehensive healthcare services. With a team of experienced doctors, advanced medical technology and a patient-centric approach, we strive to deliver high-quality care to every individual.",
    emergencyPhone: "0172-4620811",
    locality: "Near Sector 9 Market",
    pincode: "160009",
    establishedYear: "2008",
    ownership: "Private",
    totalBeds: "250+",
    icuBeds: "40",
    accreditation: "NABH",
    ambulanceAvailable: true,
    emergencyAvailable: true,
    highlights: ["Open Now", "8:00 AM - 8:00 PM", "24×7 Emergency", "250+ Beds", "NABH Accredited"],
  },
  "pgimer-chandigarh": {
    usePublishedDataOnly: true,
    email: "pgimer-chd@nic.in",
    website: "https://pgimer.edu.in/",
    sourceWebsite: PGIMER_SOURCE.website,
    tagline: "Institute of National Importance · Tertiary Care",
    fullDescription:
      "Postgraduate Institute of Medical Education and Research (PGIMER), Chandigarh started in 1962 and is an Institute of National Importance under the Ministry of Health and Family Welfare, Government of India. It provides high-quality tertiary patient care, postgraduate medical education and research. The main patient-care campus includes Nehru Hospital along with Advanced Cardiac, Eye, Pediatric and Trauma Centres.",
    emergencyPhone: "0172-2756565",
    helpline: "0172-2756565",
    locality: "Sector 12",
    pincode: "160012",
    establishedYear: "1962",
    ownership: "Government",
    totalBeds: "1400",
    accreditation: "Institute of National Importance",
    ambulanceAvailable: true,
    emergencyAvailable: true,
    highlights: ["24×7 Emergency", "1400 Beds", "Advanced Trauma Centre", "Advanced Cardiac Centre"],
    departments: PGIMER_DEPARTMENTS,
    centersOfExcellence: PGIMER_CENTRES,
    treatments: [],
    doctors: [],
    services: PGIMER_SERVICES,
    facilities: PGIMER_FACILITIES,
    branches: [],
    emergencyServices: [
      "Emergency Reception (24×7)",
      "Advanced Trauma Centre",
      "Advanced Cardiac Centre",
      "ICU & Critical Care",
      "Ambulance Support",
    ],
    gallery: [...PGIMER_IMAGES],
    reviews: [],
    faqs: [
      {
        id: "faq-1",
        question: "What are the emergency contact numbers?",
        answer:
          "Emergency reception is available round the clock at 0172-2756565, 0172-2756464, 0172-2756005 and 0172-2746018 (source: pgimer.edu.in).",
      },
      {
        id: "faq-2",
        question: "What are general OPD registration timings?",
        answer:
          "General OPDs: 8:00 AM – 11:00 AM (Monday–Friday) and 8:00 AM – 10:30 AM (Saturday and gazetted holidays), as published on the PGIMER website.",
      },
      {
        id: "faq-3",
        question: "Where is PGIMER located?",
        answer: "PGIMER campus is in Sector-12, Chandigarh, PIN-160012, with the main entrance on Madhya Marg.",
      },
      {
        id: "faq-4",
        question: "How can I contact the institute?",
        answer:
          "EPBAX: 0172-2747585 / 2747586 / 2755450. Email: pgimer-chd@nic.in. Official website: pgimer.edu.in.",
      },
    ],
    nearbyPlaces: [],
    insurance: [],
    paymentMethods: [],
    weeklyTimings: [
      { day: "Monday", hours: "Emergency 24×7 · OPD 8:00 AM – 11:00 AM" },
      { day: "Tuesday", hours: "Emergency 24×7 · OPD 8:00 AM – 11:00 AM" },
      { day: "Wednesday", hours: "Emergency 24×7 · OPD 8:00 AM – 11:00 AM" },
      { day: "Thursday", hours: "Emergency 24×7 · OPD 8:00 AM – 11:00 AM" },
      { day: "Friday", hours: "Emergency 24×7 · OPD 8:00 AM – 11:00 AM" },
      { day: "Saturday", hours: "Emergency 24×7 · OPD 8:00 AM – 10:30 AM" },
      { day: "Sunday", hours: "Emergency 24×7" },
    ],
    serviceTimings: [
      { label: "Emergency Reception", hours: "Round the Clock" },
      { label: "Nehru Hospital Reception", hours: "7:00 AM – 6:00 PM" },
      { label: "Advanced Trauma Centre", hours: "Round the Clock" },
      { label: "Advanced Cardiac Centre", hours: "Round the Clock" },
      { label: "Advanced Pediatric Centre", hours: "Round the Clock" },
      { label: "Advanced Eye Centre", hours: "Round the Clock" },
      { label: "New OPD Reception", hours: "7:00 AM – 4:00 PM" },
      { label: "General OPD Registration", hours: "Mon–Fri 8:00–11:00 AM · Sat 8:00–10:30 AM" },
    ],
  },
};

function defaultFaqs(name: string): HospitalFaq[] {
  return [
    {
      id: "faq-1",
      question: `Is ${name} open 24 hours?`,
      answer: `${name} offers emergency services around the clock. Regular OPD timings may differ, so check the timings section before you visit.`,
    },
    {
      id: "faq-2",
      question: `Does ${name} provide emergency services?`,
      answer: "Yes. Emergency and trauma support is available with trained staff and critical care facilities.",
    },
    {
      id: "faq-3",
      question: "Does the hospital provide ambulance services?",
      answer: "Ambulance support is available for emergency transfers and patient movement.",
    },
    {
      id: "faq-4",
      question: `Does ${name} accept insurance?`,
      answer: "Cashless and reimbursement options are available with major insurance partners. Confirm coverage at the help desk.",
    },
    {
      id: "faq-5",
      question: "Is parking available?",
      answer: "On-site parking is available for patients and visitors.",
    },
    {
      id: "faq-6",
      question: "How can I book an appointment?",
      answer: "Call the hospital, use Book Appointment on this page, or visit the OPD reception during working hours.",
    },
    {
      id: "faq-7",
      question: "What departments are available?",
      answer: "Key specialities are listed in the Departments section. Reception can guide you to the right OPD.",
    },
    {
      id: "faq-8",
      question: "What are the OPD timings?",
      answer: "OPD is typically open during the hospital’s listed visiting hours. Sunday may run on an emergency-only schedule.",
    },
  ];
}

function defaultWeeklyTimings(timing?: string) {
  const weekday = timing && timing !== "24 hours" ? timing : "8:00 AM - 8:00 PM";
  const sunday = timing === "24 hours" ? "24 Hours" : "24 Hours / Emergency Only";

  return [
    { day: "Monday", hours: weekday },
    { day: "Tuesday", hours: weekday },
    { day: "Wednesday", hours: weekday },
    { day: "Thursday", hours: weekday },
    { day: "Friday", hours: weekday },
    { day: "Saturday", hours: weekday },
    { day: "Sunday", hours: sunday },
  ];
}

function hospitalRecords(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value)
    ? value.filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
    : [];
}

function hospitalText(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

function isActiveRecord(record: Record<string, unknown>) {
  return record.active !== false && record.active !== 0 && record.active !== "0";
}

function hospitalItems(value: unknown): HospitalNamedItem[] {
  return hospitalRecords(value)
    .filter(isActiveRecord)
    .map((record, index) => ({
      id: hospitalText(record.id) ?? `${hospitalText(record.name) ?? "item"}-${index}`,
      name: hospitalText(record.name) ?? "",
      icon: hospitalText(record.icon) ?? "stethoscope",
      description: hospitalText(record.description),
      sortOrder: Number(record.sort_order ?? index),
    }))
    .filter((item) => item.name)
    .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder));
}

function hospitalDoctors(value: unknown): HospitalDoctor[] {
  return hospitalRecords(value)
    .filter(isActiveRecord)
    .map((record, index) => ({
      id: hospitalText(record.id) ?? `${hospitalText(record.name) ?? "doctor"}-${index}`,
      name: hospitalText(record.name) ?? "",
      designation: hospitalText(record.designation),
      speciality: hospitalText(record.speciality) ?? hospitalText(record.designation),
      qualification: hospitalText(record.qualification),
      experienceYears: typeof record.experience_years === "number" ? record.experience_years : undefined,
      timing: hospitalText(record.consultation_timings),
      consultationFee: hospitalText(record.consultation_fee),
      imageSrc: hospitalText(record.profile_image_url),
      profileUrl: hospitalText(record.profile_url),
      appointmentUrl: hospitalText(record.appointment_url),
      sortOrder: Number(record.sort_order ?? index),
    }))
    .filter((doctor) => doctor.name)
    .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder));
}

function hospitalWeeklyTimings(value: unknown) {
  return hospitalRecords(value)
    .filter((record) => hospitalText(record.day))
    .map((record) => ({
      day: hospitalText(record.day) ?? "",
      hours: record.closed
        ? "Closed"
        : [hospitalText(record.opening_time), hospitalText(record.closing_time)].filter(Boolean).join(" – "),
      sortOrder: Number(record.sort_order ?? 0),
    }))
    .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
    .map(({ day, hours }) => ({ day, hours }));
}

function hospitalServiceTimings(value: unknown) {
  return hospitalRecords(value)
    .filter((record) => hospitalText(record.service_name))
    .map((record) => ({
      label: hospitalText(record.service_name) ?? "",
      hours: record.closed
        ? "Closed"
        : record.all_day
          ? "24×7"
          : [hospitalText(record.opening_time), hospitalText(record.closing_time)].filter(Boolean).join(" – "),
      sortOrder: Number(record.sort_order ?? 0),
    }))
    .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
    .map(({ label, hours }) => ({ label, hours }));
}

export function resolveHospitalDetails(listing: Listing): ResolvedHospitalDetail {
  const apiBacked = listing.id.startsWith("api-");
  const extra = apiBacked ? {} : HOSPITAL_EXTRAS[listing.slug] ?? {};
  const hospitalData = apiBacked ? listing.hospitalData ?? {} : {};
  const publishedOnly = apiBacked || Boolean(extra.usePublishedDataOnly);
  const gallery = listing.id.startsWith("api-")
    ? listing.gallery?.length
      ? listing.gallery
      : listing.imageSrc
        ? [listing.imageSrc]
        : []
    : extra.gallery ??
      (publishedOnly
        ? listing.gallery ?? []
        : listing.imageSrc
          ? [listing.imageSrc, ...HOSPITAL_GALLERY.filter((src) => src !== listing.imageSrc)].slice(0, 5)
          : HOSPITAL_GALLERY);
  const availability = hospitalText(hospitalData.emergency_availability);
  const emergencyAvailable = apiBacked
    ? availability
      ? availability !== "Not Available"
      : undefined
    : extra.emergencyAvailable ?? listing.emergencyAvailable ?? listing.tags?.includes("Emergency") ?? listing.tags?.includes("24x7");
  const highlights =
    extra.highlights ??
    (publishedOnly
      ? [
          availability === "24×7" ? "24×7 Emergency" : availability === "Specified Hours" ? hospitalText(hospitalData.emergency_hours) : null,
          listing.totalBeds ? `${listing.totalBeds} Beds` : null,
          listing.accreditation ? `${listing.accreditation} Accredited` : null,
        ].filter((item): item is string => Boolean(item))
      : [
          listing.isOpen ? "Open Now" : listing.timing ? listing.timing : null,
          listing.timing,
          emergencyAvailable ? "24×7 Emergency" : null,
          listing.tags?.includes("ICU") ? "ICU Available" : null,
          listing.verified ? "Verified Hospital" : null,
        ].filter((item, index, items): item is string => Boolean(item) && items.indexOf(item) === index));

  return {
    ...listing,
    rating: undefined,
    reviewCount: undefined,
    gallery,
    email: extra.email ?? listing.email ?? (publishedOnly ? "" : `care@${listing.slug}.iinfind.com`),
    website: extra.website ?? listing.website ?? (publishedOnly ? "" : "www.iinfind.com"),
    helpline: extra.helpline ?? listing.helpline,
    appointmentUrl: extra.appointmentUrl ?? hospitalText(hospitalData.appointment_url) ?? listing.appointmentUrl,
    staffCount: extra.staffCount,
    sourceWebsite: extra.sourceWebsite,
    tagline: extra.tagline ?? listing.tagline,
    fullDescription:
      extra.fullDescription ??
      (publishedOnly
        ? listing.description
        : `${listing.name} is a trusted ${listing.categoryLabel?.toLowerCase() ?? "hospital"} in ${listing.city}. ${listing.description} Patients can find OPD, diagnostics and inpatient support with a clear, professional care process.`),
    emergencyPhone: extra.emergencyPhone ?? listing.emergencyPhone,
    emergencyHours: apiBacked ? hospitalText(hospitalData.emergency_hours) : undefined,
    googleMapsUrl: apiBacked ? listing.googleMapsUrl : undefined,
    locality: extra.locality ?? listing.locality,
    pincode: extra.pincode ?? listing.pincode,
    establishedYear: extra.establishedYear ?? listing.establishedYear,
    ownership: extra.ownership ?? listing.ownership ?? (publishedOnly ? undefined : listing.templeType === "government" ? "Government" : "Private"),
    totalBeds: extra.totalBeds ?? listing.totalBeds,
    icuBeds: extra.icuBeds,
    accreditation: extra.accreditation ?? listing.accreditation,
    ambulanceAvailable: extra.ambulanceAvailable ?? listing.ambulanceAvailable ?? (publishedOnly ? undefined : listing.tags?.includes("Emergency")),
    emergencyAvailable,
    highlights,
    departments: extra.departments ?? (apiBacked ? hospitalItems(hospitalData.departments) : publishedOnly ? [] : DEFAULT_DEPARTMENTS),
    centersOfExcellence: extra.centersOfExcellence ?? [],
    treatments: extra.treatments ?? (apiBacked ? hospitalItems(hospitalData.treatments) : []),
    doctors: extra.doctors ?? (apiBacked ? hospitalDoctors(hospitalData.doctors) : publishedOnly ? [] : DEFAULT_DOCTORS),
    services: extra.services ?? (apiBacked ? hospitalItems(hospitalData.services) : publishedOnly ? [] : DEFAULT_SERVICES),
    facilities: extra.facilities ?? (apiBacked ? hospitalItems(hospitalData.facilities) : publishedOnly ? [] : DEFAULT_FACILITIES),
    branches: extra.branches ?? [],
    emergencyServices: extra.emergencyServices ?? [],
    insurance: extra.insurance ?? (publishedOnly ? [] : DEFAULT_INSURANCE),
    paymentMethods: extra.paymentMethods ?? (publishedOnly ? [] : DEFAULT_PAYMENTS),
    weeklyTimings: extra.weeklyTimings ?? (apiBacked ? hospitalWeeklyTimings(hospitalData.weekly_timings) : publishedOnly ? [] : defaultWeeklyTimings(listing.timing)),
    serviceTimings: extra.serviceTimings ?? (apiBacked ? hospitalServiceTimings(hospitalData.service_timings) : publishedOnly ? [] : [
      { label: "Emergency", hours: emergencyAvailable ? "24×7" : listing.timing ?? "During hospital hours" },
      { label: "OPD", hours: listing.timing && listing.timing !== "24 hours" ? listing.timing : "8:00 AM - 8:00 PM" },
      { label: "Pharmacy", hours: "8:00 AM - 10:00 PM" },
      { label: "Laboratory", hours: "8:00 AM - 8:00 PM" },
      { label: "Visiting Hours", hours: "10:00 AM - 8:00 PM" },
    ]),
    faqs: extra.faqs ?? (publishedOnly ? [] : defaultFaqs(listing.name)),
    nearbyPlaces: extra.nearbyPlaces ?? (publishedOnly ? [] : DEFAULT_NEARBY),
    reviews: [],
    ratingBreakdown: [],
  };
}
