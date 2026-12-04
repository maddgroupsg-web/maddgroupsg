// Four campaign landing pages for ads: Singing, Dance (Hip Hop & K-Pop), Idol Training, Direct School Admission.
// Copy comes only from MADDspace: the client's landing page notes, the live programme pages,
// artistes.maddspace.com.sg (Idol Training) and dsasingapore.com (DSA). Students are not named.
import type { BookingKind } from "@/lib/booking";
import { artistes } from "@/content/artistes";

type Card = { title: string; copy?: string; meta?: string[]; image: string };
type Point = { title: string; copy: string };

export type Section =
  | { type: "logos"; kind: "media" | "schools" | "agencies"; title: string; note?: string }
  | { type: "cards"; id?: string; title: string; sub?: string; items: Card[]; note?: string; tone?: "alt"; sequence?: boolean } // sequence: numbered, appear one by one
  | { type: "rows"; id?: string; title: string; sub?: string; items: { label: string; text: string; image: string }[]; tone?: "alt" } // big photo beside text, alternating sides
  | { type: "hoverCards"; id?: string; title: string; sub?: string; items: { title: string; copy: string; image: string }[]; tone?: "alt" } // the words appear on hover or tap
  | { type: "points"; id?: string; title: string; sub?: string; items: Point[]; images: string[]; numbered?: boolean; tone?: "alt" } // images: one photo per point, in order
  | { type: "videos"; id?: string; title: string; sub?: string; slugs: string[] }
  | { type: "stats"; items: { value: string; label: string }[]; note?: string }
  | { type: "steps"; id?: string; title: string; intro?: string; steps: { n: string; title: string; copy: string; image: string }[] }
  | { type: "text"; id?: string; title: string; titleAccent?: string; paras: string[]; image: string; portrait?: boolean; asides?: Point[] }
  | { type: "checks"; title: string; sub?: string; items: string[] }
  | { type: "packages"; id?: string; title: string; sub: string; items: { tag: string; name: string; price: string; per: string; copy: string; points: string[]; billed: string }[]; note: string }
  | { type: "quote"; text: string; name: string; sub?: string }
  | { type: "instructors"; title: string; copy: string; initial: "vocal" | "dance"; only?: boolean }
  | { type: "reviews" }
  | { type: "form" }
  | { type: "faq"; items: { q: string; a: string }[] };

export type Landing = {
  slug: "singing" | "dance" | "idol-training" | "dsa";
  theme: "cyan" | "pink" | "lime" | "gold" | "dsa";
  canonical: string; // the SEO page this campaign page points to
  title: string;
  description: string;
  nav: { label: string; href: string }[];
  cta: string; // label of the main button; it always jumps to the form on the page
  // kickerAccent and headingAccent follow the kicker and heading in the page's second colour (DSA yellow)
  hero: { kicker?: string; kickerAccent?: string; heading: string; headingAccent?: string; sub: string; chips?: string[]; video?: string; image?: string; secondary?: { label: string; href: string } };
  sections: Section[];
  form: {
    kind: BookingKind;
    kinds?: Record<string, BookingKind>; // where one form covers classes that need different kinds of request
    title: string;
    lead: string;
    included?: string[];
    meta?: string;
    guarantee?: string;
    programmes: string[];      // what they can pick in the form
    programmeLabel: string;
    childLabel?: string;       // "Child's name" unless the page says otherwise
    submit: string;
    note?: string;
    alt?: { label: string; href: string }; // a second way to reach the team (e.g. phone consultation slots)
  };
  final: { heading: string; sub?: string; image: string };
};

const guarantee = "Money-Back Guarantee — If the experience is not the right fit, we'll refund your trial — no questions asked.";
const trialLead = "Choosing the right school matters. Our trial lesson allows your child to experience a real class before committing.";

export const landings: Landing[] = [
  // ───────────────────────────── SINGING ─────────────────────────────
  {
    slug: "singing",
    theme: "cyan",
    canonical: "/singing-classes-singapore",
    title: "Singing Classes for Kids & Teens in Singapore | Book a Trial | MADDspace",
    description: "Unlock your child's confidence, stage presence and vocal potential with professional singing classes in Singapore. Exam programmes with London College of Music, Show Choir, Idol Training and private vocals.",
    nav: [{ label: "Programmes", href: "#programmes" }, { label: "Why MADDspace", href: "#difference" }, { label: "Hear our students", href: "#videos" }, { label: "Instructors", href: "#instructors" }, { label: "FAQ", href: "#faq" }],
    cta: "Book a trial class",
    hero: {
      heading: "Singing classes for kids and teens in Singapore",
      sub: "Unlock your child's confidence, stage presence and vocal potential with professional singing classes in Singapore.",
      video: "mts-2026-09-solo",
      secondary: { label: "See our singing programmes", href: "#programmes" },
    },
    sections: [
      { type: "logos", kind: "media", title: "As featured on leading media platforms" },
      {
        type: "cards", id: "programmes", title: "Singing programmes",
        items: [
          { title: "Popstars & Musical Theatre Exam Programme (London College of Music)", copy: "Students have the opportunity to take internationally recognised exams with the London College of Music for Pop/Musical Theatre.", image: "/images/classes/age-10-18/age-10-18-02.jpg" },
          { title: "Sing & Dance Show Choir", copy: "Our Show Choir is not like your regular Choir. We sing, dance and act.", image: "/images/classes/age-6-9/age-6-9-07.jpg" },
          { title: "Idol Training Programme", copy: "Train like a real performer. Record your own music. Form a group. Perform on stage.", image: "/images/achievements/maddartistes.jpg" },
          { title: "Pop & Musical Theatre Vocals", copy: "No two voices are the same and we have mastered just the way to work with voices of different age groups.", image: "/images/classes/age-10-18/age-10-18-01.jpg" },
        ],
      },
      {
        type: "points", id: "difference", numbered: true, tone: "alt",
        title: "More than just singing lessons",
        sub: "We do not just teach singing: the MADDspace difference.",
        images: ["/images/studios/west-03.jpg", "/images/achievements/disneyland.jpg", "/images/classes/age-10-18/age-10-18-01.jpg", "/images/achievements/maddartistes.jpg"],
        items: [
          { title: "Professional recording studio", copy: "Through IDOLLAB, our professional recording and content production studio, students can access opportunities to experience vocal recording, music production and music video projects." },
          { title: "Real performance opportunities out of the classroom", copy: "MADDspace students have opportunities to participate in concerts, recitals, showcases, competitions and public performances, depending on their programme and performance readiness." },
          { title: "International accreditation (London, Korea)", copy: "Students have the opportunity to take internationally recognised exams with the London College of Music for Pop/Musical Theatre or Korea Music Certification Programme for K-Pop Singing." },
          { title: "Artiste development", copy: "Students who demonstrate potential and commitment may be recommended for specialised artiste development programmes under MADD Entertainment." },
        ],
      },
      { type: "videos", id: "videos", title: "Hear our students sing", slugs: ["maddlodies-2025-15-group", "maddlodies-2025-11-solo", "mts-2026-09-solo", "maddlodies-2025-03-group", "maddlodies-2025-25-solo"] },
      {
        type: "stats",
        items: [
          { value: "100%", label: "Pass rate for vocal exams" },
          { value: "85%", label: "Distinction" },
          { value: "80%", label: "DSA success through singing" },
          { value: "6000sqft", label: "Training facilities" },
        ],
      },
      { type: "instructors", initial: "vocal", only: true, title: "Experienced vocal instructors", copy: "Learn how to sing better with our experienced instructors. You can even get to step into our recording studio during your singing lessons." },
      { type: "reviews" },
      { type: "form" },
      {
        type: "faq",
        items: [
          { q: "At what age can my child start singing lessons?", a: "We offer singing programmes for children and teenagers of different ages and abilities. Our team will recommend a suitable vocal programme based on your child's age, experience and vocal development." },
          { q: "Does my child need any prior singing experience?", a: "No. Our singing classes cater to complete beginners as well as experienced singers looking to improve their vocal techniques and performance skills." },
          { q: "What will my child learn during vocal lessons?", a: "Students will develop essential vocal techniques, including breathing, pitch accuracy, vocal control, projection, diction, musicality, harmonisation and performance confidence." },
          { q: "Do you offer group and private singing lessons?", a: "Yes. We offer both group vocal classes and private one-to-one singing lessons. Group classes develop musicality, teamwork and performance skills, while private lessons provide more personalised vocal training." },
          { q: "What types of singing programmes do you offer?", a: "Our vocal programmes include Pop Vocal Training, Musical Theatre, Show Choir, examination-based vocal training and private singing lessons." },
          { q: "Can my child take internationally recognised singing examinations?", a: "Yes. We offer structured vocal examination pathways through internationally recognised examination boards, including London College of Music Examinations (LCME)." },
          { q: "Do you offer DSA preparation through singing?", a: "Yes. Through The DSA Academy, we provide specialised vocal training, audition preparation, portfolio development and interview coaching for students pursuing Direct School Admission (DSA) through singing." },
          { q: "Will my child have opportunities to perform on stage?", a: "Yes. MADDspace students have opportunities to participate in concerts, recitals, showcases, competitions and public performances, depending on their programme and performance readiness." },
          { q: "Will my child have opportunities to record in a professional studio?", a: "Through IDOLLAB, our professional recording and content production studio, students can access opportunities to experience vocal recording, music production and music video projects." },
          { q: "What if my child is shy or lacks confidence in singing?", a: "Our instructors provide a supportive learning environment where students can gradually develop their vocal abilities and confidence. Students are encouraged to progress at their own pace." },
          // The client's note for this answer was cut off after "under MADD Entertainment, with". Awaiting the full sentence.
          { q: "Can my child progress towards becoming a professional singer or artiste?", a: "Students who demonstrate potential and commitment may be recommended for specialised artiste development programmes under MADD Entertainment." },
        ],
      },
    ],
    form: {
      kind: "trial",
      title: "Book a trial class",
      lead: trialLead,
      included: ["60-minute 1-to-1 vocal lesson", "Personalised assessment of your child's level", "Guidance on the most suitable learning pathway", "Opportunity to meet our instructors"],
      meta: "60-minute private session · $60 · Limited slots available",
      guarantee,
      programmeLabel: "Singing programme",
      programmes: ["Popstars & Musical Theatre Exam Programme (London College of Music)", "Sing & Dance Show Choir", "Idol Training Programme", "Pop & Musical Theatre Vocals", "Not sure, please advise"],
      submit: "Book my trial",
    },
    final: { heading: "Singing classes for kids and teens in Singapore", image: "/images/classes/age-10-18/age-10-18-01.jpg" },
  },

  // ───────────────────────── DANCE (HIP HOP & K-POP) ─────────────────────────
  {
    slug: "dance",
    theme: "pink",
    canonical: "/kpop",
    title: "Hip Hop & K-Pop Dance Classes for Kids & Teens in Singapore | Trial from $28 | MADDspace",
    description: "Hip Hop and K-Pop dance classes in Singapore for kids and teens. CSTD (Australia) Hip Hop syllabus, KMCP (Korea) certified K-Pop training, performance and competition opportunities. Group or private lessons from $28.",
    nav: [{ label: "Programmes", href: "#programmes" }, { label: "Why MADDspace", href: "#difference" }, { label: "Watch", href: "#videos" }, { label: "Pathway", href: "#pathway" }, { label: "Instructors", href: "#instructors" }, { label: "FAQ", href: "#faq" }],
    cta: "Book a dance trial",
    hero: {
      heading: "Hip Hop & K-Pop dance classes in Singapore for kids and teens",
      sub: "Build confidence, rhythm, and stage presence through structured dance training designed for real growth.",
      chips: ["Group or private", "From $28", "Ages 3.5 – 18"],
      video: "rec-2026-kstars-racecar",
      secondary: { label: "See our dance programmes", href: "#programmes" },
    },
    sections: [
      { type: "logos", kind: "media", title: "As featured on leading media platforms" },
      {
        type: "cards", id: "programmes", title: "Dance programmes",
        items: [
          { title: "Hip Hop", copy: "From grooves and isolations to footwork and control, students build strong Hip Hop fundamentals that form the base for all future dance training.", meta: ["CSTD (Australia) syllabus", "Ages 3.5 – 18"], image: "/images/classes/age-18-35/age-18-35-02.jpg" },
          { title: "K-Pop", copy: "Learn real K-pop choreography, build stage presence, and perform like BTS, KATSEYE, BABYMONSTER, BLACKPINK & NewJeans.", meta: ["KMCP (Korea) certification"], image: "/images/classes/age-10-18/age-10-18-07.jpg" },
          { title: "Dance crews", copy: "Performance training, competitions, team routines designed for advanced dancers who are ready to take things to the next level.", meta: ["K-Stars", "MANIAX JR", "MADDnificent"], image: "/images/classes/age-10-18/age-10-18-08.jpg" },
        ],
      },
      {
        type: "points", id: "difference", numbered: true, tone: "alt",
        title: "We don't just teach dance, we train performers",
        sub: "Whether your child is dancing for fun, building strong foundations, or working towards competitions and DSA opportunities — MADDspace is for you.",
        images: ["/images/crew/kstars-04.jpg", "/images/crew/maniax-01.jpg", "/images/crew/maddnificent-01.jpg", "/images/classes/holiday-camps/holiday-camps-02.jpg"],
        items: [
          { title: "Train like a real K-Pop idol", copy: "Students are trained in formations, musicality, expressions, and stage presence — the same elements that define real idol performances." },
          { title: "Accredited CSTD (Australia) syllabus", copy: "Our Hip Hop programme follows the internationally recognised CSTD (Australia) syllabus, helping students develop strong technique, musicality, and control through a clear progression pathway." },
          { title: "Performances & competition opportunities", copy: "From in-house showcases to international festivals and competitions, students gain real stage experience and the opportunity to share the spotlight alongside global artistes." },
          { title: "Certified & structured training", copy: "MADDspace is Singapore's only K-Pop school with an internationally recognised certification from KMCP (Korea) and a clear pathway from Foundation to Crews and Artiste-level training." },
        ],
      },
      { type: "videos", id: "videos", title: "Watch the energy", sub: "Our students have graced both local and international stages in countries like China, Thailand, Malaysia, Korea and more.", slugs: ["rec-2026-kstars-racecar", "mj-2025-maddnificent", "rec-2026-m1xxie-like-jennie", "mts-2026-34-mixxie", "mj-2025-kstars", "apiaf-2025-maddnificent"] },
      {
        type: "steps", id: "pathway", title: "Progression pathways", intro: "We don't just teach random choreography — we build dancers.",
        steps: [
          { n: "01", title: "Foundation", copy: "Basic grooves, rhythm, coordination mostly designed for beginner dancers aged 3 - 16 years old", image: "/images/classes/age-6-9/age-6-9-04.jpg" },
          { n: "02", title: "Intermediate", copy: "Stronger technique, musicality, performance, designed for experienced dancers aged 8 - 18 years old", image: "/images/classes/holiday-camps/holiday-camps-04.jpg" },
          { n: "03", title: "Advanced / Elite", copy: "Performance training, competitions, team routines designed for advanced dancers who are ready to take things to the next level", image: "/images/achievements/dap-b.jpg" },
        ],
      },
      { type: "instructors", initial: "dance", only: true, title: "Experienced. Dedicated. Real.", copy: "Whether your child is learning for fun, building confidence, or preparing for competitions or DSA — we guide them with the right balance of structure and support." },
      { type: "reviews" },
      { type: "form" },
      {
        type: "faq",
        // Questions carried over from the K-Pop and Hip Hop pages; answers put together from facts already on those pages. To be confirmed by MADDspace.
        items: [
          { q: "What age can my child start Hip Hop or K-Pop dance classes?", a: "We run group and private dance classes for ages 3.5 to 18. Foundation classes are designed for beginner dancers aged 3 to 16 years old." },
          { q: "Does my child need any prior dance experience?", a: "No. Foundation classes cover basic grooves, rhythm and coordination and are designed for beginner dancers." },
          { q: "How do I book a trial class?", a: "Fill in the form on this page and our team will get back to you to confirm your slot. Group or private lessons start from $28." },
          { q: "What happens after the trial class?", a: "You will receive a personalised assessment of your child's level and guidance on the most suitable learning pathway." },
          { q: "What if the class is not the right fit?", a: "If the experience is not the right fit, we'll refund your trial — no questions asked." },
        ],
      },
    ],
    form: {
      kind: "trial",
      title: "Book a dance trial class",
      lead: trialLead,
      included: ["60-minute 1-to-1 or Group Class", "Personalised assessment of your child's level", "Guidance on the most suitable learning pathway", "Opportunity to meet our instructors"],
      meta: "Group or Private Lessons · From $28 · Limited slots available",
      guarantee,
      programmeLabel: "Dance programme",
      programmes: ["Hip Hop", "K-Pop", "Hip Hop & K-Pop Combo", "Not sure, please advise"],
      submit: "Book my trial",
    },
    final: { heading: "Hip Hop & K-Pop dance classes in Singapore for kids and teens", image: "/images/classes/age-10-18/age-10-18-07.jpg" },
  },

  // ───────────────────────────── IDOL TRAINING ─────────────────────────────
  {
    slug: "idol-training",
    theme: "gold",
    canonical: "/idol-training-singapore",
    title: "Idol & Artiste Training Programme in Singapore | 2027 Enrolment Open | MADDspace",
    description: "More than performing. Become a trainee. A new chapter of training, creation and opportunity with MADD Entertainment: two-hour weekly group experience, four seasonal LABs, trainee portfolio and evaluations.",
    nav: [{ label: "Experience", href: "#experience" }, { label: "Groups", href: "#groups" }, { label: "LABs", href: "#labs" }, { label: "Packages", href: "#packages" }, { label: "FAQ", href: "#faq" }],
    cta: "Enquire / audition",
    hero: {
      kicker: "2027 · MADD Entertainment · Enrolment open",
      heading: "More than performing. Become a trainee.",
      sub: "A new chapter of training, creation and opportunity. Join a community where young talent develops its own voice, builds real performance experience and grows through the MADD Entertainment artiste ecosystem.",
      chips: ["2-hour weekly group experience", "Four seasonal LABs", "Trainee portfolio & evaluations"],
      video: "mj-2025-maddartistes",
      secondary: { label: "Explore ARTISTE packages", href: "#packages" },
    },
    sections: [
      { type: "logos", kind: "agencies", title: "Entertainment companies our students have had opportunities to audition for", note: "Previous audition exposure does not imply agency endorsement, partnership, selection or guaranteed future auditions." },
      {
        type: "points", numbered: true,
        title: "Not just a class. An artiste journey.",
        sub: "At MADD Entertainment, development goes beyond one weekly performance. Our approach connects training, collaborative creation and real projects to help each young artiste develop their own strengths and identity.",
        images: ["/images/crew/dap-16.jpg", "/images/studios/central-05.jpg", "/images/crew/maddartistes-04.jpg", "/images/achievements/maddartistes.jpg"],
        items: artistes.journey.steps,
      },
      {
        type: "cards", id: "experience", tone: "alt",
        title: "Every artiste. A story worth developing.",
        sub: "Our students are supported through a connected training and creative development experience — designed to help them become versatile, expressive and confident performers.",
        items: [
          { title: "Trainee portfolio", copy: "Your story, in photos and video. Individual portfolio development with opportunities for official photography, video shoots and creative material.", image: "/images/crew/maddartistes-04.jpg" },
          { title: "Semester evaluations", copy: "Progress you can see. Regular development reviews and constructive feedback to help guide each artiste's next steps.", image: "/images/crew/dap-19.jpg" },
          { title: "IDOLLAB", copy: "Make real creative content. Selected recording, filming and content opportunities through the MADD Entertainment production ecosystem.", image: "/images/about/about-hero.jpg" },
          { title: "Talent development", copy: "Discover new possibilities. Consideration for suitable showcases, auditions, castings and regional exposure, subject to selection and availability.", image: "/images/crew/maddartistes-06.jpg" },
        ],
      },
      {
        type: "cards", id: "groups",
        title: "Two groups. One artiste vision.",
        sub: "Students train within their assigned performance group, with a new two-hour weekly experience focused on artistic development, collaboration and performance.",
        items: artistes.groups.items,
      },
      {
        type: "points", id: "labs", tone: "alt",
        title: "Train together. Create beyond the classroom.",
        sub: "Our four LABs take place once a week in a separate timeslot from the two-hour DAP or MADDartistes group experience. The LAB focus and timetable vary by season; access differs between ARTISTE and ARTISTE+.",
        images: ["/images/crew/maddartistes-06.jpg", "/images/studios/central-06.jpg", "/images/crew/kstars-05.jpg", "/images/crew/maddartistes-01.jpg"],
        items: artistes.labs.items,
      },
      {
        type: "packages", id: "packages",
        title: "Your talent. Your way to grow.",
        sub: "Choose the development intensity that fits your goals. Both packages share the MADD Entertainment artiste environment, with different levels of coaching and LAB access.",
        items: artistes.packages.items,
        note: "Programme placements, LAB schedules, specific sessions and external opportunities are subject to programme arrangements and availability. LAB sessions are scheduled seasonally and are not a guarantee of participation in every listed activity or music release.",
      },
      { type: "videos", id: "videos", title: "Your next stage could be anywhere.", sub: "Every artiste develops differently. Whether your child loves collaborative singing, dreams of writing original music, or enjoys performing on stage, MADD Entertainment offers a space to discover and expand that potential.", slugs: ["mj-2025-maddartistes", "mj-2025-dap-a", "mj-2025-dap-b", "mj-2025-dap-c"] },
      { type: "instructors", initial: "vocal", title: "Train with our instructors", copy: "Develop your skills in singing, dance, hosting, songwriting and performance — building the skills and confidence of a complete performer." },
      { type: "reviews" },
      { type: "form" },
      {
        type: "faq",
        items: artistes.faq.items,
      },
    ],
    form: {
      kind: "audition",
      title: "Your artiste journey starts here.",
      lead: "Interested in DAP or MADDartistes? Tell us about your child and our team will reach out with the next steps, suitable placement and available training times.",
      programmeLabel: "Programme of interest",
      programmes: ["DAP — ARTISTE (S$468/month)", "DAP — ARTISTE+ (S$868/month)", "MADDartistes — ARTISTE (S$468/month)", "MADDartistes — ARTISTE+ (S$868/month)", "Please recommend a suitable group"],
      childLabel: "Student / artiste name",
      submit: "Apply for audition",
      note: "There is no payment or confirmed enrolment at this stage. Applying does not guarantee acceptance. Our team will contact shortlisted applicants about the assessment process.",
    },
    final: { heading: "Develop. Create. Perform. Evolve.", sub: "Every great artiste starts somewhere. Your next chapter begins here.", image: "/images/crew/maddartistes-02.jpg" },
  },

  // ─────────────────────── DIRECT SCHOOL ADMISSION ───────────────────────
  // Follows dsasingapore.com: its hero, photos, colours (teal-to-green buttons, yellow, teal) and wording.
  {
    slug: "dsa",
    theme: "dsa",
    canonical: "/dsaacademy",
    title: "DSA Preparation Singapore | Dance, Choir & Music for Direct School Admission | The DSA Academy by MADDspace",
    description: "Get your child into their dream school through their passion in performing arts. A structured system built around Proficiency, Performance and Portfolio for Direct School Admission via Choir and/or Dance.",
    nav: [{ label: "Who we are", href: "#about" }, { label: "The 3 P's", href: "#system" }, { label: "Programmes", href: "#programmes" }, { label: "How we help", href: "#help" }, { label: "Instructors", href: "#instructors" }],
    cta: "Book a free consultation",
    hero: {
      kicker: "Welcome to ",
      kickerAccent: "DSA Academy",
      heading: "Get your child into their dream school ",
      headingAccent: "through their passion in performing arts",
      sub: "A structured system built around Proficiency, Performance and Portfolio to help students prepare strategically for Direct Schools Admission via Choir and/or Dance.",
      image: "/images/dsa-site/hero.jpg",
      secondary: { label: "Explore DSA system", href: "#system" },
    },
    sections: [
      { type: "logos", kind: "schools", title: "Schools that our students have entered through DSA dance, choir & music" },
      {
        type: "text", id: "about", title: "Who we", titleAccent: "are", image: "/images/dsa-site/who-we-are.jpg", portrait: true,
        paras: [
          "Featured in The Straits Times and Lianhe Zaobao, and recognised as one of the top music and dance schools for kids and teens, The DSA Academy by MADDspace is built with a singular focus — to develop students who are not only skilled performers, but strong candidates for the DSA pathway.",
          "Through a carefully designed system centred on Proficiency, Performance, and Portfolio, the academy bridges the gap between training and outcomes, providing students with a clear, strategic pathway towards school admissions. With a strong emphasis on real-world exposure, structured progression, and personalised guidance, the academy prepares each student to present themselves with confidence, clarity, and distinction.",
        ],
        asides: [
          { title: "Our mission", copy: "To guide students towards DSA success through structured training, real performance exposure, and strategic portfolio development." },
          { title: "Our vision", copy: "To be a trusted pathway for young performers to grow in skill, confidence, and opportunity." },
        ],
      },
      {
        type: "rows", tone: "alt", title: "Not sure where to start?", sub: "Calling all parents! Are you feeling this way?",
        items: [
          { label: "01", text: "Many students focus only on attending classes and lack exposure.", image: "/images/dsa-site/start-1.jpg" },
          { label: "02", text: "Others perform but lack technical foundation and any form of accreditation at the end of one year of lessons.", image: "/images/dsa-site/start-2.jpg" },
          { label: "03", text: "Some students are extremely talented but have no structured portfolio because their school do not offer them any opportunities outside of the classroom.", image: "/images/dsa-site/start-3.jpg" },
        ],
      },
      {
        type: "hoverCards", id: "system", title: "The 3 P's", sub: "Our 3Ps framework ensures that no gap is left unaddressed.",
        items: [
          { title: "Proficiency", image: "/images/dsa-site/proficiency.jpg", copy: "Building a strong technical foundation is the starting point of every successful DSA journey. Students are trained in core skills such as vocal technique, musicality, rhythm, and movement, with a clear progression pathway tailored to their age and ability. Through consistent training and recognised benchmarks, students develop the discipline, control, and confidence required to meet the standards expected by schools and selection panels." },
          { title: "Performance", image: "/images/dsa-site/performance.jpg", copy: "Beyond technical ability, schools look for students who can communicate, connect, and perform with confidence. Students are given regular opportunities to perform on stage, participate in showcases, and experience real-world performance settings. These experiences help them develop stage presence, adaptability, and the ability to deliver under pressure — all critical qualities during auditions and live assessments." },
          { title: "Portfolio", image: "/images/dsa-site/portfolio.jpg", copy: "A strong portfolio is what ultimately differentiates a student in a competitive selection process. Students are guided in curating a body of work that reflects their strengths, growth, and achievements — including performance recordings, competition exposure, and relevant certifications. This ensures that when opportunities arise, each student is able to present a clear, compelling, and well-positioned profile to schools." },
        ],
      },
      {
        type: "cards", id: "programmes", title: "Our programmes", tone: "alt", sequence: true,
        items: [
          { title: "Foundation Levels", meta: ["P1 – P2"], copy: "Designed for younger students at the start of their journey, this stage emphasises foundational development and exploration. Students are guided through core skills while gradually discovering their preferred DSA track, with curated performance opportunities to build confidence and nurture their interest in the performing arts.", image: "/images/dsa-site/foundation.jpg" },
          { title: "Accelerator Levels", meta: ["P3 – P4"], copy: "Designed for students in Primary 3 to Primary 4, this stage marks a shift towards more intentional development. As students begin to focus on a specific track, they are guided through structured DSA preparation, including opportunities to pursue professional accreditations in Vocals and/or Dance with internationally recognised boards from the UK, Australia, and Korea.", image: "/images/dsa-site/accelerator.jpg" },
          { title: "Advanced Levels", meta: ["P5 – P6"], copy: "Designed for Primary 5 to Primary 6 students approaching DSA, this stage represents the final phase of preparation. Training is highly focused on audition readiness, including repertoire curation, performance polishing, and simulated audition environments. Students will also participate in at least one overseas festival to elevate their exposure and portfolio, and undergo a specialised DSA interview workshop to develop clarity, confidence, and presence when engaging with selection panels.", image: "/images/dsa-site/advanced.jpg" },
        ],
      },
      {
        type: "stats",
        items: [
          { value: "6000sqft", label: "Training facilities" },
          { value: "85%", label: "Distinction" },
          { value: "80%", label: "DSA success through singing" },
        ],
      },
      {
        type: "points", id: "help", numbered: true,
        title: "How we help",
        images: ["/images/dsa-site/portfolio.jpg", "/images/classes/dsa/dsa-04.jpg", "/images/dsa-site/advanced.jpg", "/images/classes/dsa/dsa-06.jpg"],
        items: [
          { title: "DSA portfolio building", copy: "Boost your child's portfolio by attending our accredited Vocal and Dance Programmes from UK, Australia and Korea." },
          { title: "DSA audition preparations", copy: "Not sure what song to sing or what routine to dance for your auditions? We give you the right advice and help you to prepare for your auditions!" },
          { title: "DSA interview workshop", copy: "Ace your interviews with our DSA interview workshop. Find out what are some of the common questions asked and how to answer them effectively." },
          { title: "DSA consultation", copy: "Unsure of where to start? Sign up for our free consultation with the DSA Team so that you know how to kickstart your child's DSA preparations!" },
        ],
      },
      { type: "quote", text: "My child has been with MADDspace & The DSA Academy since 8 years old. During this period, we managed to build a solid portfolio that included her Grade 7 singing certificate and numerous competition awards both in Singapore and overseas. She managed to enter National Junior College through Choir.", name: "Thea Low, mother of a 14-year-old student", sub: "Successfully DSA-ed into National Junior College" },
      { type: "instructors", initial: "vocal", title: "Meet the instructors", copy: "Students are trained in core skills such as vocal technique, musicality, rhythm, and movement, with a clear progression pathway tailored to their age and ability." },
      { type: "reviews" },
      { type: "form" },
    ],
    form: {
      kind: "consultation",
      title: "Book a free DSA consultation",
      lead: "Unsure of where to start? Sign up for our free consultation with the DSA Team so that you know how to kickstart your child's DSA preparations! You will also unlock our complimentary 24-page DSA Guide to discover whether your child is a strong candidate for Direct School Admission.",
      programmeLabel: "Child's current level",
      programmes: ["Foundation Levels (P1 – P2)", "Accelerator Levels (P3 – P4)", "Advanced Levels (P5 – P6)", "Not sure, please advise"],
      submit: "Request my free consultation",
      alt: { label: "Pick a phone consultation slot", href: "https://maddspace.trafft.com/services/dsa-phone-consultation" },
    },
    final: { heading: "Get your child into their dream school through their passion in performing arts", image: "/images/dsa-site/hero.jpg" },
  },
];
