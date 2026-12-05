// ============================================================
// ALL SITE CONTENT LIVES HERE. Edit this file to update the site.
// ============================================================

// 1) SET YOUR WHATSAPP NUMBER: country code + number, digits only (no + or spaces).
//    Example for Nepal: "9779800000000"
export const WHATSAPP_NUMBER = "+977 9842987909";

export const profile = {
  name: "Baijnath Shah",
  location: "Morang District, Koshi Province, Nepal",
  languages: ["Nepali", "English", "Hindi"],
  roles: ["Public Health Expert", "Ayurveda & Yoga Educator", "Policy Advisor"],
  experience:
    "20+ years of experience in Ayurveda, Yoga, health promotion and natural lifestyle management",
  vision:
    "To establish an integrated health model through Ayurveda, Yoga, and natural lifestyle science that empowers individuals and communities toward preventive, sustainable, and holistic health.",
  // 2) HERO PORTRAIT: put a compressed .webp (about 800x1000) at public/images/hero/profile.webp
  heroImage: "/images/hero/profile.webp",
};

export const inquiryTopics = [
  { id: "training", label: "Yoga & Ayurveda Training", message: "Namaste Baijnath ji, I would like to know about your Yoga & Ayurveda training programs." },
  { id: "workshop", label: "Workshops & Seminars", message: "Namaste Baijnath ji, I would like to invite you for a workshop or seminar." },
  { id: "advisory", label: "Health & Policy Advisory", message: "Namaste Baijnath ji, I would like to discuss health or policy advisory support." },
  { id: "general", label: "General Inquiry", message: "Namaste Baijnath ji, I would like to connect with you." },
];

export const leadership = [
  { icon: "Landmark", title: "Private Secretary to the Honorable Minister for Health, Koshi Province", text: "Strategic planning and province-wide implementation of health, Ayurveda and yoga-based programs." },
  { icon: "Users", title: "President, Nepal Ayurveda Health Workers Society", text: "First president in Koshi Zone and now in Koshi Province, leading policy advocacy and grassroots mobilization across Ayurveda, Yoga and Naturopathy." },
  { icon: "FileText", title: "Health Promotion Program and Policy", text: "Key contributor to formulating and implementing health promotion policy under the Koshi Province Government." },
  { icon: "Megaphone", title: "National Civic Health Movement", text: "Campaigner and leader of the National Civic Health Movement in Nepal." },
  { icon: "ShieldPlus", title: "COVID-19 crisis management", text: "Led pandemic response efforts and received service recognition." },
];

export const qualifications = [
  { icon: "ScrollText", title: "Certificate Level in Ayurveda" },
  { icon: "GraduationCap", title: "Master's Degree in Health Education" },
  { icon: "Flower2", title: "Certified Yoga Teacher & Trainer" },
  { icon: "Droplets", title: "Trainer of Panchakarma / Purvakarma Therapy" },
  { icon: "Activity", title: "Trainer of Non-Communicable Disease (NCD) Prevention Program" },
];

// 3) MEDIA SECTIONS. For each section:
//    - images: put .webp files in the matching public/images/<folder>/ and list them here.
//    - videos: replace each youtubeId with the real 11-character YouTube video ID
//      (the part after "v=" in a YouTube link). Public or Unlisted both work.
//      IDs starting with "REPLACE" show a placeholder card.
export const mediaSections = [
  {
    id: "training",
    title: "Training programs and capacity building",
    intro: "Building a trained community workforce for yoga and Ayurveda, from villages to schools.",
    highlights: [
      { value: "1,000+", label: "yoga teachers trained across Morang District" },
      { value: "50", label: "yoga sadhana centers established and running regularly" },
      { value: "100+", label: "Ayurveda, Yoga and Lifestyle programs with the Ministry of Health, Government of Nepal" },
      { value: "Schools", label: "Ayurveda and Yoga education programs led in schools" },
    ],
    images: [
      { src: "/images/training/training-1.webp", alt: "Yoga teacher training session in Morang", caption: "Yoga teacher training, Morang" },
      { src: "/images/training/training-2.webp", alt: "Yoga sadhana center practice", caption: "Sadhana center practice" },
      { src: "/images/training/training-3.webp", alt: "Ayurveda and yoga class in a school", caption: "School program" },
    ],
    videos: [
      { youtubeId: "REPLACE_ME1", title: "Yoga teacher training", caption: "Highlights from a teacher training batch" },
      { youtubeId: "REPLACE_ME2", title: "Sadhana center", caption: "Daily practice at a community center" },
    ],
  },
  {
    id: "works",
    title: "Major works, campaigns and events",
    intro: "Large public events and grassroots campaigns that bring preventive health to people's daily lives.",
    highlights: [
      { value: "Haridwar", label: "Selected as Nepal's intellectual representative for advanced Yoga & Ayurveda training under Yog Rishi Swami Ramdev Ji and Acharya Balkrishna Ji" },
      { value: "June 21", label: "Province-level Yoga sports events and International Yoga Day celebrations with thousands of participants, in the presence of the Honorable Chief Minister of Koshi Province" },
      { value: "Grassroots", label: "Public health, Ayurveda, Yoga and Naturopathy initiatives and civic health campaigns" },
    ],
    images: [
      { src: "/images/works/works-1.webp", alt: "Advanced training in Haridwar, India", caption: "Haridwar training" },
      { src: "/images/works/works-2.webp", alt: "International Yoga Day celebration in Koshi Province", caption: "International Yoga Day" },
      { src: "/images/works/works-3.webp", alt: "Community health campaign", caption: "Civic health campaign" },
    ],
    videos: [
      { youtubeId: "REPLACE_ME3", title: "International Yoga Day", caption: "Celebration with thousands of participants" },
      { youtubeId: "REPLACE_ME4", title: "Province yoga sports event", caption: "A historic province-level event" },
    ],
  },
  {
    id: "awards",
    title: "Achievements, awards and recognitions",
    intro: "Honors from government, institutions and communities.",
    highlights: [
      { value: "Swasthya Mantralaya", label: "Honored by the Koshi Province Ministry of Health initiative" },
      { value: "Patanjali", label: "Recognized by Patanjali and several health and yoga organizations for contributions to public health and wellness" },
      { value: "COVID-19", label: "Service recognition, appreciation letters and public honors from various institutions" },
    ],
    images: [
      { src: "/images/awards/award-1.webp", alt: "Honor from the Ministry of Health, Koshi Province", caption: "Ministry of Health honor" },
      { src: "/images/awards/award-2.webp", alt: "Patanjali recognition", caption: "Patanjali recognition" },
      { src: "/images/awards/award-3.webp", alt: "COVID-19 appreciation letter", caption: "COVID-19 appreciation" },
    ],
    videos: [
      { youtubeId: "REPLACE_ME5", title: "Award ceremony", caption: "Recognition for public health service" },
    ],
  },
];
