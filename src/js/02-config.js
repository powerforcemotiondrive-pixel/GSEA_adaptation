    /**
     * GSEA Adaptation Course Configuration — 6 Areas of Study (No Modules, No Tracks)
     */
    const ADAPTATION_THEME = {
      primary: "#1e293b",
      primaryDark: "#0f172a",
      primaryDarker: "#090d16",
      accent: "#d97706",
      accentDark: "#b45309",
      accentDarker: "#92400e",
      highlight: "#fef3c7"
    };

    const STUDY_AREAS = [
      {
        id: 1,
        badge: "01",
        tag: "Area 01 • Course Welcome",
        title: "Introduction",
        imageUrl: "images/card_01_introduction.jpg",
        description: "Welcome to the GSEA Adaptation English Course at ENAC.<br><br><em>Focus:</em> Course orientation, diagnostic goals, and building daily confidence in English across six core areas.<br><br>Content space ready — course orientation slides and introductory materials will be added here.",
        hasSlides: false,
        statusLabel: "Blank Space Ready"
      },
      {
        id: 2,
        badge: "02",
        tag: "Area 02 • Presentation Deck (35 Slides)",
        title: "Vocabulary",
        imageUrl: "images/card_02_vocabulary.jpg",
        description: "MCTA Adaptation Course — Vocabulary Lecture &amp; Study Techniques (35-slide light-mode presentation).<br><br><em>Focus:</em> Techniques for acquiring vocabulary (related words, pronunciation &amp; IPA, collocations, grammar), visual organisation (word trees, word forks, airplane parts), memory tools, and study resources.<br><br>Open the interactive presentation directly inside the viewer or launch fullscreen for classroom projection.",
        hasSlides: true,
        slidesUrl: "vocabulary-slides.html",
        slidesTitle: "MCTA Adaptation Course — Vocabulary (35 Slides)",
        statusLabel: "35 Slides Live"
      },
      {
        id: 3,
        badge: "03",
        tag: "Area 03 • Spoken Flow",
        title: "Fluency",
        imageUrl: "images/card_03_fluency.jpg",
        description: "Developing smooth, natural spoken delivery and spontaneous communication in classroom and aviation discussions.<br><br><em>Focus:</em> Speaking tempo, turn-taking, conversation bridges, and reducing hesitation during pair and group tasks.<br><br>Content space ready — fluency activities and speaking prompts will be added here.",
        hasSlides: false,
        statusLabel: "Blank Space Ready"
      },
      {
        id: 4,
        badge: "04",
        tag: "Area 04 • Clarity & Rhythm",
        title: "Pronunciation",
        imageUrl: "images/card_04_pronunciation.jpg",
        description: "Building clear spoken intelligibility, accurate word stress, and reliable listening recognition for international environments.<br><br><em>Focus:</em> Problem vowel and consonant contrasts, syllable stress patterns, intonation, and radio-clear speech.<br><br>Content space ready — pronunciation drills and audio guides will be added here.",
        hasSlides: false,
        statusLabel: "Blank Space Ready"
      },
      {
        id: 5,
        badge: "05",
        tag: "Area 05 • Structure & Accuracy",
        title: "Grammar",
        imageUrl: "images/card_05_grammar.jpg",
        description: "Strengthening essential English sentence patterns for clear, accurate speaking and operational explanations.<br><br><em>Focus:</em> Verb tenses, countable vs. uncountable nouns, modal verbs, prepositions, and cause-and-effect clauses.<br><br>Content space ready — grammar clinics and practice tasks will be added here.",
        hasSlides: false,
        statusLabel: "Blank Space Ready"
      },
      {
        id: 6,
        badge: "06",
        tag: "Area 06 • Airfield & Flight Context",
        title: "Aviation",
        imageUrl: "images/card_06_aviation.jpg",
        description: "Connecting foundational English skills to real-world civil aviation, air traffic, and aerodrome operations at ENAC.<br><br><em>Focus:</em> Aircraft parts, airfield terminology, operational briefings, and practical civil aviation communication.<br><br>Content space ready — aviation scenarios and operational tasks will be added here.",
        hasSlides: false,
        statusLabel: "Blank Space Ready"
      }
    ];

    let currentIndex = 0;
