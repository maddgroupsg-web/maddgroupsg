// Holiday camps. Copy, dates, fees, sign-up links and posters are taken from maddspace.com.sg/holiday-camps
// (December 2026). To change a season: edit season, promo and each camp's sessions. A camp with no sessions
// shows under "Not running these holidays" with no sign-up button.
const GROUPED = "Participants will be grouped into smaller groups by ages.";
const KPOP_COPY = ["The camp you MUST attend if you love K-Pop. In this camp, your Child will be exposed to a full day of K-Pop Dance. Dance to your favourite tunes from popular K-Pop Acts: Babymonster, KATSEYE, Hearts2Hearts and Huntrix! Participants will learn the choreography for one song. Once participants have finished learning the choreography, they will take a dance video in smaller groups!"];
const KPOP_GETS = ["Full Class Dance Video", "Individual/Group Dance Video", "Photos & Videos taken throughout the day (Delivered in a Google Drive Link)", "Certificate of Completion"];
export type Camp = { id: string; title: string; type: "1-Day" | "3-Day"; tag?: string; sessions: { code: string; date: string; note?: string }[]; ages: string; agesNote?: string; time: string; venue: string; fee: string; copy: string[]; includes: string[]; url: string; image: string };
export const holidayCamps = {
  intro: ["Looking for something exciting for your Child to do during the upcoming holidays?", "Choose from a range of Singing, Dancing and Signature Sing & Dance options!", "Our action packed, fun filled camps is the perfect chance for your Child to learn new skills and foster new friendships with like minded individuals.", "Our Holiday Camps sell out every holidays.", "So what are you waiting for? Sign up now!"],
  season: "DECEMBER HOLIDAY CAMPS 2026",
  status: "AVAILABLE NOW",
  promoTitle: "BRING A FRIEND PROMOTION",
  promo: [
    { title: "IDOL EXPERIENCE: K-Pop Bootcamp", tag: "BRAND NEW!", rows: [["1 pax", "$628"], ["2 pax", "$568/pax"], ["3 pax or more", "$468/pax"]] },
    { title: "3-Day Camps", rows: [["1 pax", "$568"], ["2 pax", "$468/pax"], ["3 pax or more", "$368/pax"]] },
    { title: "1-Day Camps", rows: [["1 pax", "$268"], ["2 pax", "$218/pax"], ["3 pax or more", "$168/pax"]] },
  ] as { title: string; tag?: string; rows: [string, string][] }[],
  camps: [
    { id: "idol-experience", title: "IDOL EXPERIENCE: K-POP BOOTCAMP", type: "3-Day", tag: "BRAND NEW!",
      sessions: [{ code: "X1", date: "3 Dec - 5 Dec", note: "Limited Slots" }, { code: "X2", date: "10 Dec - 12 Dec", note: "Limited Slots" }, { code: "X3", date: "26 Dec - 28 Dec", note: "Limited Slots" }],
      ages: "10 to 16 Years Old", time: "1pm - 6pm each day", venue: "MADDspace GRID", fee: "$628 per Camp",
      copy: [
        "In partnership with MADD Entertainment, MADDspace proudly presents IDOL EXPERIENCE: K-Pop Holiday Camp 2026 — an exciting 3-day immersive programme designed to give aspiring performers a taste of life as a K-Pop idol trainee!",
        "Train at MADD Group's 6,000 sq ft of facilities, featuring professional dance studios, recording studio, and IDOLLAB. Participants will experience K-Pop dance and vocal training, learn essential recording studio vocal techniques, and take part in a professional music video shoot.",
        "Participants will also enjoy a professional photoshoot with posing lessons to create their very own idol portfolio.",
        "Beyond the training experience, participants will have the opportunity to be scouted by MADD Entertainment, with selected participants standing a chance to receive a scholarship worth up to $6,000 to further develop their artistic talents.",
      ],
      includes: [], url: "https://hitpay.shop/maddentertainment/product/3-day-idolexperience-2026", image: "/images/holiday-dec-2026/idol-experience.jpg" },
    { id: "kpop-1-day", title: "K-POP DANCE CAMP", type: "1-Day",
      sessions: [{ code: "K1", date: "1 Dec" }, { code: "K3", date: "4 Dec", note: "10-16yo, Intermediate - Advanced" }, { code: "K5", date: "10 Dec" }, { code: "K6", date: "13 Dec" }, { code: "K7", date: "15 Dec" }, { code: "K8", date: "17 Dec" }],
      ages: "6 to 16 Years Old", agesNote: GROUPED, time: "1pm - 5pm", venue: "MADDspace GRID", fee: "$268 per Camp",
      copy: KPOP_COPY, includes: KPOP_GETS, url: "https://hitpay.shop/maddentertainment/product/1day-holiday-camps-2026", image: "/images/holiday-dec-2026/kpop-1day.jpg" },
    { id: "kpop-3-day", title: "K-POP DANCE CAMP", type: "3-Day",
      sessions: [{ code: "KD1", date: "30 Nov - 2 Dec" }, { code: "KD2", date: "7 Dec - 9 Dec" }, { code: "KD3", date: "14 Dec - 16 Dec" }, { code: "KD4", date: "21 Dec - 23 Dec" }],
      ages: "6 to 16 Years Old", agesNote: GROUPED, time: "1pm - 5pm", venue: "MADDspace GRID", fee: "$568 per Camp",
      copy: KPOP_COPY, includes: KPOP_GETS, url: "https://hitpay.link/7vwy2f", image: "/images/holiday-dec-2026/kpop-3day.jpg" },
    { id: "popstars", title: "POPSTARS SINGING CAMP", type: "1-Day",
      sessions: [{ code: "P2", date: "12 Dec" }],
      ages: "6 to 16 Years Old", agesNote: GROUPED, time: "1pm - 5pm", venue: "MADDspace GRID", fee: "$268 per Camp",
      copy: ["POPSTARS - Learn fundamental vocal techniques while singing to your favourite tunes! Our experienced instructors will guide participants to sing their favourite songs with proper technique, developing their vocal skills, pitch, rhythm, and musical ear."],
      includes: ["Final Class Video", "Photos & Videos taken throughout the camp (Delivered in a Google Drive Link)", "Certificate of Completion"], url: "https://hitpay.shop/maddentertainment/product/1day-holiday-camps-2026", image: "/images/holiday-dec-2026/popstars.jpg" },
    { id: "hip-hop-bootcamp", title: "HIP HOP BOOTCAMP", type: "3-Day", sessions: [],
      ages: "10 to 16 Years Old", time: "1pm - 5pm", venue: "MADDspace GRID", fee: "$568 per Camp",
      copy: [
        "Get ready to groove and level up at the MADDspace Hip Hop Dance Bootcamp! This exciting three-day holiday camp is perfect for both new and experienced dancers looking to build their hip hop foundations.",
        "Through fun and engaging sessions, participants will learn essential hip hop grooves, techniques, drills, choreography, and freestyling while building confidence and musicality. The camp wraps up with an exciting \"Hip Hop Dance\" music video experience, where dancers get to showcase everything they've learnt.",
      ],
      includes: ["Tutorial videos of techniques learnt", "Photos & videos taken throughout the camp (delivered via a Google Drive link)", "Filming of a Hip Hop Dance Video", "Certificate of Completion"], url: "https://hitpay.link/7vwy2f", image: "/images/holiday-dec-2026/hiphop-bootcamp.jpg" },
    { id: "dance-discovery", title: "DANCE DISCOVERY CAMP", type: "1-Day", sessions: [],
      ages: "6 to 16 Years Old", agesNote: GROUPED, time: "1pm - 5pm", venue: "MADDspace GRID", fee: "$268 per Camp",
      copy: [
        "Get ready to move, groove, and discover something new at the MADDspace Dance Discovery Camp! This high-energy, one-day experience is the perfect chance for kids to dive into a dance style they've never tried before—choose between the cool vibes of hip hop or the expressive flow of contemporary.",
        "Through fun, engaging sessions, participants will pick up foundational moves and essential techniques while building confidence and creativity on the dance floor. No experience needed—just bring your energy and curiosity! Who knows? This could be the start of an exciting lifelong love for dance",
      ],
      includes: ["Tutorial Video for Techniques learnt", "Photos & Videos taken throughout the camp (Delivered in a Google Drive Link)", "Certificate of Completion"], url: "https://hitpay.shop/maddentertainment/product/1day-holiday-camps-2026", image: "/images/holiday-dec-2026/dance-discovery.jpg" },
  ] as Camp[],
  parentsTitle: "WHAT OTHER PARENTS SAY ABOUT OUR CAMPS",
};

export const shortCourses = {
  h1: ["POST-EXAM", "6 WEEKS SHORT COURSES"],
  copy: "Discover a new passion this term with our 6-Week Short Courses in K-Pop Dance, Hip Hop Dance, and Pop Vocal! Designed for ages 9 to 16, these courses help students build skills, confidence, and performance experience in a fun and engaging setting. No prior experience is required, just come ready to learn and have fun!",
  season: "Mar/Sep",
  status: "Q4 : AVAILABLE NOW",
  note: "Kindly Allow The Team Time To Process The Registration",
  courses: ["K-Pop Dance", "Hip Hop Dance", "Pop Vocal"],
};

export const openClasses = {
  h1: "OPEN DANCE CLASSES",
  intro: ["Are you looking for Dance Classes for Adults? Not able to commit to regular classes? MADDspace offers Open Dance Classes for only $18! We offer a whole range of Open classes with different levels for different levels of dancers! Choose from Hip Hop Dance for adults and youth, K-Pop Dance for adults and youth, Contemporary Dance for adults and youth and many more.", "Afraid to join an open class just because you are a beginner with no dancing background? Afraid that the open class is TOO SIMPLE for you? Don't Worry, we got YOU covered!"],
  price: "Price: $18 per class | $15 per class (Package of 5) | $12 per class (Package of 10)",
  note: "Please take note that the booking system closes 3 hours before the start of class. Should you encounter any difficulties booking through the system, kindly text us at 8829 0800 and we will assist you.",
  levels: [
    { name: "Level 1 (Foundation)", copy: "Focus on the basics, improve on the bounces, the musicality and execute the steps. Explore different genres and styles to explore how your body grooves. This is the perfect class for you to explore a new art form and strengthen your foundation." },
    { name: "Level 2 (Technique)", copy: "Feel more confident in executing the foundation steps already? Join our intermediate classes to upgrade your skills as you improve on your coordination, momentum and techniques." },
    { name: "Level 3 (Explore)", copy: "Level 3 (Exploring Your Body & Style): Join our advanced classes to challenge yourself outside of your comfort zone. Learn how to improve on strength control, body dynamics and flow with our talented and experienced instructors." },
  ],
  videos: [
    { title: "Level 2: Jazz Funk, By Prisca (Tuesday, 7:30pm)", copy: "Jazz funk is a lyrical style of dance, perfect for storytelling and projecting emotional depth. It is designed to have broad appeal while still having a kind of magic and thrill in its execution. Come join us today!" },
    { title: "Level 2: Contemporary, By Azizi (Tuesday, 6:30pm)", copy: "Contemporary, developed during the 20th century, involves incorporating aspects of movement from several other genres such as jazz, modern and ballet. Unlike traditional forms of dance, contemporary is considered to be somewhat unbound by much rigidity and rules. The dancers of this genre have the ability to transform a performance based on their own interpretations. Join us and express yourselves freely!" },
    { title: "Level 3: Open, By Dineash (Thursday, 8pm)", copy: "Open-Style choreography refers to the combination of musical styles like This style incorporates a mix of jazz, lyrical, contemporary and hip hop that contributes to self-expression. Come join our open class where you will learn to balance your skills and master some really intricate moves, all while moving to a beat." },
  ],
};

export const studios = {
  intro: "The highly instagrammable MADDspace is a boutique concept studio located in the city and in the West offering classes and workshops in Music, Art, Drama & Dance. We have two locations. One is conveniently located in GR.ID Mall, beside School Of The Arts (SOTA) and 5 minutes walk away from Dhoby Ghaut MRT Station. Our other studio is in the West, located at The Chevrons, and is open 24/7 for bookings.",
  peak: "Non-peak: Weekdays before 5pm · Peak: Weekdays after 5pm, Weekends",
  central: {
    h1: "MADDspace Central ( Dhoby Ghaut )",
    rooms: [
      { name: "Studio A", size: "12.6m x 7m = 88sqm (approx)", standing: 40, seating: 30, nonPeak: "$100 / hour", peak: "$120 / hour" },
      { name: "Studio B", size: "12m x 5m = 60 sqm", standing: 20, seating: 15, nonPeak: "$60 / hour", peak: "$80 / hour" },
      { name: "Studio C", size: "6.5 x 5.5m = 36sqm (approx)", standing: 18, seating: 12, nonPeak: "$50 / hour", peak: "$60 / hour" },
      { name: "Studio D", size: "6m x 5m = 30 sqm", standing: 15, seating: 12, nonPeak: "$50 / hour", peak: "$60 / hour" },
      { name: "Classroom 1", size: "4.5m x 3m = 13 sqm (approx)", standing: 10, seating: 6, nonPeak: "$60 / hour", peak: "$75 / hour" },
      { name: "Classroom 2", size: "4m x 3m = 12 sqm", standing: 4, seating: 2, nonPeak: "$50 / hour", peak: "$60 / hour" },
    ],
  },
  west: {
    h1: "MADDspace Chevrons ( West )",
    rooms: [
      { name: "Studio A", size: "8m x 5m = 40sqm (approx)", standing: 15, seating: 15, nonPeak: "$60 / hour", peak: "$75 / hour" },
      { name: "Vocal Studio", size: "2.5m x 4m = 9sqm (approx)", standing: 3, seating: 3, nonPeak: "$50 / hour", peak: "$60 / hour" },
      { name: "Recording Studio", size: "5.08m 2.97m = 15sqm (approx)", standing: 5, seating: 5, nonPeak: "$50 / hour", peak: "$60 / hour" },
    ],
  },
};
