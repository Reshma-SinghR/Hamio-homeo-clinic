export const CLINIC_INFO = {
  name: "HAMI HOMOEO CLINIC",
  tagline: "Holistic Health & Natural Healing",
  subtitle:
    "Personalized homeopathic care for chronic conditions, preventive wellness, and healthier living.",
  phone: "9605008707",
  phoneFormatted: "+91 9605008707",
  email: "nilamidhun1@gmail.com",
  website: "https://hamihomoeoclinic.vercel.app/",
  doctor: {
    name: "Dr. Nila K J",
    qualification: "BHMS",
    title: "Senior Homeopathic Physician & Holistic Wellness Specialist",
    regNo: "Reg No. 11170",
    experience: "12+ Years Clinical Experience",
    bio: "Dr. Nila K J (BHMS) is a renowned homeopathic physician dedicated to constitutional and root-cause healing. Specializing in chronic auto-immune disorders, lifestyle diseases, pediatric immunity, and severe dermatological conditions, Dr. Nila combines classical homeopathic principles with modern clinical diagnostics. Her compassionate approach ensures each patient receives a tailor-made remedy tailored to their unique physical, mental, and constitutional makeup.",
    specialties: [
      "Chronic Disease Management",
      "Constitutional Homeopathy",
      "Pediatric & Child Health",
      "Dermatological Remedies",
      "Stress & Neuro-Wellness",
    ],
  },
  locations: [
    {
      id: "puthenchira",
      name: "Puthenchira Main Clinic",
      address: "MI Piazza, Puthenchira, Maniyankavu, Thrissur Dist., Kerala",
      phone: "+91 9605008707",
      hours: "Mon - Sat: 9:00 AM - 1:00 PM & 4:00 PM - 8:00 PM",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.2163!2d76.2123!3d10.3254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDE5JzMxLjQiTiA3NsKwMTInNDQuMyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    },
    {
      id: "azhikode",
      name: "Azhikode Branch Clinic",
      address: "Azhikode - Kodungallur, Pin: 680666, Kerala",
      phone: "+91 9605008707",
      hours: "Mon - Sat: 9:30 AM - 12:30 PM & 4:30 PM - 7:30 PM",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3927.1234!2d76.1543!3d10.2187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDEzJzA3LjMiTiA3NsKwMDknMTUuNSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    },
  ],
};

export const HERO_FLOATING_CARDS = [
  {
    id: "chronic",
    title: "Chronic Disease Care",
    icon: "activity",
    tag: "Root-Cause Relief",
  },
  {
    id: "skin",
    title: "Skin & Hair Disorders",
    icon: "sparkles",
    tag: "Psoriasis & Eczema",
  },
  {
    id: "women",
    title: "Women's Health",
    icon: "heart-handshake",
    tag: "PCOS & Balance",
  },
  {
    id: "pediatric",
    title: "Pediatric Care",
    icon: "baby",
    tag: "Gentle Immunity",
  },
  {
    id: "digestive",
    title: "Digestive Wellness",
    icon: "shield-check",
    tag: "IBS & Acidity",
  },
  {
    id: "lifestyle",
    title: "Lifestyle Guidance",
    icon: "sun",
    tag: "Holistic Mind-Body",
  },
];

export const TREATMENTS = [
  {
    id: "chronic-diseases",
    category: "chronic",
    title: "Chronic Diseases Care",
    badge: "Specialist Consultation",
    shortDesc:
      "Comprehensive homeopathic solutions for long-standing conditions like thyroid, diabetes, hypertension, and autoimmune disorders.",
    // fullDesc:
    //   "Homeopathy addresses chronic illness by identifying deep-rooted constitutional imbalances. Rather than suppressing symptoms, remedies stimulate your body's intrinsic self-healing mechanisms to achieve long-term remission.",
    // symptoms: [
    //   "Thyroid Dysfunction (Hypo/Hyper)",
    //   "Autoimmune Flare-ups",
    //   "Chronic Fatigue Syndrome",
    //   "Hypertension & Vascular Health",
    //   "Metabolic Imbalances",
    // ],
    // duration: "3 - 6 Months Constitutional Protocol",
    icon: "activity",
    image: "/assets/homeopathy_remedies_detail.jpg",
  },
  {
    id: "skin-disorders",
    category: "skin",
    title: "Skin & Hair Care",
    badge: "100% Steroid Free",
    shortDesc:
      "Gentle and effective healing for Psoriasis, Eczema, Acne, Vitiligo, Warts, and Alopecia without steroid side effects.",
    fullDesc:
      "Skin conditions are outward expressions of internal vital force disturbance. Our customized homeopathic remedies purify from within, clearing inflammatory skin lesions permanently.",
    symptoms: [
      "Psoriasis & Scaly Plaques",
      "Atopic Eczema & Intractable Itching",
      "Severe Cystic Acne",
      "Alopecia Areata & Hair Loss",
      "Urticaria & Skin Allergies",
    ],
    duration: "2 - 4 Months Protocol",
    icon: "sparkles",
    image: "/assets/clinic_consultation_room.jpg",
  },
  {
    id: "allergies-respiratory",
    category: "respiratory",
    title: "Allergies & Asthma",
    badge: "Natural Airway Relief",
    shortDesc:
      "Permanent relief from allergic rhinitis, sinusitis, chronic cough, and bronchial asthma with natural immune modulation.",
    fullDesc:
      "Hypersensitive immune responses cause recurrent sneezing, nasal polyps, and wheezing. Homeopathy desensitizes the body's allergic response safely for children and adults.",
    symptoms: [
      "Recurrent Morning Sneezing",
      "Chronic Sinus Blockage",
      "Asthmatic Wheezing & Breathlessness",
      "Dust & Pollen Allergy",
      "Nasal Polyps",
    ],
    duration: "1 - 3 Months Desensitization",
    icon: "wind",
    image: "/assets/hero_clinic_reception.jpg",
  },
  {
    id: "migraine-neurology",
    category: "neurology",
    title: "Migraine & Neuralgia",
    badge: "Pain-Free Living",
    shortDesc:
      "Relieve throbbing sick headaches, trigeminal neuralgia, and cervical spondylosis through gentle method of healing.",
    fullDesc:
      "Chronic pain and vascular migraines often stem from nerve tension and stress sensitivity. Our remedies calm hyperactive nerve signals and restore micro-circulation.",
    symptoms: [
      "Unilateral Throbbing Headache",
      "Nausea & Light Sensitivity",
      "Trigeminal Neuralgia Pain",
      "Cervical Spondylosis Stiffness",
      "Stress Tension Headaches",
    ],
    duration: "2 - 4 Weeks Initial Relief",
    icon: "brain",
    image: "/assets/homeopathy_remedies_detail.jpg",
  },
  {
    id: "arthritis-joint",
    category: "musculoskeletal",
    title: "Arthritis & Joint Health",
    badge: "Restored Mobility",
    shortDesc:
      "Holistic care for Rheumatoid Arthritis, Osteoarthritis, Gout, Lumbar Spondylitis, and Sciatica.",
    fullDesc:
      "Joint cartilage degradation and uric acid accumulation cause excruciating stiffness. Homeopathy reduces inflammation, checks joint deformation, and enhances flexibility.",
    symptoms: [
      "Morning Joint Stiffness",
      "Rheumatoid Inflammatory Pain",
      "High Uric Acid & Gout Flares",
      "Sciatica Nerve Pain down legs",
      "Back Stiffness & Disc Prolapse",
    ],
    duration: "3 - 5 Months Care",
    icon: "bone",
    image: "/assets/clinic_consultation_room.jpg",
  },
  {
    id: "womens-health",
    category: "women",
    title: "Women's Health & PCOS",
    badge: "Hormonal Harmony",
    shortDesc:
      "Natural hormonal balance for PCOS/PCOD, irregular menses, fibroids, endometriosis, and menopausal distress.",
    fullDesc:
      "Hormonal harmony is restored without synthetic hormones. We address ovarian cysts, mood fluctuations, weight gain, and dysmenorrhea safely.",
    symptoms: [
      "PCOS & Ovarian Cysts",
      "Irregular / Painful Periods",
      "Uterine Fibroids Support",
      "Menopausal Hot Flashes & Anxiety",
      "Thyroid-Induced Weight Gain",
    ],
    duration: "3 - 6 Months Balancing",
    icon: "heart-handshake",
    image: "/assets/hero_clinic_reception.jpg",
  },
  {
    id: "pediatric-care",
    category: "pediatrics",
    title: "Pediatric & Child Care",
    badge: "Sweet Pellets Safe for Kids",
    shortDesc:
      "Gentle, personalized care for recurrent childhood conditions, including tonsillitis, adenoids, bedwetting, and immune health support.",
    fullDesc:
      "Children love sweet homeopathic sugar pills! We build robust natural immunity so children suffer fewer colds, ear infections, or digestive disturbances.",
    symptoms: [
      "Recurrent Tonsillitis & Enlarged Adenoids",
      "Frequent Colds & Ear Infections",
      "Poor Appetite & Slow Growth",
      "Bedwetting & Night Fears",
      "Behavioral & Concentration Issues",
    ],
    duration: "Gentle Ongoing Support",
    icon: "baby",
    image: "/assets/homeopathy_remedies_detail.jpg",
  },
  {
    id: "digestive-wellness",
    category: "gastro",
    title: "Digestive Disorders",
    badge: "Gut Health Restoration",
    shortDesc:
      "Targeted treatment for Irritable Bowel Syndrome (IBS), Chronic Gastritis, GERD, Fatty Liver, and kidney disease, Hemorrhoids, Fistula, Gallbladder stone.",
    fullDesc:
      "The gut is our second brain. Homeopathy normalizes bowel motility, repairs gastric mucosa, reduces hyperacidity, and supports liver detoxification.",
    symptoms: [
      "IBS (Alternate Constipation & Diarrhea)",
      "Chronic Acid Reflux & Heartburn",
      "Bloating & Abdominal Distension",
      "Grade I/II Hemorrhoids (Piles)",
      "Fatty Liver & Sluggish Digestion",
    ],
    duration: "1 - 3 Months Gut Healing",
    icon: "shield-check",
    image: "/assets/clinic_consultation_room.jpg",
  },
  {
    id: "stress-wellness",
    category: "mind",
    title: "Stress, Anxiety & Insomnia",
    badge: "Mind-Body Restoration",
    shortDesc:
      "Calm your mental state, reduce anxiety, improve sleep quality, and relieve mental exhaustion naturally.",
    fullDesc:
      "Mental and emotional stress directly impacts physical health. Homeopathic micro-remedies rebalance neurotransmitter harmony without addictive chemical sedatives.",
    symptoms: [
      "Chronic Anxiety & Panic Attacks",
      "Insomnia & Restless Sleep",
      "Work Burnout & Mental Exhaustion",
      "Mood Oscillations",
      "Psychosomatic Aches",
    ],
    duration: "2 - 4 Weeks Nervous Balance",
    icon: "sun",
    image: "/assets/hero_clinic_reception.jpg",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "100% Natural & Gentle",
    desc: "Derived from pure botanical, mineral, and natural sources that work in harmony with your vital energy.",
    icon: "leaf",
  },
  {
    title: "Zero Harmful Side Effects",
    desc: "Completely safe for infants, pregnant women, elderly patients, and long-term constitutional therapies.",
    icon: "shield",
  },
  {
    title: "Individualized Care",
    desc: "No 'one-size-fits-all'. Dr. NIla K J evaluates your complete physical, mental, and genetic profile.",
    icon: "user-check",
  },
  {
    title: "Experienced Doctor",
    desc: "Led by Dr. Nila K J (BHMS) with over a decade of clinical excellence in chronic disease cure.",
    icon: "award",
  },
  {
    title: "Root Cause Cure",
    desc: "Focuses on eradicating the true underlying origin of illness rather than temporary symptom masking.",
    icon: "target",
  },
  {
    title: "Family Friendly Clinic",
    desc: "A warm, sunlit, relaxing clinic space designed for complete comfort, warm hospitality, and peace of mind.",
    icon: "heart",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Varma",
    location: "Thrissur",
    condition: "Chronic Psoriasis (5 Years)",
    rating: 5,
    quote:
      "I had tried multiple creams and steroids for 5 years with zero lasting relief. Within 4 months of Dr. NIla's constitutional homeopathic treatment at Hami Homoeo Clinic, my skin cleared up completely. Highly recommended!",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    name: "Anitha S.",
    location: "Kodungallur",
    condition: "PCOS & Irregular Cycle",
    rating: 5,
    quote:
      "Dr. NIla K J's patient listening and natural remedies brought back regular natural cycles without synthetic hormones. The clinic environment is so soothing and professional.",
    avatar: "assets/Review1.jpg",
  },
  {
    id: 3,
    name: "Subhash Kumar",
    location: "Irinjalakuda",
    condition: "Severe Sinusitis & Asthma",
    rating: 5,
    quote:
      "My 8-year-old son used to need nebulizers every rainy season. After starting gentle homeopathic sweet pills at Hami Homoeo Clinic, her immunity improved drastically. No attacks this monsoon!",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 4,
    name: "Dr. Lakshmi Menon",
    location: "Ernakulam",
    condition: "Migraine & Cervical Spondylosis",
    rating: 5,
    quote:
      "Being a medical professional myself, I was impressed by Dr. NIla's deep scientific grasp of homeopathy and holistic diagnostics. My chronic migraines have reduced by 95%.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
  },
];

export const BLOGS = [
  {
    id: "constitutional-homeopathy",
    title: "Understanding Constitutional Homeopathy for Chronic Illness",
    category: "Holistic Science",
    readTime: "5 min read",
    date: "July 18, 2026",
    summary:
      "Discover how treating your unique mind-body blueprint unlocks true long-term remission for chronic conditions.",
    image: "/assets/homeopathy_remedies_detail.jpg",
    content: `
      <h3>What is Constitutional Homeopathy?</h3>
      <p>Unlike conventional medicine which often prescribes the same medication for a given disease label, homeopathy treats the individual experiencing the disease. Constitutional Homeopathy takes into account your entire physical makeup, emotional temperament, genetic predispositions, and environmental stressors.</p>
      
      <h3>How Dr. NIla K J Selects Your Remedy</h3>
      <p>During your initial consultation at Hami Homoeo Clinic, Dr. NIla spends detailed time mapping out:</p>
      <ul>
        <li>Physical thermal reactions (sensitivity to heat/cold)</li>
        <li>Digestive inclinations and food cravings</li>
        <li>Sleep patterns and dream characteristics</li>
        <li>Emotional triggers and stress responses</li>
      </ul>
      
      <h3>The Principle of Minimum Dose</h3>
      <p>Homeopathic micro-doses act as a gentle biological key, triggering your body's immune memory and self-repair systems without toxicity or drug dependency.</p>
    `,
  },
  {
    id: "natural-skin-healing",
    title: "Overcoming Psoriasis & Eczema Without Steroids",
    category: "Dermatology",
    readTime: "4 min read",
    date: "July 10, 2026",
    summary:
      "Why topical suppressive creams fail in the long run and how internal homeopathic blood purification cleanses skin from within.",
    image: "/assets/clinic_consultation_room.jpg",
    content: `
      <h3>The Skin as an Internal Mirror</h3>
      <p>Psoriasis, eczema, and severe allergic dermatitis are not just skin-deep problems. They stem from internal immune dysregulation. Suppressing these eruptions with heavy steroid creams often pushes the disorder deeper into internal organs, leading to asthma or joint pains later.</p>
      
      <h3>Homeopathic Dermatology at Hami Clinic</h3>
      <p>Dr. NIla K J utilizes specialized plant and mineral formulations like <em>Graphites, Arsenicum Album, and Sulphur</em> in ultra-dilution to soothe inflammation, halt rapid skin cell multiplication in psoriasis, and restore soft, healthy skin naturally.</p>
    `,
  },
  {
    id: "child-immunity-guide",
    title: "Building Natural Immunity in Children: A Parent's Guide",
    category: "Pediatrics",
    readTime: "6 min read",
    date: "June 28, 2026",
    summary:
      "Say goodbye to frequent antibiotic cycles for childhood colds, tonsillitis, and ear infections.",
    image: "/assets/hero_clinic_reception.jpg",
    content: `
      <h3>Breaking the Antibiotic Cycle</h3>
      <p>Frequent antibiotic courses can disrupt a developing child's gut microbiome and compromise their innate immunity. Homeopathy offers sweet, easy-to-take globule remedies that children love, without any stress or bitter taste.</p>
      
      <h3>Common Childhood Conditions Treated</h3>
      <p>At Hami Homoeo Clinic, we routinely treat recurrent tonsillitis, adenoids hypertrophy, pediatric asthma, bedwetting, and digestive sensitivity with gentle constitutional remedies.</p>
    `,
  },
];

export const FAQS = [
  {
    q: "How fast do homeopathic medicines work for chronic conditions?",
    a: "Acute illnesses like colds or acute headaches often show relief within hours. For chronic conditions (like Psoriasis, PCOS, or Arthritis), noticeable improvement begins within 2 to 4 weeks, with progressive long-term healing over 3 to 6 months.",
  },
  {
    q: "Are there any dietary restrictions while taking homeopathic medicine?",
    a: "Modern homeopathy requires minimal dietary restrictions. We generally advise avoiding strong raw coffee or camphor smells 15 minutes before and after taking medicines so as not to interfere with subtle remedy absorption.",
  },
  {
    q: "Can I take homeopathic medicine along with my existing Allopathic medicines?",
    a: "Yes! Homeopathic medicines can safely be taken alongside conventional medications. Dr. NIla K J will evaluate your current treatments and gradually taper allopathic drugs as your health improves naturally.",
  },
  {
    q: "Are homeopathic medicines safe for babies and pregnant women?",
    a: "Absolutely 100%. Homeopathic remedies are non-toxic, chemical-free, and cause zero side effects, making them the safest healthcare choice for newborns, pregnant mothers, and elderly patients.",
  },
];
