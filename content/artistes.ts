// The 2027 ARTISTE programme. Copy from artistes.maddspace.com.sg (MADD Entertainment), word for word.
// Used by the Idol Training page and by the Idol Training ad landing page, so a change here updates both.
export const artistes = {
  journey: {
    eyebrow: "WHAT'S NEW FOR 2027",
    title: ["NOT JUST A CLASS.", "AN ARTISTE JOURNEY."],
    sub: "At MADD Entertainment, development goes beyond one weekly performance. Our approach connects training, collaborative creation and real projects to help each young artiste develop their own strengths and identity.",
    steps: [
      { title: "Develop", copy: "Build vocal, musical and performance foundations with purpose." },
      { title: "Create", copy: "Explore covers, original ideas and creative collaboration." },
      { title: "Perform", copy: "Take those skills into rehearsals, stages and content." },
      { title: "Evolve", copy: "Discover your own identity and keep progressing as an artiste." },
    ],
  },
  groups: {
    eyebrow: "YOUR PERFORMANCE COMMUNITY",
    title: ["TWO GROUPS.", "ONE ARTISTE VISION."],
    sub: "Students train within their assigned performance group, with a new two-hour weekly experience focused on artistic development, collaboration and performance.",
    items: [
      { title: "Developing Artistes Programme (DAP)", copy: "A supportive, challenging environment for developing performers to build technique, expression, teamwork and confidence through ensemble work. This is open to selected auditionees between the ages of 8 - 13 years old.", meta: ["2 hours weekly", "Audition-based placement"], image: "/images/crew/dap-21.jpg" },
      { title: "MADDartistes", copy: "An advanced performance group for artistes ready to explore sophisticated musical work, artistic identity, ensemble excellence and creative projects. This is open to selected auditionees between the ages of 11 - 18 years old.", meta: ["2 hours weekly", "Audition-based placement"], image: "/images/crew/maddartistes-04.jpg" },
    ],
  },
  labs: {
    eyebrow: "THE CREATIVE LABS",
    title: ["TRAIN TOGETHER.", "CREATE BEYOND THE CLASSROOM."],
    sub: "Our four LABs take place once a week in a separate timeslot from the two-hour DAP or MADDartistes group experience. The LAB focus and timetable vary by season; access differs between ARTISTE and ARTISTE+.",
    items: [
      { title: "VOCALLAB", copy: "Record & learn new acoustic covers, harmonies, vocal technique and musicality across contemporary styles.", image: "/images/crew/maddartistes-06.jpg" },
      { title: "WRITELAB", copy: "Release your original music with MADD Entertainment. Songwriting, storytelling, original music creation and opportunities to release music under the MADD Entertainment label.", image: "/images/studios/central-05.jpg" },
      { title: "TRENDS", copy: "Film the latest trends. Dance and vocal items, short-form performances, content creation and collaborative trends.", image: "/images/crew/dap-17.jpg" },
      { title: "PERFORMANCELAB", copy: "Dance training, stage presence, movement, performance technique and artistic expression.", image: "/images/crew/maddartistes-01.jpg" },
    ],
    note: "LAB sessions are scheduled seasonally and are not a guarantee of participation in every listed activity or music release.",
  },
  packages: {
    eyebrow: "CHOOSE YOUR 2027 PATHWAY",
    title: ["YOUR TALENT.", "YOUR WAY TO GROW."],
    sub: "Choose the development intensity that fits your goals. Both packages share the MADD Entertainment artiste environment, with different levels of coaching and LAB access.",
    items: [
      { tag: "Group artiste pathway", name: "ARTISTE", price: "S$468", per: "/ month", copy: "For performers growing through a structured group experience and selected creative LAB opportunities.", points: ["2-hour weekly DAP or MADDartistes group experience", "Selected seasonal LAB access", "Individual trainee portfolio development (Photo & Videoshoot)", "Semester evaluations", "Eligible creative, showcase and audition opportunities"], billed: "S$1,404 billed quarterly" },
      { tag: "Personalised artiste pathway", name: "ARTISTE+", price: "S$868", per: "/ month", copy: "For performers looking for more individual attention and expanded creative development.", points: ["Everything in ARTISTE", "24 private coaching sessions per year (6 per quarter)", "Expanded seasonal LAB access", "Individual coaching focus tailored to development goals", "Personalised support for performance and audition preparation"], billed: "S$2,604 billed quarterly" },
    ],
    note: "Programme placements, LAB schedules, specific sessions and external opportunities are subject to programme arrangements and availability.",
  },
  agencies: {
    eyebrow: "INDUSTRY AUDITION EXPOSURE",
    title: "FROM OUR STUDIO. TO NEW POSSIBILITIES.",
    sub: "Entertainment companies our students have had opportunities to audition for.",
    // logos: the same Wikimedia Commons files artistes.maddspace.com.sg uses, saved into the site
    logos: [
      { name: "THEBLACKLABEL", src: "/images/agencies/theblacklabel.svg", w: 622, h: 58 },
      { name: "PLEDIS ENTERTAINMENT", src: "/images/agencies/pledis.svg", w: 1327, h: 455 },
      { name: "WAKEONE", src: "/images/agencies/wakeone.png", w: 484, h: 280 },
      { name: "HYBE", src: "/images/agencies/hybe.svg", w: 1600, h: 400 },
      { name: "YG ENTERTAINMENT", src: "/images/agencies/yg.svg", w: 2477, h: 352 },
    ],
    note: "Previous audition exposure does not imply agency endorsement, partnership, selection or guaranteed future auditions.",
  },
  nextStage: {
    eyebrow: "THE MADD GROUP CREATIVE ECOSYSTEM",
    title: ["YOUR NEXT STAGE COULD BE", "ANYWHERE."],
    copy: "Every artiste develops differently. Whether your child loves collaborative singing, dreams of writing original music, or enjoys performing on stage, MADD Entertainment offers a space to discover and expand that potential.",
    cta: "Explore the 2027 intake",
    image: "/images/crew/dap-25.jpg",
  },
  faq: {
    eyebrow: "GOOD TO KNOW",
    title: ["FREQUENTLY ASKED", "QUESTIONS."],
    items: [
      { q: "What is the difference between ARTISTE and ARTISTE+?", a: "Both include the two-hour group experience, trainee development benefits and eligible projects. ARTISTE+ adds 24 private lessons per year and expanded seasonal LAB access." },
      { q: "Do students attend LABs during their regular two-hour group session?", a: "No. LABs run once a week at a separate timeslot depending on the season. Access is tiered by package, and schedules are communicated by the team." },
      { q: "Is an audition required?", a: "Placement into the appropriate performance group may require an audition or assessment so our team can understand the student's experience and development needs." },
      { q: "Are agency auditions or original releases guaranteed?", a: "No. Industry opportunities, original releases, projects and showcase participation depend on suitability, readiness, selection, project requirements and availability." },
      { q: "How are fees billed?", a: "ARTISTE is S$468 per month and ARTISTE+ is S$868 per month, billed quarterly at S$1,404 and S$2,604 respectively. The team will provide enrolment and payment instructions." },
    ],
  },
  cta: {
    eyebrow: "2027 ENROLMENT",
    title: ["YOUR ARTISTE JOURNEY", "STARTS HERE."],
    copy: "Interested in DAP or MADDartistes? Tell us about your child and our team will reach out with the next steps, suitable placement and available training times.",
    whatsapp: "WhatsApp our team",
  },
};
