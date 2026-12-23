import { IMMOSHARE } from "./immoshare.ts";

const currentProjectNames = IMMOSHARE.projects.map((project) => project.name);

export type Language = "de" | "en";

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    siteVisits: string;
    akhBadge: string;
    caseStudies: string;
    process: string;
    blog: string;
    contact: string;
    bookConsultation: string;
    research: string;
    founder: string;
    aboutOffice: string;
    careers: string;
  };
  hero: {
    eyebrow: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    definitionLabel: string;
    definitionText: string;
    definitionFacts: Array<{
      label: string;
      value: string;
    }>;
    philosophyStatement: string;
    bookConsultation: string;
    viewProjects: string;
    founderName: string;
    founderTitle: string;
    founderRole: string;
    founderCompany: string;
    founderStoryCta: string;
    trustBadges?: Array<{
      label: string;
      detail: string;
    }>;
  };
  team: {
    badge: string;
    title: string;
    description: string;
    expertCountBadge: string;
    ctaButton: string;
  };
  metrics: {
    yearsExp: { value: string; label: string };
    completedProjects: { value: string; label: string };
    largestProject: { value: string; label: string };
    dinVob: { value: string; label: string };
  };
  akhRegistration: {
    badge: string;
    title: string;
    description: string;
    statutoryNotice: string;
  };
  clients: {
    badge: string;
    heading: string;
    subtitle: string;
    viewAll: string;
    backToHome: string;
    pageTag: string;
    visitWebsite: string;
    viewCaseStudy: string;
    ctaHeading: string;
    ctaSubtitle: string;
    ctaButton: string;
    networkBadge: string;
    networkTitle: string;
    networkCount: string;
    networkDesc: string;
    disciplines: {
      structural: string;
      mep: string;
      energy: string;
      fireSafety: string;
      tendering: string;
      landscape: string;
    };
    siteVisitsBadge: string;
    siteVisitsTitle: string;
    siteVisitsSubtitle: string;
    siteVisit1Title: string;
    siteVisit1Desc: string;
    siteVisit2Title: string;
    siteVisit2Desc: string;
    viewAllSiteVisits: string;
    pressBadge: string;
  };
  services: {
    badge: string;
    title: string;
    viewAll: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  process: {
    badge: string;
    titlePart1: string;
    titlePart2: string;
    subtitle: string;
    steps: Array<{
      num: string;
      name: string;
      desc: string;
      norm?: string;
    }>;
  };
  videoGuide: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    takeaways: string[];
    ctaConsultation: string;
    ctaChannel: string;
    privacyNote: string;
  };
  vob: {
    badge: string;
    title: string;
    subtitle: string;
    guaranteeBadge: string;
    pillars: Array<{
      part: string;
      title: string;
      desc: string;
    }>;
  };
  caseStudies: {
    badge: string;
    title: string;
    subtitle: string;
    googleRating: string;
    reviewsCount: string;
    allReviews: string;
    viewCaseStudy: string;
  };
  projects: {
    badge: string;
    viewAll: string;
    items: Array<{
      title: string;
      location: string;
      image: string;
    }>;
  };
  projectsPage: {
    backToHome: string;
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterUrban: string;
    filterResidential: string;
    filterCommercial: string;
    filterEducation: string;
    filterSustainability: string;
    viewDetails: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  projectDetail: {
    backToProjects: string;
    clientLabel: string;
    locationLabel: string;
    legalBasisLabel: string;
    yearLabel: string;
    scopeLabel: string;
    highlightsTitle: string;
    challengeTitle: string;
    objectiveTitle: string;
    conceptTitle: string;
    outcomeTitle: string;
    officialDocsTitle: string;
    bindingNotice: string;
    inquiryHeading: string;
    inquirySub: string;
    inquiryButton: string;
    allProjectsButton: string;
  };
  research: {
    badge: string;
    title: string;
    subtitle: string;
    academicRole: string;
    institution: string;
    viewTheses: string;
    backToHome: string;
    thesesTitle: string;
    thesesSubtitle: string;
    statTheses: string;
    statThesesLabel: string;
    statFields: string;
    statFieldsLabel: string;
    statPractice: string;
    statPracticeLabel: string;
    filterAll: string;
    filterPub: string;
    filterMaster: string;
    filterBachelor: string;
    topicsLabel: string;
    academicFocus: string;
    downloadPdf: string;
    previewCaption: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    openThesesBadge: string;
    openThesesTitle: string;
    openThesesSubtitle: string;
    openThesesParagraph2: string;
    openThesesApplyHint: string;
    viewDetails: string;
    downloadFlyerTitle: string;
    archiveBadge: string;
    archiveTitle: string;
    supervisionLabel: string;
    announcementBadge: string;
  };
  founder: {
    badge: string;
    name: string;
    roles: string;
    bio: string;
    button: string;
    stats: Array<{
      title: string;
      desc: string;
    }>;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    backToHome: string;
    profileBadge: string;
    profileTitle: string;
    profileText1: string;
    profileText2: string;
    qualificationsBadge: string;
    qualificationsTitle: string;
    akhRegistrationTitle: string;
    akhRegistrationDesc: string;
    qngTitle: string;
    qngDesc: string;
    academiaTitle: string;
    academiaDesc: string;
    teamBadge: string;
    teamTitle: string;
    teamSubtitle: string;
    siteVisitsCtaBadge: string;
    siteVisitsCtaTitle: string;
    siteVisitsCtaDesc: string;
    siteVisitsCtaButton: string;
    founderStoryBadge: string;
    founderStoryTitle: string;
    founderStoryDesc: string;
    founderStoryButton: string;
    viewResearchContributions: string;
  };
  siteVisitsPage: {
    backToHome: string;
    badge: string;
    title: string;
    subtitle: string;
    proofNotice: string;
    viewHighRes: string;
    viewAlbum: string;
    closeLightbox: string;
    photoRecordLabel: string;
    prev: string;
    next: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    items: Array<{
      id: string;
      image: string;
      tag: string;
      phase: string;
      title: string;
      desc: string;
    }>;
  };
  blog: {
    badge: string;
    title: string;
    subtitle: string;
    viewAll: string;
    readMore: string;
    allTopics: string;
    searchPlaceholder: string;
    noResults: string;
    resetFilters: string;
    backToHome: string;
    backToBlog: string;
    availableArticles: string;
    authorName: string;
    authorRole: string;
    moreArticles: string;
    relatedTopics: string;
    ctaHeading: string;
    ctaSubheading: string;
    ctaButton: string;
    prev: string;
    next: string;
    pauseScroll: string;
    startScroll: string;
  };
  contact: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    subtitle: string;
    calendarCardTitle: string;
    calendarCardHeading: string;
    calendarCardDesc: string;
    calendarCardButton: string;
    calendarCardBenefits: string[];
    emailCardTitle: string;
    emailCardDesc: string;
    emailCardButton: string;
    whatsappTitle: string;
    whatsappDesc: string;
    whatsappButton: string;
    whatsappMessage: string;
    phoneCardTitle: string;
    phoneCardDesc: string;
    liveCalendar: string;
    onlineStatus: string;
    getDirections: string;
    mapTabLabel: string;
    directPhone: string;
    officesTitle: string;
    officesSubtitle: string;
    insuranceReassurance: string;
  };
  mobileActionBar: {
    call: string;
    whatsapp: string;
    email: string;
    book: string;
  };
  legal: {
    backToHome: string;
    impressumTitle: string;
    datenschutzTitle: string;
    barrierefreiheitTitle: string;
    widerrufTitle: string;
    close: string;
    informationProvider: string;
    owner: string;
    contact: string;
    chamber: string;
    insurance: string;
    responsibleAuthority: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    followTitle: string;
    brandTagline: string;
    legalImpressum: string;
    legalDatenschutz: string;
    legalBarrierefreiheit: string;
    legalWiderruf: string;
    cookieSettings: string;
    developedBy: string;
    rights: string;
    vCardLink: string;
  };
  notFound: {
    badge: string;
    title: string;
    message: string;
    requestedPathLabel: string;
    backHome: string;
    exploreProjects: string;
    aboutUs: string;
    contactUs: string;
    needAssistance: string;
  };
  regionalLandingPage: {
    homeBreadcrumb: string;
    akhRegistrationBadge: string;
    experienceBadge: string;
    requestConsultation: string;
    callDirectly: string;
    regionalExpertiseBadge: string;
    realReferencesBadge: string;
    realizedProjectsHeading: string;
    realizedProjectsSubtitle: string;
    viewProjectDetails: string;
    structuredWorkflowBadge: string;
    hoaiPhasesHeading: string;
    hoaiPhasesSubtitle: string;
    deliverablesLabel: string;
    officeAvailableBadge: string;
    addressLabel: string;
    phoneLabel: string;
    scheduleOfficeAppointment: string;
    startProjectBadge: string;
    ctaSubtitle: string;
    districtsBadge: string;
    districtsHeading: string;
    districtsSubtitle: string;
    selectDistrictAria: string;
    coveredMicroLocationsLabel: string;
    inquireProjectButton: string;
    callOfficeButton: string;
    architecturalFocusHeading: string;
    zoningRequirementsHeading: string;
    districtActionPrompt: string;
    inquireDistrictAction: string;
    readyForProjectPrefix: string;
    faqBadge: string;
    faqHeading: string;
    faqSubtitle: string;
    faqActionPrompt: string;
    faqActionCta: string;
    serviceTriadBadge: string;
    serviceTriadHeading: string;
    serviceTriadSubtitlePrefix: string;
    serviceTriadSubtitleSuffix: string;
    pillar1Tag: string;
    pillar1Title: string;
    pillar1Subtitle: string;
    pillar1Desc: string;
    pillar1Bullets: string[];
    pillar2Tag: string;
    pillar2Title: string;
    pillar2Subtitle: string;
    pillar2Desc: string;
    pillar2Bullets: string[];
    pillar3Tag: string;
    pillar3Title: string;
    pillar3Subtitle: string;
    pillar3Desc: string;
    pillar3Bullets: string[];
    learnMore: string;
    referencesBadge: string;
    referencesHeading: string;
    referencesSubtitlePrefix: string;
    referencesSubtitleSuffix: string;
  };
  faqSection: {
    badge: string;
    heading: string;
    subtitle: string;
    actionPrompt: string;
    actionNote: string;
    actionCta: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  vCard: {
    backToHome: string;
    showQrCode: string;
    pageSubtitle: string;
    verified: string;
    roleSubtitle: string;
    subTitleDetail: string;
    chamberTitle: string;
    saveButtonText: string;
    saveButtonSubtext: string;
    downloadSuccessNotice: string;
    quickActionsHeading: string;
    frankfurtOffice: string;
    roedermarkOffice: string;
    whatsappTitle: string;
    whatsappSubtitle: string;
    emailTitle: string;
    bookConsultationTitle: string;
    bookConsultationSubtitle: string;
    locationsHeading: string;
    hqTitle: string;
    branchTitle: string;
    routeButton: string;
    websiteText: string;
    conferenceModalTag: string;
    conferenceModalSubtitle: string;
    directDownloadButton: string;
    closeModal: string;
    stickySaveText: string;
    callButton: string;
    qrSectionTitle: string;
    qrSectionSubtitle: string;
  };
  founderPage: {
    backToHome: string;
    founderPortal: string;
    portalTooltip: string;
    pageSubtitle: string;
    storyBadge: string;
    storyTitle: string;
    storySubtitle: string;
    founderRole: string;
    academicCredentials: string;
    degree1: string;
    degree2: string;
    chamberMembership: string;
    lecturerRole: string;
    gratitudeBadge: string;
    gratitudeTitle: string;
    gratitudeQuote: string;
    lecturerTag: string;
    pressBadge: string;
    pressTitle: string;
    pressCaptionPrefix: string;
    pressCaption: string;
    consultationHeading: string;
    consultationDesc: string;
    consultationCta: string;
  };
  researchTopicPage: {
    backToHub: string;
    departmentLabel: string;
    overviewLabel: string;
    caseStudyBadge: string;
    factsHeading: string;
    problemHeading: string;
    objectivesHeading: string;
    researchQuestionsHeading: string;
    frameworkBadge: string;
    frameworkHeading: string;
    sourcesHeading: string;
    faqBadge: string;
    faqHeading: string;
    faqSubtitle: string;
    ctaBadge: string;
    ctaTitle: string;
    ctaDescription: string;
    trustMentor: string;
    trustData: string;
    trustCredit: string;
    pdfFlyerButton: string;
    applyEmailButton: string;
    otherTopicsHeading: string;
    mobileApplyButton: string;
    emailGreeting: string;
    emailBodyInterest: string;
    emailBodyAttachment: string;
    emailBodyMeeting: string;
    emailClosing: string;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
  };
  cookieBanner: {
    ariaLabel: string;
    badge: string;
    title: string;
    closeModal: string;
    description: string;
    essentialTitle: string;
    alwaysActive: string;
    essentialAria: string;
    essentialDesc: string;
    analyticsTitle: string;
    analyticsDesc: string;
    lessDetails: string;
    customizeSettings: string;
    privacy: string;
    imprint: string;
    saveSelection: string;
    acceptAll: string;
    acceptEssential: string;
  };
  blogExtras: {
    planningPartnership: string;
    quickAnswerAria: string;
    quickAnswerHeading: string;
    faqEyebrow: string;
    faqHeading: string;
  };
  comparisonPage: {
    breadcrumbHome: string;
    breadcrumbCategory: string;
    quickAnswerAria: string;
    quickAnswerHeading: string;
    scheduleConsultation: string;
    backToHome: string;
    topicsLabel: string;
    keyTakeawayHeading: string;
    comparisonHeading: string;
    comparisonSubtitle: string;
    criterionHeader: string;
    coreTakeawaysBadge: string;
    advantagesHeading: string;
    faqEyebrow: string;
    faqHeading: string;
    personalConsultationBadge: string;
    ctaHeading: string;
    ctaDescription: string;
  };
  aboutPageExtra: {
    teamRoles: {
      principal: string;
      architect: string;
      siteSupervision: string;
      conceptualDesign: string;
      visualization: string;
      projectArchitect: string;
      itSystems: string;
    };
    teamCredentials: {
      majeed: string;
      hatice: string;
      samuel: string;
      ronak: string;
      farhad: string;
      dewi: string;
      kabeer: string;
    };
    statYearsExperience: string;
    statBuiltProjects: string;
    statLargestProject: string;
    statMemberNumber: string;
    ctaHeading: string;
    ctaDesc: string;
    ctaButton: string;
  };
  b2bPartnersPage: {
    backToHome: string;
    brandTag: string;
    heroEyebrow: string;
    heroTitleBefore: string;
    heroTitleHighlight: string;
    heroTitleAfter: string;
    heroSubtitle: string;
    badgeAkh: string;
    badgeDegrees: string;
    badgeHoai: string;
    metrics: Array<{ value: string; label: string; sub: string }>;
    lifecycleSteps: Array<{ step: string; name: string; lp: string; desc: string }>;
    flyers: Array<{ id: string; title: string; subtitle: string; format: string; downloadUrl: string; accent: string }>;
    gallery: Array<{ src: string; title: string; desc: string }>;
    advantageBadge: string;
    advantageHeading: string;
    advantages: Array<{ title: string; desc: string }>;
    flagshipBadge: string;
    flagshipTitle: string;
    flagshipDesc: string;
    projectPartnerLabel: string;
    aerialAlt: string;
    siteBadge: string;
    specs: Array<{ label: string; value: string; sub: string }>;
    viewDossier: string;
    visitPartner: string;
    beforeAfterBadge: string;
    beforeAfterHeading: string;
    beforeAfterDesc: string;
    lifecycleBadge: string;
    lifecycleHeading: string;
    lifecycleDesc: string;
    siteVisitsBadge: string;
    siteVisitsHeading: string;
    siteVisitsDesc: string;
    downloadBadge: string;
    downloadHeading: string;
    downloadDesc: string;
    generatePdf: string;
    ctaBadge: string;
    ctaHeading: string;
    ctaDesc: string;
    ctaButton: string;
    mobileCall: string;
    mobileConsult: string;
  };
  beforeAfter: {
    sliderAriaPrefix: string;
    swipeHint: string;
    beforeLabel: string;
    afterLabel: string;
    systemComponentLabel: string;
    projectCounterUnit: string;
    prevTitle: string;
    pauseTitle: string;
    playTitle: string;
    nextTitle: string;
  };
  caseStudiesSection: {
    verifiedBadge: string;
    ratingLabel: string;
    statement: string;
    verifyOnGoogle: string;
    gbpSubtext: string;
    reviewsEyebrow: string;
    reviewsHeading: string;
    reviewsHint: string;
    verifiedReviewFallback: string;
    defaultLocation: string;
    readCaseStudy: string;
    prevTitle: string;
    pauseTitle: string;
    playTitle: string;
    nextTitle: string;
  };
  caseStudyDetail: {
    backToOverview: string;
    viewOriginalGoogle: string;
    trustBadge: string;
    referralQuote: string;
    founderTitle: string;
    reviewerLabel: string;
    serviceAreaLabel: string;
    legalBasisLabel: string;
    founderResponseLabel: string;
    challengeLabel: string;
    problemTitle: string;
    solutionLabel: string;
    approachTitle: string;
    outcomeLabel: string;
    approvedTitle: string;
    ctaHeading: string;
    ctaDesc: string;
    ctaBook: string;
    backToOverviewBtn: string;
  };
  featuredProjectsSection: {
    heading: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    viewProject: string;
    prevTitle: string;
    pauseTitle: string;
    playTitle: string;
    nextTitle: string;
    interactiveBadge: string;
    beforeAfterHeading: string;
    beforeAfterDesc: string;
  };
  founderNarrative: {
    h2Start: string;
    p1Before: string;
    p1Strong: string;
    p1After: string;
    p2Before: string;
    p2Em: string;
    h3Study: string;
    p3: string;
    p4: string;
    h3Trust: string;
    p5: string;
    p6: string;
  };
  founderPortal: {
    invalidPassword: string;
    backToMain: string;
    vaultUnlocked: string;
    restrictedVault: string;
    lockVault: string;
    authBadge: string;
    authTitle: string;
    authDesc: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    unlockButton: string;
    configLabel: string;
    repoBadge: string;
    welcomeHeading: string;
    welcomeDesc: string;
    confidentialBadge: string;
    clientsUnit: string;
    filesUnit: string;
    searchPlaceholder: string;
    step1SelectClient: string;
    step2FilesPdf: string;
    clientDirectory: string;
    entrySingular: string;
    entryPlural: string;
    noMatch: string;
    resetSearch: string;
    activeClientBadge: string;
    filesCountUnit: string;
    availableDocs: string;
    pdfTitle: string;
    pdfBtn: string;
    previewTitle: string;
    previewBtn: string;
    copyTitle: string;
    copiedText: string;
    selectPrompt: string;
  };
  leadMagnetModal: {
    invalidEmail: string;
    invalidPhone: string;
    fullNameValue: string;
    projectTypeValue: string;
    closeAria: string;
    editionBadge: string;
    title: string;
    description: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phoneOptional: string;
    phonePlaceholder: string;
    preparing: string;
    submitButton: string;
    gdprNote: string;
    successTitle: string;
    successDesc: string;
    fallbackLink: string;
  };
  projectInquiry: {
    section: { eyebrow: string; heading: string; text: string; button: string; note: string };
    bar: { ariaLabel: string; question: string; button: string; closeAria: string };
    modal: {
      closeAria: string;
      title: string;
      requiredNote: string;
      intentLabel: string;
      intentOptions: { neubau: string; umbau: string; offen: string };
      supportLabel: string;
      supportHint: string;
      supportOptions: { idee: string; recht: string; planung: string; expose: string; alles: string };
      optional: string;
      nameLabel: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messageCounter: string;
      phoneRequired: string;
      emailRequired: string;
      privacyBefore: string;
      privacyLink: string;
      privacyAfter: string;
      newTab: string;
      submit: string;
      sending: string;
      success: string;
      closeButton: string;
      errorBefore: string;
      errorAfter: string;
    };
  };
  legalShared: {
    modalBadge: string;
    closeAria: string;
    closeBtn: string;
    breadcrumbHome: string;
    pageSubtitle: string;
    titles: {
      impressum: string;
      datenschutz: string;
      barrierefreiheit: string;
      widerruf: string;
    };
    modalTitles: {
      impressum: string;
      datenschutz: string;
      barrierefreiheit: string;
      widerruf: string;
    };
    ddgHeading: string;
    ownerLabel: string;
    ownerRole: string;
    countryLabel: string;
    branchOfficeLabel: string;
    contactHeading: string;
    phoneFrankfurtLabel: string;
    phoneRoedermarkLabel: string;
    chamberHeading: string;
    profTitleLabel: string;
    profTitleValue: string;
    profTitleAwarded: string;
    competentChamberLabel: string;
    competentChamberPageLabel: string;
    akhMemberPrefix: string;
    regulationsHeading: string;
    regulationsIntroModal: string;
    regulationsIntroPage: string;
    regulationsInspect: string;
    insuranceHeading: string;
    insuranceText: string;
    privacy1Heading: string;
    privacy1Text: string;
    privacy2Heading: string;
    privacy3Heading: string;
    privacy3Text: string;
    privacy3InquiryText: string;
    privacy4Heading: string;
    privacy4Text: string;
    privacy5Heading: string;
    privacy5TextModal: string;
    privacy5TextPage: string;
    adjustCookiesBtn: string;
    privacy6Heading: string;
    privacy6P1: string;
    privacy6P2: string;
    privacy6P3: string;
    privacyEmbedHeading: string;
    privacyEmbedText: string;
    privacy7Heading: string;
    privacy7Text: string;
    accessibilityHeading: string;
    accessibilityP1: string;
    accessibilityP2: string;
    withdrawalHeading: string;
    withdrawalP1: string;
    withdrawalP2Prefix: string;
    withdrawalP2Middle: string;
    withdrawalP2Suffix: string;
  };
  mobileBarExtra: {
    pathPrefix: string;
    residential: string;
    commercial: string;
    partners: string;
  };
  projectDetailExtra: {
    partnershipLabel: string;
    constructionBadge: string;
    constructionHeading: string;
    pressBadge: string;
    readArticle: string;
    pressArticle: string;
    fallbackRefTitle: string;
    fallbackRefDesc: string;
  };
  headerExtra: {
    selectProfileLabel: string;
    residential: string;
    commercial: string;
    partners: string;
    languageLabel: string;
  };
  footerExtra: {
    b2bLink: string;
    comparisonsLink: string;
    researchLink: string;
    founderPortalLink: string;
    brochurePdf: string;
  };
  researchExtra: {
    authorLabel: string;
    graduateLabel: string;
  };
  sectionAnchor: {
    copyLabel: string;
    copiedLabel: string;
  };
  siteVisitsMoving: {
    cards: Array<{ tag: string; title: string; desc: string; cta: string }>;
  };
  careers: {
    backToHome: string;
    badge: string;
    title: string;
    intro: string;
    jobsHeading: string;
    locationLabel: string;
    viewJobButton: string;
    germanOnlyNote: string;
    applyText: string;
  };
  routes: {
    homeBreadcrumb: string;
    homeTitle: string;
    homeDesc: string;
    projects: { title: string; desc: string; breadcrumb: string };
    blog: { title: string; desc: string; breadcrumb: string };
    about: { title: string; desc: string; breadcrumb: string };
    careers: { title: string; desc: string; breadcrumb: string };
    founderPortal: { title: string; desc: string; breadcrumb: string };
    founder: { title: string; desc: string; breadcrumb: string };
    card: { title: string; desc: string; breadcrumb: string };
    b2b: { title: string; desc: string; breadcrumb: string };
    research: { title: string; desc: string; breadcrumb: string };
    clients: { title: string; desc: string; breadcrumb: string };
    siteVisits: { title: string; desc: string; breadcrumb: string };
    impressum: { title: string; desc: string; breadcrumb: string };
    datenschutz: { title: string; desc: string; breadcrumb: string };
    widerruf: { title: string; desc: string; breadcrumb: string };
    barrierefreiheit: { title: string; desc: string; breadcrumb: string };
    notFound: { title: string; desc: string };
  };
  seoMeta: {
    referenceLabel: string;
    locationLabel: string;
    journalLabel: string;
    authorJobTitle: string;
    caseStudyPrefix: string;
    ratingSuffix: string;
    comparisonsHubTitle: string;
    comparisonsHubDesc: string;
    comparisonsBreadcrumb: string;
    researchTopicTitleSuffix: string;
  };
}

export const content: Record<Language, Translations> = {
  de: {
    nav: {
      home: "Start",
      about: "Über uns",
      services: "Leistungen",
      projects: "Projekte",
      siteVisits: "Praxis-Einblicke",
      akhBadge: "AKH Hessen #21886 · Frankfurt UAS",
      caseStudies: "Kundenstimmen",
      process: "Prozess",
      blog: "Magazin",
      contact: "Kontakt",
      bookConsultation: "Erstgespräch anfragen",
      research: "Forschung & Lehre",
      founder: "Gründer",
      aboutOffice: "Über das Büro",
      careers: "Karriere",
    },
    hero: {
      eyebrow: "Architektur · Stadtplanung · Projektentwicklung",
      titlePart1: "Die Beziehungen, die wir aufbauen, sind genauso wichtig",
      titleHighlight: "wie die Gebäude, die wir entwerfen.",
      subtitle:
        "Für öffentliche Auftraggeber, Investoren & private Bauherren im Rhein-Main-Gebiet.",
      definitionLabel: "Kurzprofil · AKH Hessen Nr. 21886",
      definitionText:
        "Staatlich eingetragenes Architekturbüro in Frankfurt & Rödermark — HOAI 1–9, Bauantrag (HBO), DIN 276 Kostenkontrolle & QNG.",
      definitionFacts: [
        { label: "Kammer", value: "AKH #21886" },
        { label: "Leistung", value: "HOAI 1–9" },
        { label: "Förderung", value: "QNG & KfW 297/298" },
        { label: "Region", value: "Frankfurt & Rhein-Main" },
      ],
      philosophyStatement:
        "Die Beziehungen, die wir aufbauen, sind genauso wichtig wie die Gebäude, die wir entwerfen.",
      bookConsultation: "Erstgespräch anfragen",
      viewProjects: "Projekte ansehen",
      founderName: "Dipl.-Ing. Majeed Shams",
      founderTitle: "Architekt · Stadtplaner",
      founderRole: "Dozent · Gründer",
      founderCompany: "Shams Consult",
      founderStoryCta: "Persönliche Geschichte & Werdegang lesen →",
      trustBadges: [
        { label: "AKH Hessen", detail: "Eingetragener Architekt & Stadtplaner" },
        { label: "HOAI 1–9 & VOB", detail: "Amtliche Honorar- & Vergabeordnung" },
        { label: "DIN 276 Kostenkontrolle", detail: "Garantierte Kostensicherheit" },
        { label: "Frankfurt UAS", detail: "Dozent & Bauforschung" },
      ],
    },
    team: {
      badge: "UNSER EXPERTENTEAM",
      title: "Team aus 16 Architekten & Fachplanern",
      description:
        "Planungs- & Baumanagement-Team unter Leitung von Dipl.-Ing. Majeed Shams.",
      expertCountBadge: "+12",
      ctaButton: "Team kennenlernen",
    },
    metrics: {
      yearsExp: { value: "17+", label: "Jahre Erfahrung" },
      completedProjects: { value: "100+", label: "Realisierte Projekte" },
      largestProject: { value: "€13,5 Mio.", label: "Größtes Projektvolumen" },
      dinVob: { value: "100% DIN & VOB", label: "Deutsche Planungs- & Qualitätsstandards" },
    },
    akhRegistration: {
      badge: "AKH HESSEN · KDÖR",
      title: "Eingetragener Architekt & Stadtplaner (AKH Hessen · KdöR)",
      description:
        "Uneingeschränkte Bauvorlageberechtigung bundesweit · Gesetzlich berufshaftpflichtversichert (§ 16 HASG).",
      statutoryNotice: "Eingetragenes Mitglied der Architekten- und Stadtplanerkammer Hessen (AKH Nr. 21886).",
    },
    clients: {
      badge: "Ausgewählte Kunden & Partner",
      heading: "Vertrauen aus Wirtschaft, Kommunen & Wissenschaft.",
      subtitle:
        "Institutionelle Auftraggeber, Projektentwickler und Kommunen im gemeinsamen Projekteinsatz.",
      viewAll: "Alle Kunden ansehen",
      backToHome: "Zurück zur Startseite",
      pageTag: "Kunden & Partner",
      visitWebsite: "Offizielle Website besuchen",
      viewCaseStudy: "Projektdetails ansehen",
      ctaHeading: "Planen Sie ein gemeinsames Projekt?",
      ctaSubtitle: "Lassen Sie uns unverbindlich über Ihr Bauvorhaben, Machbarkeiten und Planungsrecht sprechen.",
      ctaButton: "Termin vereinbaren →",
      networkBadge: "16+ EXPERTEN IM FESTEN PLANERVERBUND",
      networkTitle: "Kernteam & erweitertes interdisziplinäres Ingenieurnetzwerk",
      networkCount: "16+ Fachkräfte gesamt",
      networkDesc:
        "Unser 6-köpfiges Leitungs- und Planungsteam wird bei komplexen Bauvorhaben durch 10+ fest assoziierte Statiker, TGA-Fachplaner, Energieberater und Bauphysiker nahtlos verstärkt. So garantieren wir maximale Fachkompetenz und termintreue Abwicklung für Projekte jeder Größenordnung (bis 13,5 Mio. €).",
      disciplines: {
        structural: "Tragwerksplanung & Statik",
        mep: "TGA & Gebäudetechnik",
        energy: "Energieeffizienz & QNG/LCA",
        fireSafety: "Brandschutz & Bauphysik",
        tendering: "VOB-Massenermittlung & Ausschreibung",
        landscape: "Freianlagen & Landschaftsplanung",
      },
      siteVisitsBadge: "VOR-ORT-PRÄSENZ & PARTNERSCHAFT",
      siteVisitsTitle: "Persönliche Bauherrenberatung & Bestandsaufnahmen vor Ort",
      siteVisitsSubtitle:
        "Persönliche Vor-Ort-Beratung und millimetergenaue Bestandsaufnahme durch Dipl.-Ing. Majeed Shams.",
      siteVisit1Title: "Persönliche Beratung & Vertrauensaufbau",
      siteVisit1Desc:
        "Direkter Dialog auf Augenhöhe: Verständnis für individuelle Bauwünsche, Kostenrahmen und baurechtliche Spielräume.",
      siteVisit2Title: "Präzises Bauaufmaß & Technische Vermessung",
      siteVisit2Desc:
        "Exakte digitale und manuelle Erfassung der Bausubstanz als rechtssichere Planungsgrundlage für HOAI Phasen 1–4.",
      viewAllSiteVisits: "Vollständige Vor-Ort-Fotodokumentation & Baustelleneinblicke ansehen",
      pressBadge: "Pressebericht",
    },
    services: {
      badge: "Unsere Leistungen",
      title: "Architektur, Stadtplanung & Projektentwicklung",
      viewAll: "Alle Leistungen ansehen",
      items: [
        {
          title: "Architektur & Hochbau",
          desc: "Funktionale, ästhetische und nachhaltige Gebäudeplanung über alle Leistungsphasen.",
        },
        {
          title: "Stadt- & Bauleitplanung",
          desc: "Rechtssichere Bebauungspläne und städtebauliche Konzepte, in denen Zukunft wächst.",
        },
        {
          title: "Projektentwicklung",
          desc: "Minimierung von Investitionsrisiken durch strategische Baurechts- und Kostensteuerung.",
        },
        {
          title: "Baurecht & Nutzungsänderung",
          desc: "Rechtssichere Bauanträge, Nutzungsänderungen und Due Diligence nach HBO.",
        },
      ],
    },
    process: {
      badge: "HOAI-Leistungsphasen 1–9",
      titlePart1: "Strukturierte Planung nach",
      titlePart2: "HOAI-Leistungsphasen.",
      subtitle: "Vom ersten Konzept bis zur schlüsselfertigen Übergabe nach amtlicher HOAI.",
      steps: [
        { num: "01", name: "Grundlagenermittlung", desc: "Bedarfsanalyse, Standortprüfung & HOAI-Zieldefinition", norm: "HOAI § 34" },
        { num: "02", name: "Vorplanung", desc: "Erste Entwurfsskizzen, Machbarkeit & Kostenschätzung (DIN 276)", norm: "DIN 276" },
        { num: "03", name: "Entwurfsplanung", desc: "Durchgearbeitetes architektonisches Gesamtkonzept & Kostenberechnung", norm: "DIN 276" },
        { num: "04", name: "Genehmigungsplanung", desc: "Rechtssicherer Bauantrag nach HBO/LBO & direkte Behördenabstimmung", norm: "HBO / LBO" },
        { num: "05", name: "Ausführungsplanung", desc: "Detaillierte Werkpläne 1:50 bis 1:1 & Statik-/TGA-Koordination", norm: "DIN / VDI" },
        { num: "06", name: "Vorbereitung der Vergabe", desc: "VOB-konforme Massenermittlung & rechtssichere Leistungsverzeichnisse", norm: "VOB/A" },
        { num: "07", name: "Mitwirkung bei der Vergabe", desc: "Neutrale Angebotsprüfung, Preisspiegel & Vergabeverhandlungen", norm: "VOB" },
        { num: "08", name: "Objektüberwachung", desc: "Qualifizierte Bauleitung vor Ort, Qualitätskontrolle & Terminüberwachung", norm: "LBO / VOB/B" },
        { num: "09", name: "Objektbetreuung", desc: "Förmliche Bauabnahme, Mängelbeseitigung & Gewährleistungsdokumentation", norm: "BGB / VOB" },
      ],
    },
    videoGuide: {
      badge: "Video-Leitfaden · Baurecht & Genehmigung",
      title: "Ist Ihr Bauvorhaben überhaupt genehmigungsfähig?",
      subtitle: "Praxiswissen direkt vom Architekten & Stadtplaner",
      description: "Wie Sie vor Grundstückskauf oder Bauantrag baurechtliche Risiken nach § 34 BauGB oder Bebauungsplan frühzeitig klären.",
      takeaways: [
        "Baurechtliche Vorprüfung (§ 34 BauGB / Bebauungsplan)",
        "Vorbescheid & Risikominimierung vor dem Grundstückskauf",
        "Schneller zum genehmigten Bauantrag ohne Behördenstau",
      ],
      ctaConsultation: "Erstgespräch vereinbaren",
      ctaChannel: "YouTube-Kanal besuchen",
      privacyNote: "Datenschutz-Hinweis: Video wird im erweiterten Datenschutzmodus (youtube-nocookie.com) geladen.",
    },
    vob: {
      badge: "DE Norm",
      title: "VOB-Konformität",
      subtitle: "Vergabe- & Bauvertragsordnung",
      guaranteeBadge: "100% Rechtssicher & Mängelfrei",
      pillars: [
        {
          part: "VOB/A",
          title: "Ausschreibung & Vergabe",
          desc: "Transparente Preisvergleiche ohne verdeckte Kosten",
        },
        {
          part: "VOB/B",
          title: "Vertragsrecht & Fristen",
          desc: "Rechtssichere Bauverträge und verbindliche Termintreue",
        },
        {
          part: "VOB/C",
          title: "Technische Baunormen",
          desc: "Strikte DIN-Konformität und aktive Mängelprävention",
        },
      ],
    },
    caseStudies: {
      badge: "GOOGLE-BEWERTUNGEN IM DETAIL",
      title: "5.0 Sterne Google-Bewertungen",
      subtitle: "Echte Erfahrungsberichte von Bauherren & die Geschichten hinter den Bewertungen.",
      googleRating: "5.0",
      reviewsCount: "100% Empfehlungsrate",
      allReviews: "Alle Rezensionen ansehen",
      viewCaseStudy: "Erfahrungsbericht lesen",
    },
    projects: {
      badge: "Ausgewählte Projekte",
      viewAll: "Alle Projekte ansehen",
      items: [
        {
          title: "Büro- & Gewerbekomplex",
          location: "Frankfurt am Main, Deutschland",
          image: "/images/architektenleistung-leistungsphasen-1-9-hoai-.jpg",
        },
        {
          title: "Wohnbebauung & Mehrfamilienhaus",
          location: "Wiesbaden, Deutschland",
          image: "/images/dreist-ckiges-mehrfamilienhaus-mit-gro-en-fenstern-a8b20c.png",
        },
        {
          title: "Bildungs- & Forschungscampus",
          location: "Darmstadt, Deutschland",
          image: "/images/architektenleistung-leistungsphasen-1-8-hoai-.jpg",
        },
      ],
    },
    projectsPage: {
      backToHome: "Zurück zur Startseite",
      badge: "PROJEKTÜBERSICHT",
      title: "Ausgewählte Architektur- & Stadtplanungsprojekte.",
      subtitle: "Von städtebaulichen Bebauungsplänen über großvolumige Mischnutzungen bis zu prämierten Wohn- und Gewerbebauten.",
      filterAll: "Alle Projekte",
      filterUrban: "Stadt- & Bauleitplanung",
      filterResidential: "Wohnungsbau",
      filterCommercial: "Gewerbebau & Mischnutzung",
      filterEducation: "Bildungsbau",
      filterSustainability: "Nachhaltigkeit & QNG",
      viewDetails: "Projektdetails ansehen",
      ctaTitle: "Haben Sie ein Bauvorhaben in Planung?",
      ctaSubtitle: "Sichern Sie sich fundierte baurechtliche Klarheit und planungssichere HOAI-Begleitung für Ihr Vorhaben.",
      ctaButton: "Erstgespräch vereinbaren →",
    },
    projectDetail: {
      backToProjects: "Zurück zur Projektübersicht",
      clientLabel: "Auftraggeber & Partner",
      locationLabel: "Standort",
      legalBasisLabel: "Rechtsgrundlage / Verfahren",
      yearLabel: "Jahr / Status",
      scopeLabel: "Planungsleistung",
      highlightsTitle: "PROJEKT-HIGHLIGHTS",
      challengeTitle: "1. Ausgangslage & städtebauliche Herausforderung",
      objectiveTitle: "2. Zielsetzung & Planungsrechtliche Einordnung",
      conceptTitle: "3. Städtebauliches & Architektonisches Konzept",
      outcomeTitle: "4. Ergebnis & Mehrwert für Bauherr und Kommune",
      officialDocsTitle: "AMTLICHE PLANUNGSUNTERLAGEN",
      bindingNotice: "Rechtskräftige Satzungen und amtliche Begründungen gemäß BauGB/LBO.",
      inquiryHeading: "Planen Sie ein ähnliches Vorhaben?",
      inquirySub: "Lassen Sie uns baurechtliche Möglichkeiten und städtebauliche Potenziale Ihres Grundstücks fundiert prüfen.",
      inquiryButton: "Projekt-Erstberatung vereinbaren →",
      allProjectsButton: "Alle Projekte anzeigen",
    },
    research: {
      badge: "WISSENSCHAFT & FORSCHUNG",
      title: "Forschung, Lehre & Wissenschaft",
      subtitle: "Lehrauftrag an der Frankfurt University of Applied Sciences (Fachbereich 1).",
      academicRole: "Dozent & Wissenschaftlicher Betreuer",
      institution: "Frankfurt University of Applied Sciences",
      viewTheses: "Forschungsarbeiten & Abschlussarbeiten einsehen →",
      backToHome: "Zurück zur Startseite",
      thesesTitle: "Wissenschaftliche Arbeiten & Fachpublikationen",
      thesesSubtitle: "Praxisorientierte Spitzenforschung und Betreuung von Master- und Bachelorabschlussarbeiten an der Frankfurt University of Applied Sciences.",
      statTheses: "7+",
      statThesesLabel: "Publikationen & Thesen",
      statFields: "5+",
      statFieldsLabel: "Forschungsbereiche",
      statPractice: "100%",
      statPracticeLabel: "Praxistransfer",
      filterAll: "Alle Arbeiten",
      filterPub: "Fachpublikationen",
      filterMaster: "Masterarbeiten",
      filterBachelor: "Bachelorarbeiten",
      topicsLabel: "Themen:",
      academicFocus: "Akademischer Schwerpunkt:",
      downloadPdf: "PDF ansehen / herunterladen",
      previewCaption: "Deckblatt, Kurzfassung & Inhaltsverzeichnis (PDF)",
      ctaTitle: "Interesse an einer wissenschaftlichen Kooperation?",
      ctaSubtitle: "Wir vergeben praxisnahe Forschungsthemen und begleiten anspruchsvolle Abschlussarbeiten in Kooperation mit der Frankfurt UAS.",
      ctaButton: "Kontakt für Forschungskooperationen →",
      openThesesBadge: "AKTUELLE AUSSCHREIBUNGEN (ABSCHLUSSARBEITEN)",
      openThesesTitle: "Praxis trifft Wissenschaft: Jetzt Abschlussarbeit schreiben",
      openThesesSubtitle: "Shams Consult arbeitet seit Jahren mit Hochschulen zusammen und betreut Bachelor- und Masterarbeiten als Zweitbetreuer. Mit unseren aktuellen Forschungsthemen möchten wir Fragen aus der täglichen Planungspraxis wissenschaftlich vertiefen – Fragen, die für Gesellschaft, Architektur und Bauwesen heute besonders relevant sind: der Umgang mit Regenwasser in der klimaangepassten Stadt, das Bauen im Kreislauf und die Schaffung von bezahlbarem Wohnraum.",
      openThesesParagraph2: "Studierende bearbeiten ihre Abschlussarbeit an realen Projekten unseres Büros, erhalten Einblick in Planung, Genehmigung und Ausführung und werden fachlich von uns begleitet. Die Erstbetreuung übernimmt die jeweilige Hochschule. So entsteht eine Win-win-Situation: Die Studierenden sammeln praxisnahe Erfahrung in einem gefragten Berufsfeld, und das gewonnene Grundlagenwissen fließt zurück in die Praxis – und über veröffentlichte Ergebnisse auch an die Allgemeinheit.",
      openThesesApplyHint: "Bewerbung: Senden Sie ein kurzes Anschreiben, Ihren Lebenslauf und einen aktuellen Notenspiegel per E-Mail an office@shams-consult.de (Betreff: z. B. „Abschlussarbeit Thema 01 – Schwammstadt“).",
      viewDetails: "Details ansehen",
      downloadFlyerTitle: "PDF Flyer herunterladen",
      archiveBadge: "Abgeschlossene Arbeiten & Referenzen",
      archiveTitle: "Wissenschaftliches Archiv & Fachpublikationen",
      supervisionLabel: "Akademische Betreuung:",
      announcementBadge: "3 Offene Abschlussarbeiten (Ausschreibungen)",
    },
    founder: {
      badge: "Büroinhaber",
      name: "Dipl.-Ing. (FH) Majeed Shams M.Eng.",
      roles: "Architekt · Stadtplaner · Dozent Frankfurt UAS",
      bio: "Mit über 17 Jahren Erfahrung in Planung und behördlicher Bauamtsprüfung begleitet Majeed Shams private Bauherren, Bauträger und Kommunen bei der rechtssicheren und termintreuen Umsetzung anspruchsvoller Bauvorhaben.",
      button: "Mehr über den Gründer erfahren",
      stats: [
        { title: "17+ Jahre", desc: "Praxiserfahrung" },
        { title: "100+ Projekte", desc: "Erfolgreich realisiert" },
        { title: "Forschung & Lehre", desc: "Frankfurt UAS Dozent" },
        { title: "Kommunal & Privat", desc: "Behördlicher Experte" },
      ],
    },
    about: {
      badge: "BÜROPROFIL & UNTERNEHMENSWERTE",
      title: "Architektur, Städtebau & Baumanagement aus Leidenschaft.",
      subtitle: "Wir schaffen nachhaltige Lebensräume und planungssichere Baurechte mit technischer Präzision und Verlässlichkeit.",
      backToHome: "Zurück zur Startseite",
      profileBadge: "ÜBER DAS BÜRO",
      profileTitle: "Ganzheitliche Planungs- und Baukompetenz seit über 17 Jahren",
      profileText1: "Das Architekturbüro Shams Consult steht für integrale Architektur, vorausschauende Stadtplanung und qualitätsgesicherte Bauausführung. Seit über 17 Jahren realisieren wir anspruchsvolle Vorhaben von modernen Wohnbauten über innerstädtische Nahversorgungszentren bis hin zu komplexen kommunalen Bebauungsplänen.",
      profileText2: "Unser Ansatz verbindet fundiertes baurechtliches Wissen mit moderner Entwurfsästhetik und strikter Kostenkontrolle nach DIN 276. Als eingetragenes Büro in der Architekten- und Stadtplanerkammer Hessen (AKH) bieten wir volle Bauvorlageberechtigung in allen 16 Bundesländern.",
      qualificationsBadge: "QUALIFIKATIONEN & BEHÖRDLICHE ANERKENNUNG",
      qualificationsTitle: "Behördliche Expertise & Bundesweite Zertifizierungen",
      akhRegistrationTitle: "AKH Kammerzulassung",
      akhRegistrationDesc: "Eingetragenes Mitglied der Architekten- und Stadtplanerkammer Hessen (AKH Nr. 21886) für Hochbau und Stadtplanung.",
      qngTitle: "QNG & dena Energieeffizienz",
      qngDesc: "Gelistet in der Energieeffizienz-Expertenliste des Bundes für „Klimafreundlicher Neubau – Lebenszyklusanalyse (LCA) für Wohngebäude & QNG-Zertifizierung“.",
      academiaTitle: "Forschung & Lehre",
      academiaDesc: "Lehrauftrag an der Frankfurt University of Applied Sciences (Frankfurt UAS) im Fachbereich Architektur, Bauingenieurwesen und Geomatik.",
      teamBadge: "UNSER EXPERTENTEAM",
      teamTitle: "Lernen Sie unser Team kennen",
      teamSubtitle: "Unser Büro vereint erfahrene Architekten, Stadtplaner, Bauingenieure und Visualisierungsspezialisten für integrale Projekterfolge.",
      siteVisitsCtaBadge: "PRAXIS-EINBLICKE & VOR-ORT-DOKUMENTATION",
      siteVisitsCtaTitle: "Echte Vor-Ort-Präsenz & Baustellennachweise",
      siteVisitsCtaDesc:
        "Sehen Sie ungestellte fotografische Dokumentationen aus der Praxis: von präzisen Bauaufmaßen und millimetergenauer Lasermessung bis zur persönlichen Vor-Ort-Bauleitung nach HOAI.",
      siteVisitsCtaButton: "Vor-Ort-Dokumentation ansehen →",
      founderStoryBadge: "DIE PERSÖNLICHE GESCHICHTE DES GRÜNDERS",
      founderStoryTitle: "Möchten Sie den persönlichen Lebensweg von Majeed Shams erfahren?",
      founderStoryDesc: "Vom Geflüchteten zum erfolgreichen Architekten, Stadtplaner und Hochschuldozenten in Deutschland.",
      founderStoryButton: "Gründer-Biografie lesen →",
      viewResearchContributions: "Forschungsbeiträge ansehen →",
    },
    siteVisitsPage: {
      backToHome: "Zurück zur Startseite",
      badge: "BAUSTELLENEINBLICKE",
      title: "Baustelleneinblicke",
      subtitle:
        "Architektur erfordert echte Vor-Ort-Präsenz. Sehen Sie hier ungestellte Eindrücke aus der täglichen Planungspraxis: von der Bestandsaufnahme bis zur Bauüberwachung nach HOAI.",
      proofNotice: "Unbearbeitete Originalaufnahmen aus laufenden Projekten und Ortsterminen.",
      viewHighRes: "Originalbild vergrößern",
      viewAlbum: "Album ansehen",
      closeLightbox: "Schließen",
      photoRecordLabel: "Foto-Nachweis",
      prev: "← Vorheriges",
      next: "Nächstes →",
      ctaTitle: "Planen Sie ein Bauvorhaben vor Ort?",
      ctaSubtitle:
        "Gerne besichtigen wir Ihr Grundstück oder Bestandsgebäude persönlich für ein fundiertes Aufmaß und die baurechtliche Ersteinschätzung.",
      ctaButton: "Vor-Ort-Termin vereinbaren →",
      items: [
        {
          id: "datacenter-bebra-ecology",
          image: "/images/partners/site-visits/shams-fachgespraech-rechenzentrum-bebra-artenschutz.webp",
          tag: "Rechenzentrum & Ökologie",
          phase: "HOAI Phase 1–3: Nachhaltigkeitskonzept & Artenschutz",
          title: "Fachabstimmung Rechenzentrum Bebra: Artenschutz & Abwärmenutzung",
          desc: "Gemeinsame Detailabstimmung in den Räumen von Shams Consult mit Dipl.-Ing. Eigenbrodt (Betreiber-/Kundenseite): Architektonische Detailplanung, Abwärmenutzung für Gewächshäuser und Schutz der lokalen Tierwelt.",
        },
        {
          id: "residential-excavation",
          image: "/images/partners/site-visits/shams-vor-ort-aussenanlagen-bauleitung-wohnungsbau.webp",
          tag: "Wohnungsbau",
          phase: "HOAI Phase 8: Objektüberwachung & Außenanlagen",
          title: "Außenanlagen & Objektüberwachung im Wohnungsbau",
          desc: "Vor-Ort-Koordination der Erdarbeiten und Pflasterflächen vor dem Mehrfamilienhaus: Direkte Abstimmung mit den ausführenden Gewerken und Baumaschinenführern.",
        },
        {
          id: "client-dialogue",
          image: "/images/partners/site-visits/shams-vor-ort-bauherrenberatung.webp",
          tag: "Vor-Ort-Beratung",
          phase: "HOAI Phase 1",
          title: "Persönliche Bauherrenberatung & Vertrauensaufbau",
          desc: "Direkter Dialog auf Augenhöhe während einer Objektbegehung im Treppenhaus: Klärung erster Bauabsichten und baurechtlicher Möglichkeiten.",
        },
        {
          id: "industrial-safety",
          image: "/images/partners/site-visits/shams-vor-ort-gewerbehalle-begutachtung-helm.webp",
          tag: "Gewerbebau",
          phase: "HOAI Phase 8: Bauüberwachung & Bestandsanalyse",
          title: "Gewerbehalle: Technische Bestandsanalyse & Arbeitssicherheit",
          desc: "Dipl.-Ing. Majeed Shams bei der Begutachtung von Hallentoren, baulichen Zugängen und Bestandsstrukturen vor Ort mit Schutzhelm und Warnweste.",
        },
        {
          id: "building-survey",
          image: "/images/partners/site-visits/shams-vor-ort-bestandsaufnahme-messung.webp",
          tag: "Bestandsaufnahme",
          phase: "HOAI Phase 1: Grundlagenermittlung",
          title: "Technisches Bauaufmaß & Laser-Vermessung",
          desc: "Präzise manuelle und lasergestützte Erfassung der Raumgeometrie und Bausubstanz vor Ort zur Erstellung verlässlicher Bestandspläne.",
        },
        {
          id: "project-strategy",
          image: "/images/partners/site-visits/shams-vor-ort-projektbesprechung-plaene.webp",
          tag: "Strategiegespräch",
          phase: "HOAI Phase 2 & 3: Entwurfsplanung",
          title: "Projektbesprechung & Planprüfung im Team",
          desc: "Gemeinsame Durchsprache der Entwurfs- und Bauleitpläne mit Bauherren und Investoren bei einer persönlichen Besprechung.",
        },
        {
          id: "commercial-handshake",
          image: "/images/partners/site-visits/shams-vor-ort-handschlag-gewerbebau.webp",
          tag: "Gewerbebau",
          phase: "HOAI Phase 1 & 8",
          title: "Vertrauensvoller Handschlag vor Gewerbeliegenschaft",
          desc: "Dipl.-Ing. Majeed Shams bei der erfolgreichen Abstimmung und Objektbegehung mit dem Geschäftsführer vor der Logistikhalle.",
        },
        {
          id: "site-supervision",
          image: "/images/partners/site-visits/shams-vor-ort-baustellenbegehung-sicherheitsweste.webp",
          tag: "Objektüberwachung",
          phase: "HOAI Phase 8: Bauüberwachung & VOB",
          title: "Baustellenbegehung mit Sicherheitsausrüstung",
          desc: "Qualitäts- und Sicherheitskontrolle vor Ort mit Warnweste und Schutzhelm: Bautechnische Prüfung der Hallenzugänge und Lagerräume.",
        },
        {
          id: "ground-measurement",
          image: "/images/partners/site-visits/shams-vor-ort-asphaltierung-hoehung-messung.webp",
          tag: "Außenanlagen & Erdarbeiten",
          phase: "HOAI Phase 8: Bauüberwachung",
          title: "Präzise Höhenkontrolle & Vermessung der Hofflächen",
          desc: "Dipl.-Ing. Majeed Shams bei der lasergenauen Gefälle- und Höhenprüfung neu asphaltierter Hof- und Garagenzufahrten direkt vor Ort mit dem Ausführenden.",
        },
        {
          id: "site-coordination-residential",
          image: "/images/partners/site-visits/shams-vor-ort-baustellenkoordination-wohnungsbau.webp",
          tag: "Wohnungsbau & Koordination",
          phase: "HOAI Phase 8: Objektüberwachung",
          title: "Baustellenkoordination & Bauherrenabstimmung im Wohnungsbau",
          desc: "Direkte Abstimmung der Ausführungsdetails und Erdbaumaßnahmen vor dem Mehrfamilienhaus mit dem Bauherrn und den Erdbau-Teams vor Ort.",
        },
        {
          id: "courtyard-inspection",
          image: "/images/partners/site-visits/shams-vor-ort-bestandsbegehung-innenhof.webp",
          tag: "Bestandsbegutachtung",
          phase: "HOAI Phase 1–2: Vor-Ort-Analyse & Bauherrenabstimmung",
          title: "Vor-Ort-Bestandsaufnahme & Fachabstimmung im Innenhof",
          desc: "Persönliche Begehung vor Ort durch Dipl.-Ing. Majeed Shams: Direkte Fachabstimmung zur Gebäudestruktur, Fassade und Sanierungs- bzw. Umnutzungspotenzialen im direkten Dialog mit den Beteiligten.",
        },
        {
          id: "expert-dialogue-network",
          image: "/images/partners/site-visits/shams-fachdialog-netzwerk.jpg",
          tag: "Fachdialog & Netzwerk",
          phase: "B2B-Kooperation & Projektstrategie",
          title: "Fachlicher Diskurs & Netzwerkdialog auf Augenhöhe",
          desc: "Dipl.-Ing. Majeed Shams im intensiven Fachaustausch mit Kooperationspartnern über zukunftsfähige Planungsansätze und Bauinnovationen.",
        },
      ],
    },
    blog: {
      badge: "MAGAZIN & FACHARTIKEL",
      title: "Aktuelles aus Architektur, Baurecht & Stadtplanung",
      subtitle: "Fundierte Fachanalysen, rechtliche Leitfäden und praxisnahe Einblicke aus unserem Planungsalltag.",
      viewAll: "Alle Fachartikel ansehen",
      readMore: "Vollständigen Artikel lesen",
      allTopics: "Alle Themen",
      searchPlaceholder: "Fachartikel nach Stichwort durchsuchen...",
      noResults: "Keine Artikel für diesen Suchbegriff gefunden.",
      resetFilters: "Filter zurücksetzen",
      backToHome: "Zurück zur Startseite",
      backToBlog: "Zurück zum Magazin",
      availableArticles: "Fachartikel verfügbar",
      authorName: "Dipl.-Ing. Majeed Shams",
      authorRole: "Büroinhaber · Architekt · Stadtplaner · Dozent Frankfurt UAS",
      moreArticles: "Weitere Fachbeiträge",
      relatedTopics: "Themengebiete",
      ctaHeading: "Haben Sie Fragen zu einem baurechtlichen Thema?",
      ctaSubheading: "Lassen Sie uns Ihre Fragestellung in einem persönlichen Erstgespräch strukturiert besprechen.",
      ctaButton: "Beratung anfragen →",
      prev: "Zurück",
      next: "Weiter",
      pauseScroll: "Scrollen anhalten",
      startScroll: "Scrollen fortsetzen",
    },
    contact: {
      badge: "Fachberatung · 100% Verrechnung auf Projektauftrag",
      headlinePart1: "Starten Sie Ihr Projekt mit ",
      headlineHighlight: "Klarheit",
      subtitle: "Buchen Sie Ihre persönliche 30–60 minütige Bau- und Planungsberatung mit unserem Gründer & Büroinhaber. Die Aufwandsentschädigung von 185,- € zzgl. MwSt. wird bei Projekterteilung zu 100% als Guthaben angerechnet.",
      calendarCardTitle: "ONLINE-TERMINBUCHUNG",
      calendarCardHeading: "Direkt Wunschtermin im Kalender wählen",
      calendarCardDesc: "Wählen Sie in unserem Microsoft 365 Kalender bequem Ihren freien Zeitslot für eine 30–60 Min. Besprechung mit unserem Büroinhaber (telefonisch oder per Teams). Die Aufwandsentschädigung von 185 € zzgl. MwSt. wird voll auf Ihren Projektauftrag angerechnet.",
      calendarCardButton: "Freien Termin im Kalender auswählen →",
      calendarCardBenefits: [
        "30–60 Minuten fundierte Fachberatung mit dem Büroinhaber",
        "Prüfung baurechtlicher Grundlagen (B-Plan / § 34 BauGB / QNG)",
        "100% Anrechnung der Aufwandsentschädigung (185 € zzgl. MwSt.) auf Folgeauftrag",
      ],
      emailCardTitle: "E-Mail an das Architekturbüro",
      emailCardDesc: "Senden Sie uns Ihre Projektunterlagen, Pläne oder Fragen direkt per E-Mail.",
      emailCardButton: "E-Mail schreiben an office@shams-consult.de →",
      whatsappTitle: "Schnelle Frage per WhatsApp?",
      whatsappDesc: "Schreiben Sie uns direkt eine Nachricht mit ersten Eckdaten oder Fotos Ihres Grundstücks.",
      whatsappButton: "WhatsApp Chat starten →",
      whatsappMessage: "Hallo Herr Shams, ich möchte ein unverbindliches Erstgespräch für mein Bauvorhaben anfragen.",
      phoneCardTitle: "Telefonische Beratung",
      phoneCardDesc: "Rufen Sie uns während der Bürozeiten direkt in Frankfurt oder Rödermark an.",
      liveCalendar: "Live Kalender",
      onlineStatus: "Online",
      getDirections: "Route in Google Maps öffnen ↗",
      mapTabLabel: "Standorte",
      directPhone: "069 74 223 777",
      officesTitle: "Unsere Bürostandorte",
      officesSubtitle: "Frankfurt am Main & Rödermark",
      insuranceReassurance: "Berufshaftpflichtversichert (§ 16 HASG) · 100% Planungssicherheit",
    },
    mobileActionBar: {
      call: "Anrufen",
      whatsapp: "WhatsApp",
      email: "E-Mail",
      book: "Termin buchen",
    },
    legal: {
      backToHome: "Zurück zur Startseite",
      impressumTitle: "Impressum",
      datenschutzTitle: "Datenschutzerklärung",
      barrierefreiheitTitle: "Erklärung zur Barrierefreiheit",
      widerrufTitle: "Widerrufsbelehrung & Muster-Widerrufsformular",
      close: "Schließen",
      informationProvider: "Angaben gemäß § 5 TMG / § 18 MStV",
      owner: "Inhaber",
      contact: "Kontakt",
      chamber: "Zuständige Kammer & Berufsrecht",
      insurance: "Berufshaftpflichtversicherung",
      responsibleAuthority: "Zuständige Aufsichtsbehörde",
    },
    footer: {
      description:
        "Shams Consult ist Ihr verlässliches Architekturbüro für Hochbau, Stadtplanung und Projektentwicklung im Rhein-Main-Gebiet und bundesweit.",
      quickLinksTitle: "Navigation",
      servicesTitle: "Leistungen",
      contactTitle: "Kontakt",
      followTitle: "Netzwerke",
      brandTagline: "Architektur · Stadtplanung · Projektentwicklung",
      legalImpressum: "Impressum",
      legalDatenschutz: "Datenschutz",
      legalBarrierefreiheit: "Barrierefreiheit",
      legalWiderruf: "Widerruf",
      cookieSettings: "Cookie-Einstellungen",
      developedBy: "Mit ❤️ in Deutschland entwickelt von",
      rights: "Alle Rechte vorbehalten.",
      vCardLink: "Digitale Visitenkarte (.vcf)",
    },
    notFound: {
      badge: "404 Fehler",
      title: "Seite nicht gefunden",
      message:
        "Die von Ihnen aufgerufene Seite existiert leider nicht oder wurde im Rahmen unserer Neugestaltung verschoben.",
      requestedPathLabel: "Aufgerufener Pfad:",
      backHome: "Zur Startseite",
      exploreProjects: "Projekte ansehen",
      aboutUs: "Über Shams Consult",
      contactUs: "Kontakt & Beratung",
      needAssistance: "Haben Sie Fragen oder suchen Sie ein bestimmtes Projekt? Wir helfen Ihnen gerne weiter.",
    },
    regionalLandingPage: {
      homeBreadcrumb: "Home",
      akhRegistrationBadge: "AKH Hessen Nr. 21886",
      experienceBadge: "17+ Jahre Erfahrung",
      requestConsultation: "Erstgespräch anfragen",
      callDirectly: "Direkt anrufen:",
      regionalExpertiseBadge: "Regionale Expertise & Baurecht",
      realReferencesBadge: "Reale Referenzen",
      realizedProjectsHeading: "Realisierte Projekte im regionalen Umfeld",
      realizedProjectsSubtitle: "Ausgewählte Bau- und Planungsprojekte mit konkreten Kennzahlen, Bauvolumina und architektonischen Spezifikationen.",
      viewProjectDetails: "Projektdetails ansehen",
      structuredWorkflowBadge: "Strukturierter Projektablauf",
      hoaiPhasesHeading: "HOAI Leistungsphasen 1–9 im Detail",
      hoaiPhasesSubtitle: "Transparenz von der ersten Skizze bis zur finalen Bauabnahme. Wir übernehmen die vollumfängliche Koordination aller Fachplaner und Behörden.",
      deliverablesLabel: "Ergebnisse & Deliverables:",
      officeAvailableBadge: "Vor Ort für Sie erreichbar",
      addressLabel: "Adresse",
      phoneLabel: "Telefonkontakt",
      scheduleOfficeAppointment: "Termin im Büro anfragen",
      startProjectBadge: "Starten Sie Ihr Projekt",
      ctaSubtitle: "Sichern Sie sich fundierte Beratung, absolute Kostendisziplin und reibungslose Baugenehmigungsverfahren mit Dipl.-Ing. Majeed Shams.",
      districtsBadge: "Stadtteile & Mikrolagen",
      districtsHeading: "Architektur & Baugenehmigungen nach Stadtteilen in",
      districtsSubtitle: "Jeder Stadtteil hat spezifische baurechtliche Herausforderungen — von Milieuschutz und Denkmalschutz bis hin zu B-Plan-Vorgaben und Nachverdichtung. Wählen Sie Ihre Lage:",
      selectDistrictAria: "Stadtteile auswählen",
      coveredMicroLocationsLabel: "Erfasste Lagen & Quartiere:",
      inquireProjectButton: "Projekt anfragen",
      callOfficeButton: "Anrufen:",
      architecturalFocusHeading: "Architektonische Schwerpunkte",
      zoningRequirementsHeading: "Baurecht & Behördliche Auflagen",
      districtActionPrompt: "Sie planen ein Bauvorhaben in diesem Stadtteil? Wir prüfen die Machbarkeit und Baurechtslage vorab.",
      inquireDistrictAction: "Erstgespräch anfragen",
      readyForProjectPrefix: "Bereit für Ihr Bauvorhaben in",
      faqBadge: "Häufige Fragen & Baurecht",
      faqHeading: "Wichtige Fragen zu Kosten, Genehmigung & Ablauf",
      faqSubtitle: "Transparente Orientierung für Bauherren zu HOAI-Honoraren, Behördenfristen und Genehmigungsschritten.",
      faqActionPrompt: "Haben Sie eine spezifische Frage zu Ihrem Grundstück oder Bauvorhaben?",
      faqActionCta: "Jetzt Erstgespräch mit dem Architekten vereinbaren",
      serviceTriadBadge: "Ganzheitliche Fachkompetenz",
      serviceTriadHeading: "Architektur, Stadtplanung & Baurecht aus einer Hand",
      serviceTriadSubtitlePrefix: "Wir bieten Ihnen in",
      serviceTriadSubtitleSuffix: "das vollständige Leistungsspektrum: von der städtebaulichen Machbarkeit über rechtssichere Bauanträge bis zur schlüsselfertigen Bauleitung (HOAI 1–9).",
      pillar1Tag: "01 // HOAI 1–9",
      pillar1Title: "Architektur & Hochbau",
      pillar1Subtitle: "Neubau · Sanierung · Bauüberwachung",
      pillar1Desc: "Vom ersten Konzept über detaillierte Werkpläne (1:50) bis zur Qualitätsbauleitung vor Ort. Anspruchsvolle Wohn- und Gewerbeimmobilien mit strikter Kostendisziplin nach DIN 276.",
      pillar1Bullets: [
        "Individuelle Entwurfs- & Ausführungsplanung",
        "Ausschreibungen & Vergabe nach VOB",
        "Präsenz auf der Baustelle (LPH 8)",
      ],
      pillar2Tag: "02 // Urbanistik",
      pillar2Title: "Stadtplanung & Baurecht",
      pillar2Subtitle: "Bebauungspläne · Nachverdichtung · Quartiere",
      pillar2Desc: "Eingetragene Stadtplaner in der AKH Hessen. Wir entwickeln städtebauliche Rahmenpläne, prüfen Nachverdichtungspotenziale und begleiten vorhabenbezogene Bebauungspläne nach BauGB.",
      pillar2Bullets: [
        "Städtebauliche Machbarkeitsstudien",
        "Nachverdichtung & Konversion",
        "Bebauungspläne (§ 12 & § 30 BauGB)",
      ],
      pillar3Tag: "03 // Genehmigung",
      pillar3Title: "Bauantrag & Baurecht",
      pillar3Subtitle: "HBO · Bauaufsicht · Voranfragen",
      pillar3Desc: "Uneingeschränkte Bauvorlageberechtigung (AKH Hessen Nr. 21886). Wir erstellen prüffähige Bauanträge, Bauvoranfragen zur Absicherung von Baurecht und erwirken Befreiungen bei der Bauaufsicht.",
      pillar3Bullets: [
        "Rechtskonforme Bauanträge nach HBO",
        "Nutzungsänderungen (Gewerbe zu Wohnen)",
        "Bauvoranfragen (§ 34 BauGB Einfügung)",
        "Abstimmung Denkmalamt & Umweltamt",
      ],
      learnMore: "Mehr erfahren",
      referencesBadge: "Referenzen & Einzugsgebiet",
      referencesHeading: "Ausgewählte Referenzen aus der Metropolregion Frankfurt / Rhein-Main",
      referencesSubtitlePrefix: "Repräsentative Bauten und Planungen aus unserem Portfolio. Wir planen für Bauherren in",
      referencesSubtitleSuffix: "und im gesamten Rhein-Main-Gebiet mit derselben bewährten Sorgfalt und Genehmigungssicherheit.",
    },
    faqSection: {
      badge: "Häufige Fragen & Antworten",
      heading: "Wichtige Fragen zu Architektenleistungen, Kosten & Genehmigungen",
      subtitle: "Fundierte Antworten zu HOAI-Honoraren, Genehmigungsfristen der Bauaufsicht, KfW-Förderungen und dem Planungsablauf.",
      actionPrompt: "Haben Sie eine konkrete Frage zu Ihrem Grundstück oder Projekt?",
      actionNote: "Dipl.-Ing. Majeed Shams berät Sie persönlich zu Baurecht, Kosten & Machbarkeit.",
      actionCta: "Erstgespräch mit dem Architekten vereinbaren",
      items: [
        {
          question: "Wie berechnen sich die Honorare für Architektenleistungen nach der HOAI?",
          answer: "Die Architektenhonorare richten sich nach den offiziellen Leistungsphasen (1 bis 9) der Honorarordnung für Architekten und Ingenieure (HOAI). Die Berechnung basiert auf den anrechenbaren Baukosten und der Einstufung des Gebäudes in eine Honorarzone (z.B. Honorarzone III oder IV bei anspruchsvollem Wohnungs- oder Gewerbebau). Shams Consult erstellt für Sie vor Projektbeginn eine transparente, nach Einzelschritten aufgeschlüsselte Honorarvereinbarung.",
        },
        {
          question: "Wie lange dauert ein Baugenehmigungsverfahren in Hessen (HBO)?",
          answer: "Im vereinfachten Genehmigungsverfahren nach § 65 HBO (üblich für Ein- und Mehrfamilienhäuser) liegt die Bearbeitungszeit bei den hessischen Bauaufsichtsämtern (z.B. Frankfurt, Offenbach, Wiesbaden, Darmstadt) meist zwischen 3 und 5 Monaten. Durch lückenlose, prüffähige Bauanträge mit vollständigen Fachnachweisen (Standsicherheit, Brandschutz, Entwässerung) verhindern wir Rückfragen und beschleunigen die Genehmigung.",
        },
        {
          question: "Übernimmt Shams Consult die vollständige Betreuung von Entwurf bis Bauüberwachung?",
          answer: "Ja, wir begleiten Bauvorhaben ganzheitlich durch alle 9 HOAI-Leistungsphasen: von der ersten Grundlagenermittlung und Vorplanung (LPH 1–2) über die Entwurfs- und Genehmigungsplanung (LPH 3–4) bis hin zur detaillierten Werk- und Ausführungsplanung (LPH 5), Ausschreibung (LPH 6–7) und der täglichen Bauleitung vor Ort bis zur Endabnahme (LPH 8–9).",
        },
        {
          question: "Welche Fördermittel stehen für KfW-Effizienzhäuser und QNG-Nachhaltigkeitszertifikate bereit?",
          answer: "Über die Bundesförderung für effiziente Gebäude (BEG) und das KfW-Programm 'Klimafreundlicher Neubau' (KFN / Programme 297/298) können Bauherren zinsverbilligte Förderkredite von bis zu 150.000 € pro Wohneinheit sowie attraktive Tilgungszuschüsse beantragen. Bei Erreichung des staatlichen QNG-Siegels (Qualitätssiegel Nachhaltiges Gebäude) steigen die Förderquoten signifikant. Wir integrieren diese Standards von Beginn an in die Gebäudeplanung.",
        },
        {
          question: "Was geschieht in einem ersten Beratungsgespräch mit dem Architekten?",
          answer: "Im Erstgespräch analysieren wir Ihre Projektziele, die baurechtlichen Rahmenbedingungen Ihres Grundstücks (Bebauungsplan oder § 34 BauGB) sowie den baulichen Bestand. Sie erhalten eine erste realistische Einschätzung zu Machbarkeit, Genehmigungschancen, Kostenrahmen und Zeitplan für die Realisierung.",
        },
        {
          question: "Was ist der Unterschied zwischen einem Bebauungsplan (B-Plan) und § 34 BauGB (Innenbereich)?",
          answer: "Liegt ein qualifizierter Bebauungsplan (B-Plan) vor, regelt dieser detailliert Geschossflächenzahl (GFZ), Grundflächenzahl (GRZ), Dachformen und Bauhöhen. Gibt es keinen B-Plan, greift § 34 BauGB: Das Bauvorhaben muss sich nach Art und Maß der baulichen Nutzung, der Bauweise und der Grundstücksfläche harmonisch in die Eigenart der näheren Umgebung einfügen. Wir klären das Baurecht vorab verlässlich mit der zuständigen Bauaufsicht.",
        },
        {
          question: "Benötige ich für eine Nutzungsänderung in Hessen einen bauvorlageberechtigten Architekten?",
          answer: "Ja. Nach der Hessischen Bauordnung (HBO) ist eine Nutzungsänderung (z.B. Umwandlung von Gewerbeflächen in Wohnungen oder Büros) genehmigungspflichtig, sobald brandschutz-, stellplatz- oder baurechtliche Anforderungen berührt werden. Als eingetragene Architekten (AKH Hessen Nr. 21886) erstellen wir den prüffähigen Bauantrag auf Nutzungsänderung und begleiten die zügige Genehmigung durch die Bauaufsicht.",
        },
      ],
    },
    vCard: {
      backToHome: "Zurück zur Startseite",
      showQrCode: "QR-Code vorzeigen",
      pageSubtitle: "Digitale Visitenkarte",
      verified: "Verifiziert",
      roleSubtitle: "Architekt & Stadtplaner · Büroinhaber & Geschäftsführer",
      subTitleDetail: "Frankfurt am Main & Rödermark",
      chamberTitle: "Staatlich anerkannt & kammereingetragen",
      saveButtonText: "Visitenkarte speichern (.vcf)",
      saveButtonSubtext: "Direkt in Apple & Google Kontakte öffnen",
      downloadSuccessNotice: "Download gestartet! Tippen Sie auf die Datei, um den Kontakt im Adressbuch zu sichern.",
      quickActionsHeading: "SCHNELLKONTAKT",
      frankfurtOffice: "Zentrale Frankfurt",
      roedermarkOffice: "Büro Rödermark",
      whatsappTitle: "WhatsApp Chat",
      whatsappSubtitle: "Direktnachricht",
      emailTitle: "E-Mail",
      bookConsultationTitle: "Erstgespräch buchen",
      bookConsultationSubtitle: "Kostenfreie 30-Minuten Bau- & Planungsberatung",
      locationsHeading: "STANDORTE & ANFAHRT",
      hqTitle: "Hauptsitz Frankfurt am Main",
      branchTitle: "Zweigstelle Rödermark",
      routeButton: "Route",
      websiteText: "shams-consult.de",
      conferenceModalTag: "KONFERENZ- & EVENT-MODUS",
      conferenceModalSubtitle: "Mit dem Smartphone scannen, um die Visitenkarte direkt im Adressbuch zu sichern.",
      directDownloadButton: "vCard direkt herunterladen",
      closeModal: "Schließen",
      stickySaveText: "Kontakt speichern",
      callButton: "Anrufen",
      qrSectionTitle: "QR-Code zum Scannen",
      qrSectionSubtitle: "Mit der Smartphone-Kamera scannen, um die Visitenkarte direkt im Adressbuch zu sichern.",
    },
    founderPage: {
      backToHome: "Zurück zur Startseite",
      founderPortal: "Gründer-Portal",
      portalTooltip: "Geschütztes Gründerportal für Unterlagen",
      pageSubtitle: "Über den Gründer",
      storyBadge: "DIE GESCHICHTE DES GRÜNDERS",
      storyTitle: "Vom Traum zur Wirklichkeit: Die Reise unseres Gründers",
      storySubtitle: "Vertrauen, Hingabe und die Leidenschaft, durch Architektur und Städtebau bleibende Werte für Menschen und Städte zu schaffen.",
      founderRole: "Architekt · Stadtplaner · Dozent · Gründer",
      academicCredentials: "Akademische Qualifikationen",
      degree1: "Dipl.-Ing. (FH) Architektur — Hochschule Karlsruhe",
      degree2: "Master of Science (M.Sc.) Stadtplanung — HFT Stuttgart",
      chamberMembership: "Mitglied der Architektenkammer (AKH Hessen & AKBW)",
      lecturerRole: "Lehrbeauftragter / Dozent für Baukonstruktion & Entwurf",
      gratitudeBadge: "DANKBARKEIT & DEUTSCHES INGENIEURVERSPRECHEN",
      gratitudeTitle: "Deutschland – Eine Heimat des Vertrauens und der neuen Lebenschancen",
      gratitudeQuote: "„Als ich 2005 mit nichts als der Hoffnung auf Bildung nach Deutschland kam, schenkte mir diese Gesellschaft ihr Vertrauen. Heute ist es mein größtes Lebensanliegen, dieses Vertrauen durch redliche deutsche Planungsdisziplin, kompromisslose Zuverlässigkeit nach DIN & VOB und den Bau nachhaltiger Werte für Menschen und Städte von Herzen zurückzugeben.“",
      lecturerTag: "Dozent Frankfurt UAS · Gründer Shams Consult",
      pressBadge: "HISTORISCHE DOKUMENTATION",
      pressTitle: "Rheinische Post, Ausgabe vom 30. August 2005",
      pressCaptionPrefix: "Historisches Zeitdokument:",
      pressCaption: "Rheinische Post, 30.08.2005 — Bericht über Majeed Shams' Ankunft am Düsseldorfer Flughafen und seine Vision: „From nobody to somebody, to help and share experiences with everybody.“",
      consultationHeading: "Möchten Sie Ihr Projekt persönlich mit Majeed Shams besprechen?",
      consultationDesc: "Ob Wohnungsbau, städtebaulicher Bebauungsplan oder anspruchsvolles Genehmigungsverfahren — wir stehen Ihnen mit Erfahrung und vollem Engagement zur Seite.",
      consultationCta: "Persönliches Erstgespräch anfragen →",
    },
    researchTopicPage: {
      backToHub: "Zurück zur Übersicht",
      departmentLabel: "Frankfurt UAS · Fachbereich 1",
      overviewLabel: "Kurzübersicht:",
      caseStudyBadge: "Reales Praxisprojekt als Fallstudie",
      factsHeading: "Zahlen & Daten zum Thema",
      problemHeading: "Ausgangslage & Problemstellung",
      objectivesHeading: "Ziele der Abschlussarbeit",
      researchQuestionsHeading: "Zentrale Leitfragen der Arbeit",
      frameworkBadge: "Rahmenbedingungen",
      frameworkHeading: "Wissenschaft trifft Praxis: So läuft die Betreuung",
      sourcesHeading: "Quellen & Grundlagen",
      faqBadge: "Häufige Fragen (FAQ)",
      faqHeading: "Fragen zur Bewerbung & Betreuung",
      faqSubtitle: "Die wichtigsten Antworten für Studierende der Architektur, des Bauingenieurwesens und der Stadtplanung.",
      ctaBadge: "Interesse an diesem Thema?",
      ctaTitle: "Jetzt für dieses Thema bewerben",
      ctaDescription: "Senden Sie uns ein kurzes Anschreiben, Ihren Lebenslauf und Notenspiegel direkt per E-Mail an office@shams-consult.de.",
      trustMentor: "1:1 Dozenten-Mentoring",
      trustData: "Reale Projektdaten",
      trustCredit: "Zweitbetreuung anerkannt",
      pdfFlyerButton: "PDF Flyer",
      applyEmailButton: "Per E-Mail bewerben",
      otherTopicsHeading: "Weitere offene Forschungsthemen",
      mobileApplyButton: "Jetzt bewerben",
      emailGreeting: "Sehr geehrter Herr Shams,",
      emailBodyInterest: "ich interessiere mich für die ausgeschriebene Abschlussarbeit",
      emailBodyAttachment: "Im Anhang finden Sie mein kurzes Anschreiben, meinen Lebenslauf sowie meinen aktuellen Notenspiegel.",
      emailBodyMeeting: "Ich freue mich über ein kurzes Kennenlerngespräch.",
      emailClosing: "Mit freundlichen Grüßen,",
      faqs: [
        {
          question: "Wer kann sich für diese Abschlussarbeit bewerben?",
          answer: "Studierende der Fachrichtungen Architektur, Bauingenieurwesen, Stadtplanung oder verwandter Studiengänge (Bachelor- oder Masterstudium) an jeder staatlichen oder staatlich anerkannten Hochschule.",
        },
        {
          question: "Wie läuft die Betreuung durch Shams Consult ab?",
          answer: "Sie profitieren von kontinuierlichem 1:1-Mentoring durch Dipl.-Ing. Majeed Shams (Lehrbeauftragter an der Frankfurt UAS), uneingeschränktem Einblick in reale Ausführungs- und Genehmigungsplanungen unseres Büros sowie gezielter Begleitung bei wissenschaftlicher Methodik, BIM und KI-gestützten Analysewerkzeugen.",
        },
        {
          question: "Wird die externe Betreuung von meiner Hochschule anerkannt?",
          answer: "Ja, absolut. Die akademische Erstbetreuung und offizielle Themenanmeldung erfolgt regulär über Ihre Professur. Shams Consult fungiert als fachlicher Praxisbetreuer und übernimmt auf Wunsch gern die offizielle Zweitkorrektur (Zweitprüfer) in Abstimmung mit Ihrer Hochschule.",
        },
        {
          question: "Wann ist ein Einstieg möglich und wie flexibel sind die Fristen?",
          answer: "Der Beginn ist ganzjährig und flexibel möglich. Der Zeitplan richtet sich vollständig nach Ihrer individuellen Studien- und Prüfungsordnung (in der Regel 3 bis 6 Monate Bearbeitungszeit).",
        },
        {
          question: "Welche Unterlagen werden für die Bewerbung benötigt?",
          answer: "Der Prozess ist unkompliziert: Senden Sie ein kurzes Motivationsschreiben mit Angabe des gewünschten Starttermins, Ihren Lebenslauf und einen aktuellen Notenspiegel direkt per E-Mail an office@shams-consult.de. Wir melden uns innerhalb weniger Tage für ein unverbindliches Kennenlernen.",
        },
      ],
    },
    cookieBanner: {
      ariaLabel: "Cookie-Einwilligung",
      badge: "Datenschutz & Transparenz",
      title: "Cookie- und Datenschutzeinstellungen",
      closeModal: "Schließen",
      description: "Wir nutzen Cookies und ähnliche Technologien, um Ihnen eine optimale Nutzererfahrung auf unserer Website zu bieten, Funktionen bereitzustellen und Zugriffe anonymisiert auszuwerten.",
      essentialTitle: "1. Technisch essenziell",
      alwaysActive: "Immer aktiv",
      essentialAria: "Technisch essenziell (aktiv)",
      essentialDesc: "Erforderlich für grundlegende Website-Funktionen, Navigation, Sicherheit und Formularübermittlung.",
      analyticsTitle: "2. Google Analytics 4 (Statistik & Analyse)",
      analyticsDesc: "Hilft uns zu verstehen, wie Besucher mit unserer Website interagieren, um Inhalte und Performance kontinuierlich zu verbessern. Daten werden anonymisiert verarbeitet.",
      lessDetails: "Weniger Details",
      customizeSettings: "Einstellungen anpassen",
      privacy: "Datenschutz",
      imprint: "Impressum",
      saveSelection: "Auswahl speichern",
      acceptAll: "Alle akzeptieren",
      acceptEssential: "Nur essenzielle",
    },
    blogExtras: {
      planningPartnership: "Planungskooperation",
      quickAnswerAria: "Kurzantwort",
      quickAnswerHeading: "Kurzantwort & Definition",
      faqEyebrow: "Häufige Fragen zum Thema",
      faqHeading: "Direkte Antworten im Überblick",
    },
    comparisonPage: {
      breadcrumbHome: "Home",
      breadcrumbCategory: "Entscheidungshilfe & Vergleiche",
      quickAnswerAria: "Kurzantwort",
      quickAnswerHeading: "Kurzantwort",
      scheduleConsultation: "Erstgespräch vereinbaren",
      backToHome: "Zurück zur Übersicht",
      topicsLabel: "Themen:",
      keyTakeawayHeading: "Das Wichtigste auf einen Blick",
      comparisonHeading: "Wie unterscheiden sich beide Modelle bei Kosten, Baurecht & Bauleitung?",
      comparisonSubtitle: "Objektiver Leistungs- und Modellvergleich nach Kriterien des deutschen Baurechts und der HOAI.",
      criterionHeader: "Kriterium & Fragestellung",
      coreTakeawaysBadge: "Fazit & Mehrwert",
      advantagesHeading: "Ihre Vorteile bei Shams Consult",
      faqEyebrow: "Häufige Entscheidungsfragen",
      faqHeading: "Häufige Fragen zu Kosten, Bauantrag & Vertragsmodell",
      personalConsultationBadge: "Persönliche Beratung",
      ctaHeading: "Lassen Sie uns Ihr Bauvorhaben unverbindlich vergleichen",
      ctaDescription: "Ob Neubau, Aufstockung, Umnutzung oder städtebaulicher Bebauungsplan: Wir analysieren Ihr Grundstück und zeigen Ihnen, wie Sie mit unserem Modell Planungssicherheit gewinnen.",
    },
    aboutPageExtra: {
      teamRoles: {
        principal: "Büroinhaber · Architekt & Stadtplaner",
        architect: "Architektin",
        siteSupervision: "Bauleitung & Projektsteuerung",
        conceptualDesign: "Architektur & Konzeptentwurf",
        visualization: "3D-Visualisierung & Modellierung",
        projectArchitect: "Projektarchitektin",
        itSystems: "Marketing & Technologie",
      },
      teamCredentials: {
        majeed: "Mitglied AKH Nr. 21886 · HsKA Diplom m. Auszeichnung 2008 · HfT Stuttgart M.Eng. 2011 · Dozent Frankfurt UAS",
        hatice: "Hochschule Karlsruhe (HsKA) Diplom mit Auszeichnung 2009/10 · Master of Arts (M.A.)",
        samuel: "Bachelor of Engineering · Bauingenieurwesen Hochschule Darmstadt",
        ronak: "Master of Arts in Architecture · Staatliche Hochschule für Bildende Künste (Städelschule) Frankfurt am Main",
        farhad: "Bachelor of Architecture · Spezialist für digitale Gebäudemodelle, Renderings & BIM",
        dewi: "Master of Engineering Architektur · Hochschule Darmstadt",
        kabeer: "Bachelor in IT · Mumbai University",
      },
      statYearsExperience: "Jahre Büroerfahrung",
      statBuiltProjects: "Realisierte Projekte",
      statLargestProject: "Größtes Einzelprojekt",
      statMemberNumber: "Mitglied Nr. 21886",
      ctaHeading: "Möchten Sie ein konkretes Bauvorhaben besprechen?",
      ctaDesc: "Vereinbaren Sie eine verbindliche Fachberatung mit unserem Büroinhaber für fundierte Planungssicherheit.",
      ctaButton: "Erstgespräch anfragen →",
    },
    b2bPartnersPage: {
      backToHome: "Zurück zur Startseite",
      brandTag: "B2B Bauträger & Partner",
      heroEyebrow: "B2B-PROJEKTENTWICKLUNG & INVESTOREN",
      heroTitleBefore: "Architektur & Stadtplanung",
      heroTitleHighlight: "aus einer Hand",
      heroTitleAfter: "für Bauträger und Investoren",
      heroSubtitle: "Vom ersten städtebaulichen Vorentwurf über die Schaffung von belastbarem Baurecht (BauGB) bis zur HOAI-Bauleitung vor Ort: Wir bündeln Hochbau und Stadtplanung, um Reibungsverluste zu eliminieren, Flächenpotenziale maximal auszuschöpfen und Genehmigungsverfahren im Rhein-Main-Gebiet spürbar zu beschleunigen.",
      badgeAkh: "Mitglied AKH Nr. 21886",
      badgeDegrees: "Dipl.-Ing. Architektur + M.Sc. Stadtplanung",
      badgeHoai: "HOAI Leistungsphasen 1–8 vollumfänglich",
      metrics: [
        { value: "100%", label: "Rechtssicherheit", sub: "BauGB & HBO verzahnt" },
        { value: "Ø 4–6 Mon.", label: "Zeitersparnis", sub: "Keine Reibungsverluste" },
        { value: "100+", label: "Erfolgreiche Projekte", sub: "Wohnbau, Gewerbe & B-Pläne" },
        { value: "17+ Jahre", label: "Praxiserfahrung", sub: "Mitglied AKH Nr. 21886" },
      ],
      lifecycleSteps: [
        {
          step: "01",
          name: "Grundlagen & Machbarkeit",
          lp: "LP 1–2",
          desc: "Prüfung von Bebauungsplänen, § 34 BauGB, Abstandsflächen, BGF-Potenzial und Erschließung vor Grundstücksankauf.",
        },
        {
          step: "02",
          name: "Entwurf & Baugenehmigung",
          lp: "LP 3–4",
          desc: "Direkte behördliche Abstimmung auf Augenhöhe mit Bauaufsicht, Denkmal- und Umweltämtern für schnelle Genehmigungen.",
        },
        {
          step: "03",
          name: "Ausführungs- & Detailplanung",
          lp: "LP 5",
          desc: "Präzise 1:50- und Detailwerkplanung, Schnittstellenkoordination von Statik, TGA, Brandschutz und Baustoffen.",
        },
        {
          step: "04",
          name: "Vergabe & Bauleitung vor Ort",
          lp: "LP 6–8",
          desc: "VOB-konforme Ausschreibung, Kostenkontrolle und persönliche Präsenz auf der Baustelle bis zur Abnahme.",
        },
      ],
      flyers: [
        {
          id: "b2b",
          title: "B2B Bauträger & Investoren",
          subtitle: "Flächeneffizienz, B-Plan-Sicherheit & BGF-Maximierung",
          format: "DIN Lang Z-Falz (6 Seiten)",
          downloadUrl: "/documents/flyer-b2b-developer.html?print=true",
          accent: "from-red-600 to-rose-700",
        },
        {
          id: "casestudy",
          title: "Projektphasen & Bau-Story",
          subtitle: "Vom Vorentwurf über den Rohbau bis zur Schlüsselübergabe",
          format: "DIN Lang Z-Falz (6 Seiten)",
          downloadUrl: "/documents/flyer-casestudy.html?print=true",
          accent: "from-blue-700 to-slate-900",
        },
        {
          id: "gallery",
          title: "Fotogalerie & Portfolio",
          subtitle: "Echte Baustellenbegehungen & Referenzen in Rhein-Main",
          format: "DIN Lang Z-Falz (6 Seiten)",
          downloadUrl: "/documents/flyer-gallery.html?print=true",
          accent: "from-amber-700 to-zinc-900",
        },
      ],
      gallery: [
        { src: "/images/b2b/Image.jpg", title: "Moderne Mehrfamilienhaus-Architektur", desc: "Präzise Ausführung, großzügige Verglasungen und nachhaltige Bauweise." },
        { src: "/images/b2b/1.png", title: "Projektplanung & Genehmigung", desc: "Konzeptskizzen, B-Plan-Abstimmung und Entwurfsoptimierung." },
        { src: "/images/b2b/2.png", title: "Rohbau & Baustellenbegehung", desc: "Regelmäßige Qualitätskontrollen direkt vor Ort auf der Baustelle." },
        { src: "/images/b2b/4.png", title: "Fassaden & Materialität", desc: "Hochwertige Kombination aus Klinker, Putz und seriellen Betonelementen." },
        { src: "/images/b2b/5.png", title: "Innenausbau & Details", desc: "Lichtdurchflutete Grundrisse mit kompromissloser Flächeneffizienz." },
        { src: "/images/b2b/6.png", title: "Fertigstellung & Schlüsselübergabe", desc: "Termin- und budgettreue Übergabe an zufriedene Bauherren und Investoren." },
      ],
      advantageBadge: "DER STRATEGISCHE VORTEIL",
      advantageHeading: "Warum Projektentwickler und Bauträger auf Shams Consult setzen",
      advantages: [
        {
          title: "Maximale Flächeneffizienz",
          desc: "Wir reizen GRZ-, GFZ- und Abstandsflächenvorgaben planerisch und rechtlich optimal aus, um den wirtschaftlichen Ertrag Ihres Baugrundstücks zu maximieren.",
        },
        {
          title: "Kein Reibungsverlust",
          desc: "Schluss mit zeitraubendem Streit zwischen externem Stadtplaner und Hochbauarchitekt. Wir vereinen beide Disziplinen in einer Person und beschleunigen Abstimmungen.",
        },
        {
          title: "Behördendialog auf Augenhöhe",
          desc: "Dank fundierter Expertise im BauGB und Landesbauordnungen verhandeln wir mit Bauaufsichtsämtern sachlich, lösungsorientiert und durchsetzungsstark.",
        },
      ],
      flagshipBadge: "B2B-LEUCHTTURMPROJEKT · KRITISCHE INFRASTRUKTUR & STÄDTEBAU",
      flagshipTitle: "Bebauungsplan Nr. 18.1 „Rechenzentrum Robert-Bunsen-Straße“, Bebra",
      flagshipDesc: "Entwicklung eines zukunftsweisenden Tier 3/4 Industrie- und Infrastrukturstandorts (>50 MW IT-Last) auf rund 56.000 m² mit kreislaufwirtschaftlicher Gewächshaus-Abwärmenutzung und Klärwasser-Kühlung in partnerschaftlicher Kooperation mit F&P Immobau und der Stadt Bebra.",
      projectPartnerLabel: "Projektpartner",
      aerialAlt: "Bebauungsplan Rechenzentrum Bebra Robert-Bunsen-Straße Luftbild",
      siteBadge: "56.000 m² Plangebiet gem. § 2 & § 3 BauGB",
      specs: [
        { label: "IT-Kapazität & Redundanz", value: ">50 MW IT-Last · Tier 3/4", sub: "2N-Redundanz, 99,99% Verfügbarkeit" },
        { label: "Energieinfrastruktur", value: "110 kV / 380 kV Umspannwerk", sub: "10.000 m² Batteriespeicher am Standort" },
        { label: "Kreislaufwirtschaft", value: "20.000 m² Gewächshäuser", sub: "100% Abwärmenutzung & Nahwärmenetz" },
        { label: "Wasserschonung", value: "Städtisches Klärwasser", sub: "Gereinigtes Brauchwasser zur Kühlung" },
      ],
      viewDossier: "Zum vollständigen Projektdossier",
      visitPartner: "Partner F&P Immobau besuchen",
      beforeAfterBadge: "PRAXISBEWEIS IN BETON & AUSBAU",
      beforeAfterHeading: "Architektur & Rohbau in der Praxis: Der Vorher-Nachher-Vergleich",
      beforeAfterDesc: "Erleben Sie die direkte Transformation: Bewegen Sie den Schieberegler von links nach rechts, um den Übergang vom Rohbau zur vollendeten Architektur sowie die anspruchsvolle Kernsanierung im Detail zu vergleichen.",
      lifecycleBadge: "TRANSPARENTER PROJEKTABLAUF",
      lifecycleHeading: "Von der grünen Wiese bis zur Schlüsselübergabe (HOAI LP 1–8)",
      lifecycleDesc: "Wir begleiten Bauträger und Bauherren verlässlich durch alle Projektmeilensteine mit transparenter Kommunikation und lückenloser Präsenz vor Ort.",
      siteVisitsBadge: "PRÄSENZ VOR ORT & REFERENZEN",
      siteVisitsHeading: "Echte Baustellenbegehungen und realisierte Architektur",
      siteVisitsDesc: "Keine anonymen Renderings ohne Substanz: Sehen Sie Einblicke in Bauphasen, Rohbauten und fertiggestellte Projekte in Frankfurt am Main, Rödermark und Rhein-Main.",
      downloadBadge: "DOWNLOAD-HUB & UNTERLAGEN",
      downloadHeading: "Die 3 gedruckten DIN-Lang Z-Falz Flyer als PDF herunterladen",
      downloadDesc: "Kompaktes Wissen für Ihre interne Abstimmung, Investorenpräsentationen oder die Vorprüfung Ihres nächsten Bauvorhabens:",
      generatePdf: "PDF generieren",
      ctaBadge: "UNVERBINDLICHES ERSTGESPRÄCH",
      ctaHeading: "Planen Sie ein Wohn- oder Gewerbeprojekt in Rhein-Main?",
      ctaDesc: "Sprechen Sie direkt mit Dipl.-Ing. Majeed Shams über Machbarkeit, Bebauungsplanpotenziale und die nächsten strategischen Schritte für Ihr Grundstück.",
      ctaButton: "Erstgespräch vereinbaren",
      mobileCall: "Anrufen",
      mobileConsult: "Erstgespräch",
    },
    beforeAfter: {
      sliderAriaPrefix: "Vorher-Nachher Schieberegler für",
      swipeHint: "◂ Regler wischen ▸",
      beforeLabel: "Vorher",
      afterLabel: "Nachher",
      systemComponentLabel: "System-Komponente:",
      projectCounterUnit: "Projekt",
      prevTitle: "Vorheriges Projekt anzeigen",
      pauseTitle: "Auto-Wechsel pausieren",
      playTitle: "Auto-Wechsel starten",
      nextTitle: "Nächstes Projekt anzeigen",
    },
    caseStudiesSection: {
      verifiedBadge: "100% Verifizierte Kundenbewertungen",
      ratingLabel: "Makellose 5,0-Sterne-Gesamtbewertung",
      statement: "„Shams Consult steht für absolute Zuverlässigkeit und höchste Durchsetzungsstärke bei Baugenehmigungen, Bebauungsplänen und Legalisierungen in ganz Deutschland.“",
      verifyOnGoogle: "Auf Google ansehen & verifizieren",
      gbpSubtext: "Direkt im offiziellen Google-Unternehmensprofil",
      reviewsEyebrow: "GOOGLE-BEWERTUNGEN IM DETAIL",
      reviewsHeading: "Echte Google-Rezensionen – die Geschichten dahinter",
      reviewsHint: "Die Rezensionen bewegen sich automatisch horizontal. Fahren Sie mit der Maus über eine Karte, um sie anzuhalten, oder nutzen Sie die Steuerung.",
      verifiedReviewFallback: "Verifizierte Google-Bewertung",
      defaultLocation: "Hessen / Deutschland",
      readCaseStudy: "Fallstudie lesen",
      prevTitle: "Nach links bewegen",
      pauseTitle: "Auto-Scroll pausieren",
      playTitle: "Auto-Scroll starten",
      nextTitle: "Nach rechts bewegen",
    },
    caseStudyDetail: {
      backToOverview: "Zurück zur Übersicht",
      viewOriginalGoogle: "Original auf Google ansehen",
      trustBadge: "VERTRAUEN & WEITEREMPFEHLUNG",
      referralQuote: "„Wir sind stolz darauf, dass der Großteil unserer Aufträge aus Weiterempfehlungen entsteht.“",
      founderTitle: "Architekt · Stadtplaner · Inhaber",
      reviewerLabel: "Rezensent / Auftraggeber",
      serviceAreaLabel: "Leistungsbereich",
      legalBasisLabel: "Rechtsgrundlage",
      founderResponseLabel: "Antwort des Gründers",
      challengeLabel: "Ausgangslage",
      problemTitle: "Die Problemstellung",
      solutionLabel: "Lösungsweg",
      approachTitle: "Architektur & Baurecht",
      outcomeLabel: "Ergebnis",
      approvedTitle: "Behördlicher Erfolg",
      ctaHeading: "Haben Sie ein ähnliches Bau- oder Genehmigungsvorhaben?",
      ctaDesc: "Lassen Sie Ihr Vorhaben unverbindlich baurechtlich und architektonisch von unserem Büroinhaber prüfen.",
      ctaBook: "Erstgespräch vereinbaren →",
      backToOverviewBtn: "Zur Übersicht",
    },
    featuredProjectsSection: {
      heading: "Realisierte Bauvorhaben & Städtebau.",
      subtitlePrefix: "Entdecken Sie unsere",
      subtitleSuffix: "realisierten Referenzprojekte — vom vorhabenbezogenen B-Plan bis zum energieeffizienten Gewerbe- und Wohnungsbau.",
      viewProject: "Projekt ansehen",
      prevTitle: "Nach links bewegen",
      pauseTitle: "Auto-Scroll pausieren",
      playTitle: "Auto-Scroll starten",
      nextTitle: "Nach rechts bewegen",
      interactiveBadge: "INTERAKTIVER PRAXISVERGLEICH",
      beforeAfterHeading: "Vom Rohbau zur Vollendung: Die Vorher-Nachher-Transformation",
      beforeAfterDesc: "Erleben Sie realisierte Bauvorhaben im massiven Systemrohbau und anspruchsvollem Innenausbau. Bewegen Sie den Schieberegler interaktiv nach links und rechts.",
    },
    founderNarrative: {
      h2Start: "Der Mut zum Neuanfang: Ankunft mit null Euro",
      p1Before: "Vertraut haben mir dieses Land und seine herzlichen Menschen, als ich im Jahr 2005",
      p1Strong: "mit null Euro",
      p1After: "und meinen wenigen mitgenommenen Erinnerungsstücken aus Afghanistan am Düsseldorfer Flughafen ankam.",
      p2Before: "Mein Reisekoffer samt all meinen Fotos, Büchern und persönlichen Habseligkeiten ging auf der Reise verloren. Doch was mir niemand nehmen konnte, war mein Traum:",
      p2Em: "Architekt zu werden und durch ehrliche Arbeit Orte zu schaffen, die Menschen verbinden und schützen.",
      h3Study: "Jahre des Lernens und der Disziplin",
      p3: "Knapp zwanzig Jahre sind seitdem vergangen. Vier Jahre widmete ich mit ganzer Kraft dem Architekturstudium in Karlsruhe, gefolgt von zwei intensiven Jahren des berufsbegleitenden Masterstudiums der Stadtplanung in Stuttgart.",
      p4: "Mit über 17 Jahren praktischer Erfahrung als Architekt und Stadtplaner stehe ich heute da — dankbar, diesem Land und seinen Menschen mit jedem Entwurf, jedem Bebauungsplan und jedem Bauantrag etwas von Herzen zurückzugeben.",
      h3Trust: "Warum Architektur für mich Vertrauen bedeutet",
      p5: "Zahlreiche Bauherren, Kommunen und institutionelle Partner haben ihr Vertrauen in mich und mein Büro gesetzt. Wir durften Projekte mit Budgets von 1.000 Euro bis hin zu über 13,5 Millionen Euro erfolgreich und rechtssicher realisieren.",
      p6: "Für mich ist Architektur kein Beruf — es ist eine Berufung und ein Versprechen. Die Beziehungen, die wir zu unseren Bauherren aufbauen, sind genauso wertvoll wie die Gebäude, die wir für sie entwerfen.",
    },
    founderPortal: {
      invalidPassword: "Das eingegebene Passwort ist nicht korrekt. Bitte prüfen Sie Ihre Eingabe.",
      backToMain: "Zurück zur Studio-Hauptseite",
      vaultUnlocked: "Gründer-Tresor entsperrt",
      restrictedVault: "Geschützter Bereich",
      lockVault: "Tresor sperren",
      authBadge: "STRENG VERTRAULICHER INHABER-BEREICH",
      authTitle: "Gründer- & Management-Portal",
      authDesc: "Geschützter Dokumenten-Tresor für Dipl.-Ing. Majeed Shams mit unveröffentlichten B2B-Flyern, Partner-Profilen und direktem PDF-Generator.",
      passwordLabel: "Tresor-Passwort eingeben",
      passwordPlaceholder: "Passwort...",
      unlockButton: "Tresor öffnen →",
      configLabel: "Konfiguration: ",
      repoBadge: "VERTRAULICHE DATEIEN · INHABER-ZUGANG",
      welcomeHeading: "Willkommen, Dipl.-Ing. Majeed Shams",
      welcomeDesc: "Ihr exklusiver Dokumenten-Tresor: Verwalten und generieren Sie B2B-Flyer, Whitepaper und Präsentationen für alle Partner und Kunden on-the-fly als PDF. Keine statischen PDF-Dateilasten auf dem Server.",
      confidentialBadge: "STRENG VERTRAULICH",
      clientsUnit: "Partner",
      filesUnit: "Dokumente",
      searchPlaceholder: "Suchen nach Partner, Stadt, Schlagwort oder Dokument...",
      step1SelectClient: "1. Partner auswählen",
      step2FilesPdf: "2. Dokumente & PDF",
      clientDirectory: "Partner-Verzeichnis",
      entrySingular: "Eintrag",
      entryPlural: "Einträge",
      noMatch: "Kein Partner mit diesem Suchbegriff gefunden.",
      resetSearch: "Suche zurücksetzen",
      activeClientBadge: "AUSGEWÄHLTER PARTNER",
      filesCountUnit: "Dateien",
      availableDocs: "Verfügbare Dokumente & Druckvorlagen",
      pdfTitle: "PDF direkt generieren & drucken",
      pdfBtn: "PDF generieren",
      previewTitle: "Vorschau im Studio Viewer",
      previewBtn: "Vorschau",
      copyTitle: "Link kopieren",
      copiedText: "Kopiert",
      selectPrompt: "Wählen Sie links einen Partner aus, um die zugehörigen Dokumente anzuzeigen.",
    },
    leadMagnetModal: {
      invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
      invalidPhone: "Bitte geben Sie eine gültige Telefonnummer ein (z. B. 0176 12345678 oder +49 69 74223777).",
      fullNameValue: "Broschüren-Interessent",
      projectTypeValue: "Broschüren-Download 2026",
      closeAria: "Schließen",
      editionBadge: "Kostenlose Ausgabe 2026 · 12 Seiten",
      title: "Offizielles Architektur- & Planungs-Portfolio",
      description: "Erhalten Sie unsere vollständige 12-seitige Broschüre mit gebauten Referenzen, HOAI-Leistungsphasen 1–9, VOB-Sicherheitsleitfaden und Einblicken in Baugenehmigungen.",
      emailLabel: "E-Mail-Adresse *",
      emailPlaceholder: "ihre.adresse@unternehmen.de",
      phoneLabel: "Telefonnummer",
      phoneOptional: "(optional — für Rückfragen)",
      phonePlaceholder: "z. B. 0176 12345678",
      preparing: "Wird vorbereitet...",
      submitButton: "Broschüre kostenlos herunterladen ↗",
      gdprNote: "100% kostenlos & DSGVO-konform. Kein Spam, keine Weitergabe.",
      successTitle: "Download gestartet!",
      successDesc: "Ihre 12-seitige Shams Consult Portfolio-Broschüre wird heruntergeladen.",
      fallbackLink: "Hier klicken, falls der Download nicht startete ↗",
    },
    projectInquiry: {
      section: {
        eyebrow: "Bauen trotz höherer Zinsen",
        heading: "Möchten Sie bauen, umbauen oder neu bauen?",
        text: "Viele Bauträger stoppen gerade ihre Projekte. Wir planen zurzeit zwei Wohnprojekte in Rödermark. Gute Planung, nachhaltiges Bauen mit dem Qualitätssiegel Nachhaltiges Gebäude (QNG) und passende Förderkredite können helfen, dass sich ein Projekt trotz höherer Zinsen rechnet. Wir begleiten Sie von der ersten Idee über Planungsrecht und Baugenehmigung bis zur Fertigstellung und zum 3D-Exposé für die Vermarktung.",
        button: "Ja, ich habe Interesse",
        note: "Planungsstand der gezeigten Projekte, Änderungen vorbehalten. Förderung hängt vom Einzelfall ab.",
      },
      bar: {
        ariaLabel: "Projekt anfragen",
        question: "Möchten Sie bauen oder umbauen?",
        button: "Ja, Projekt anfragen",
        closeAria: "Hinweis schließen",
      },
      modal: {
        closeAria: "Formular schließen",
        title: "Erzählen Sie uns kurz von Ihrem Projekt",
        requiredNote: "Felder mit * sind Pflichtfelder. Alles andere können Sie frei lassen.",
        intentLabel: "Was haben Sie vor?",
        intentOptions: { neubau: "Neu bauen", umbau: "Umbauen oder sanieren", offen: "Noch offen" },
        supportLabel: "Wobei brauchen Sie Unterstützung?",
        supportHint: "Mehrere Antworten möglich",
        supportOptions: {
          idee: "Erste Idee und Machbarkeit",
          recht: "Planungsrecht und Baugenehmigung",
          planung: "Planung und Bauleitung",
          expose: "3D-Exposé und Vermarktung",
          alles: "Alles aus einer Hand",
        },
        optional: "(freiwillig)",
        nameLabel: "Name",
        phoneLabel: "Telefonnummer *",
        phonePlaceholder: "z. B. 0176 12345678",
        emailLabel: "E-Mail-Adresse *",
        emailPlaceholder: "ihre.adresse@unternehmen.de",
        messageLabel: "Nachricht",
        messageCounter: "Zeichen",
        phoneRequired: "Bitte geben Sie Ihre Telefonnummer an, damit wir Sie erreichen können.",
        emailRequired: "Bitte geben Sie Ihre E-Mail-Adresse an.",
        privacyBefore: "Wir nutzen Ihre Angaben nur, um Ihre Anfrage zu beantworten. Mehr dazu in der ",
        privacyLink: "Datenschutzerklärung",
        privacyAfter: ".",
        newTab: "(öffnet in neuem Tab)",
        submit: "Anfrage senden",
        sending: "Wird gesendet ...",
        success: "Vielen Dank, Ihre Anfrage ist bei uns angekommen. Wir melden uns bei Ihnen.",
        closeButton: "Schließen",
        errorBefore: "Das Senden hat leider nicht geklappt. Bitte versuchen Sie es noch einmal oder schreiben Sie an ",
        errorAfter: ".",
      },
    },
    legalShared: {
      modalBadge: "Rechtliche Hinweise & Transparenz",
      closeAria: "Schließen",
      closeBtn: "Schließen",
      breadcrumbHome: "Startseite",
      pageSubtitle: "Rechtliche Angaben, berufsrechtliche Grundlagen und Datenschutzhinweise von Architekturbüro Shams Consult.",
      titles: {
        impressum: "Impressum",
        datenschutz: "Datenschutzerklärung",
        barrierefreiheit: "Erklärung zur Barrierefreiheit",
        widerruf: "Widerrufsbelehrung für Verbraucher",
      },
      modalTitles: {
        impressum: "Impressum",
        datenschutz: "Datenschutzerklärung",
        barrierefreiheit: "Erklärung zur Barrierefreiheit",
        widerruf: "Widerrufsbelehrung für Verbraucher",
      },
      ddgHeading: "Angaben gemäß § 5 DDG",
      ownerLabel: "Inhaber",
      ownerRole: "Architekt & Stadtplaner · Büroinhaber",
      countryLabel: "Deutschland",
      branchOfficeLabel: "Zweigstelle",
      contactHeading: "Kontakt",
      phoneFrankfurtLabel: "Telefon Frankfurt",
      phoneRoedermarkLabel: "Telefon Rödermark",
      chamberHeading: "Berufsbezeichnung & Kammerzugehörigkeit",
      profTitleLabel: "Gesetzliche Berufsbezeichnung",
      profTitleValue: "Freier Architekt und Stadtplaner",
      profTitleAwarded: "verliehen in der Bundesrepublik Deutschland",
      competentChamberLabel: "Zuständige Kammer",
      competentChamberPageLabel: "Zuständige Aufsichtsbehörde / Kammer",
      akhMemberPrefix: "Mitgliedsnummer AKH",
      regulationsHeading: "Berufsrechtliche Regelungen",
      regulationsIntroModal: "Es gelten folgende berufsrechtliche Gesetze und Verordnungen:",
      regulationsIntroPage: "Es gelten folgende berufsrechtliche Gesetze und Satzungsregelungen:",
      regulationsInspect: "Die Regelungen sind einsehbar unter:",
      insuranceHeading: "Berufshaftpflichtversicherung",
      insuranceText: "Es besteht eine gesetzeskonforme Berufshaftpflichtversicherung für Personen-, Sach- und Vermögensschäden im gesamten Geltungsbereich der Bundesrepublik Deutschland.",
      privacy1Heading: "1. Datenschutz auf einen Blick",
      privacy1Text: "Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften (EU-DSGVO) sowie dieser Datenschutzerklärung.",
      privacy2Heading: "2. Verantwortliche Stelle",
      privacy3Heading: "3. Datenerfassung & Kontaktanfragen",
      privacy3Text: "Wenn Sie uns per E-Mail, WhatsApp oder über unsere Microsoft 365 Terminbuchung kontaktieren, werden Ihre Angaben (Name, E-Mail-Adresse, Telefonnummer, Vorhabendetails) zur Bearbeitung der Anfrage und für etwaige Folgefragen verarbeitet. Wir geben diese Daten ohne Ihre ausdrückliche Einwilligung nicht an Dritte weiter. Ausgenommen sind technische Dienstleister, die für uns arbeiten und Ihre Daten nur in unserem Auftrag verarbeiten.",
      privacy3InquiryText: "Anfrageformular: Wenn Sie uns über das Formular schreiben, verarbeiten wir Telefonnummer und E-Mail-Adresse sowie Ihre freiwilligen Angaben (Name, Vorhaben, Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, bei allgemeinen Anfragen Art. 6 Abs. 1 lit. f DSGVO. Die Angaben werden über den Maildienst unseres technischen Dienstleisters Nordible Technologies an uns übermittelt. Wir löschen sie, sobald sie für Ihre Anfrage nicht mehr gebraucht werden und keine gesetzlichen Aufbewahrungspflichten bestehen.",
      privacy4Heading: "4. Hosting & Server-Log-Dateien",
      privacy4Text: "Diese Website wird als performante Webpräsenz bei IONOS SE (Elgendorfer Str. 57, 56410 Montabaur) gehostet. Beim Aufruf der Seiten werden durch den Webserver technisch notwendige Server-Log-Files (Browsertyp, Betriebssystem, Referrer URL, Hostname, Uhrzeit, IP-Adresse) erhoben, um die Betriebssicherheit zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO).",
      privacy5Heading: "5. Cookies & Einwilligungsmanagement",
      privacy5TextModal: "Unsere Website verwendet Cookies. Technisch notwendige Cookies gewährleisten Basisfunktionen der Website. Optionale Analyse-Cookies werden ausschließlich nach Ihrer vorherigen ausdrücklichen Einwilligung (Opt-In gemäß § 25 Abs. 1 TDDDG i. V. m. Art. 6 Abs. 1 lit. a DSGVO) aktiviert.",
      privacy5TextPage: "Unsere Website verwendet Cookies. Technisch notwendige Cookies gewährleisten fundamentale Funktionen wie Seitennavigation und die Speicherung Ihrer Datenschutzauswahl. Optionale Cookies zu Analyse- und Statistikzwecken werden nur nach Ihrer ausdrücklichen Einwilligung (Opt-In gemäß § 25 Abs. 1 TDDDG i. V. m. Art. 6 Abs. 1 lit. a DSGVO) gesetzt.",
      adjustCookiesBtn: "Cookie-Einstellungen anpassen",
      privacy6Heading: "6. Webanalyse mit Google Analytics 4",
      privacy6P1: "Diese Website nutzt bei erteilter Einwilligung Funktionen des Webanalysedienstes Google Analytics 4 (Mess-ID: G-X68PRZMTEE). Anbieter ist die Google Ireland Limited („Google“), Gordon House, Barrow Street, Dublin 4, Irland.",
      privacy6P2: "Google Analytics verwendet Cookies, die eine pseudonymisierte Analyse der Benutzung der Website ermöglichen. Die IP-Anonymisierung ist in Google Analytics 4 standardmäßig aktiviert, sodass Ihre IP-Adresse von Google innerhalb der EU gekürzt wird. Die Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Die Datenübertragungen in die USA stützen sich auf die Standardvertragsklauseln der EU-Kommission sowie das EU-US Data Privacy Framework.",
      privacy6P3: "Sie können Ihre Einwilligung jederzeit über unsere Cookie-Einstellungen oder über das offizielle Google Browser-Add-on zur Deaktivierung von Google Analytics (https://tools.google.com/dlpage/gaoptout) widerrufen.",
      privacyEmbedHeading: "7. Eingebettete Inhalte und Links zu sozialen Netzwerken",
      privacyEmbedText: `Auf der Startseite können interaktive 3D-Modelle unserer Projekte ${currentProjectNames.join(" und ")} von immoshare-frankfurt.com gestartet werden. Sie werden erst nach Ihrem Klick geladen, dabei wird Ihre IP-Adresse an den Server dieser Seite übertragen. Verantwortlich ist ebenfalls das Architekturbüro Shams Consult. Die Knöpfe zum Folgen und Teilen (Instagram, Facebook, LinkedIn, WhatsApp) sind einfache Links: Erst wenn Sie darauf klicken, öffnet sich der jeweilige Anbieter und es gelten dessen Datenschutzhinweise.`,
      privacy7Heading: "8. Ihre gesetzlichen Betroffenenrechte",
      privacy7Text: "Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten (Art. 15-21 DSGVO).",
      accessibilityHeading: "Erklärung zur Barrierefreiheit",
      accessibilityP1: "Shams Consult ist bestrebt, seinen Webauftritt im Einklang mit den Bestimmungen des Behindertengleichstellungsgesetzes (BGG) sowie der Barrierefreie-Informationstechnik-Verordnung (BITV 2.0) zur Umsetzung der Richtlinie (EU) 2016/2102 barrierefrei zugänglich zu machen.",
      accessibilityP2: "Diese Website wurde unter Berücksichtigung von semantischem HTML5, skalierbaren Schriftgrößen, kontrastreichen Farbverhältnissen (WCAG 2.1 AA) und barrierefreier Tastaturnavigation gestaltet.",
      withdrawalHeading: "Widerrufsbelehrung für Verbraucher",
      withdrawalP1: "Als Verbraucher haben Sie das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.",
      withdrawalP2Prefix: "Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (",
      withdrawalP2Middle: ", E-Mail: ",
      withdrawalP2Suffix: ") mittels einer eindeutigen Erklärung über Ihren Entschluss informieren.",
    },
    mobileBarExtra: {
      pathPrefix: "Weg:",
      residential: "Privat",
      commercial: "Gewerbe",
      partners: "Partner",
    },
    projectDetailExtra: {
      partnershipLabel: "Kooperation",
      constructionBadge: "BAUAUSFÜHRUNG & FOTODOKUMENTATION",
      constructionHeading: "Vor-Ort-Einblicke & Technische Montage",
      pressBadge: "FACHBEITRAG & PRESSEBERICHT",
      readArticle: "Fachartikel lesen",
      pressArticle: "Pressebericht",
      fallbackRefTitle: "Tipps für die wirtschaftliche Umsetzung nachhaltiger Projekte",
      fallbackRefDesc: "Erfahren Sie mehr über zukunftsfähige Projektsteuerung, QNG-Zertifizierung und Fördermittel in unserem Fachmagazin.",
    },
    headerExtra: {
      selectProfileLabel: "Zielgruppe wählen (3 Wege)",
      residential: "Privat",
      commercial: "Gewerbe",
      partners: "Partner",
      languageLabel: "Sprache wählen",
    },
    footerExtra: {
      b2bLink: "B2B Bauträger & Investoren",
      comparisonsLink: "Entscheidungshilfe & Vergleiche",
      researchLink: "Frankfurt UAS · Forschung & Thesen",
      founderPortalLink: "Gründer-Portal (Intern)",
      brochurePdf: "Portfolio-Broschüre (PDF)",
    },
    researchExtra: {
      authorLabel: "Autor:",
      graduateLabel: "Absolvent / Verfasser:",
    },
    sectionAnchor: {
      copyLabel: "Direktlink zu diesem Abschnitt kopieren",
      copiedLabel: "Link kopiert!",
    },
    siteVisitsMoving: {
      cards: [
        {
          tag: "Bauherren",
          title: "Privatbau & Sanierung",
          desc: "Stadtvillen, Wohnhäuser, Aufstockung, Sanierung & anspruchsvolle Innenarchitektur.",
          cta: "Wohnprojekte ansehen",
        },
        {
          tag: "Gewerbebau",
          title: "Gewerbe & Sonderbauten",
          desc: "Bürogebäude, Gewerbehallen, Baurecht (§ 34 BauGB), Nutzungsänderungen & B-Pläne.",
          cta: "Gewerbeprojekte ansehen",
        },
        {
          tag: "B2B-Partner",
          title: "Bauträger & Fachplaner",
          desc: "HOAI LP 1–9, Ausführungs- & Detailplanung (LP 5), Ausschreibung & Bauüberwachung.",
          cta: "B2B-Partner Portal",
        },
      ],
    },
    careers: {
      backToHome: "Zurück zur Startseite",
      badge: "Karriere",
      title: "Karriere bei Shams Consult",
      intro: "Wir sind ein Architektur- und Stadtplanungsbüro mit Sitz in Frankfurt am Main und einem Planungsbüro in Rödermark. Hier finden Sie unsere aktuellen Stellenangebote.",
      jobsHeading: "Aktuelle Stellenangebote",
      locationLabel: "Ort",
      viewJobButton: "Stellenanzeige ansehen",
      germanOnlyNote: "",
      applyText: "Bewerbungen nehmen wir ausschließlich per E-Mail entgegen:",
    },
    routes: {
      homeBreadcrumb: "Start",
      homeTitle: "Shams Consult — Architekturbüro für Architektur, Stadtplanung & Projektentwicklung | Frankfurt & Rödermark",
      homeDesc: "Shams Consult — Architekturbüro für Architektur, Stadtplanung und Projektentwicklung in Frankfurt am Main & Rödermark (Rhein-Main). AKH Hessen Mitglied (Nr. 21886). 15+ Jahre Erfahrung. Jetzt Erstgespräch vereinbaren.",
      projects: {
        title: "Realisierte Projekte & Bauten — Portfolio | Shams Consult",
        desc: "Entdecken Sie unsere Referenzen: Wohnungsbau, Gewerbeimmobilien, Baugenehmigungen und Stadtplanung in Frankfurt am Main & Rhein-Main.",
        breadcrumb: "Projekte",
      },
      blog: {
        title: "Fachmagazin für Architektur & Baurecht | Shams Consult",
        desc: "Fachartikel zu Architektur, Bauordnungsrecht Hessen, HBO, nachhaltigem Bauen und Städtebau von Architekt Dipl.-Ing. Majeed Shams.",
        breadcrumb: "Magazin",
      },
      about: {
        title: "Über uns — Architekturbüro Shams Consult | Frankfurt & Rhein-Main",
        desc: "Erfahren Sie mehr über Shams Consult: Staatlich anerkanntes Planungsbüro für Architektur & Stadtplanung (AKH Hessen Nr. 21886) in Frankfurt am Main.",
        breadcrumb: "Über uns",
      },
      careers: {
        title: "Karriere & Stellenangebote | Shams Consult Frankfurt",
        desc: "Aktuelle Stellenangebote bei Shams Consult, Architektur- und Stadtplanungsbüro in Frankfurt am Main und Rödermark. Bewerbung ausschließlich per E-Mail.",
        breadcrumb: "Karriere",
      },
      founderPortal: {
        title: "Gründer-Portal — Offizielle Flyer & B2B-Unterlagen | Shams Consult",
        desc: "Geschützter Inhaber-Bereich für Dipl.-Ing. Majeed Shams. Download hochauflösender Flyer, LinkedIn-Dokumente und B2B-Kooperationsunterlagen.",
        breadcrumb: "Gründer-Portal",
      },
      founder: {
        title: "Dipl.-Ing. Majeed Shams — Architekt & Stadtplaner | Shams Consult",
        desc: "Profil von Dipl.-Ing. (FH) Majeed Shams M.Eng.: Architekt & Stadtplaner, AKH Hessen Mitglied (Nr. 21886), 15+ Jahre Planungserfahrung.",
        breadcrumb: "Gründer",
      },
      card: {
        title: "Dipl.-Ing. Majeed Shams — Digitale Visitenkarte & Kontakt (vCard) | Shams Consult",
        desc: "Digitale Visitenkarte von Dipl.-Ing. (FH) Majeed Shams M.Eng. (AKH Hessen Nr. 21886). Kontaktdaten direkt als vCard im Smartphone-Adressbuch speichern.",
        breadcrumb: "Visitenkarte",
      },
      b2b: {
        title: "B2B Bauträger & Investoren — Architektur & Stadtplanung aus einer Hand | Shams Consult",
        desc: "Spezialisierte Architektur- und Bauleitplanung für Bauträger und institutionelle Investoren in Frankfurt und Rhein-Main. BGF-Maximierung, B-Plan-Sicherheit und HOAI-Phasen 1–8 aus einer Hand.",
        breadcrumb: "Bauträger & Investoren",
      },
      research: {
        title: "Forschung, Thesen & Lehre | Shams Consult Architektur",
        desc: "Wissenschaftliche Thesen und städtebauliche Forschungsschwerpunkte von Shams Consult an der Schnittstelle von Architektur und Urbanistik.",
        breadcrumb: "Forschung",
      },
      clients: {
        title: "Auftraggeber, Partner & Referenzen | Shams Consult",
        desc: "Erfolgreiche Zusammenarbeiten mit institutionellen Bauherren, Bauträgern, Kommunen und privaten Auftraggebern in Hessen.",
        breadcrumb: "Partner",
      },
      siteVisits: {
        title: "Baustelleneinblicke & Vor-Ort-Impressionen | Shams Consult",
        desc: "Direkte Einblicke von der Baustelle: Qualitätskontrolle, VOB-konforme Bauüberwachung und Baufortschritte in Frankfurt und Rhein-Main.",
        breadcrumb: "Baustelleneinblicke",
      },
      impressum: {
        title: "Impressum & Rechtliche Angaben | Shams Consult",
        desc: "Impressum und berufsrechtliche Angaben des Architekturbüros Shams Consult in Frankfurt am Main.",
        breadcrumb: "Impressum",
      },
      datenschutz: {
        title: "Datenschutzerklärung | Shams Consult",
        desc: "Datenschutzerklärung der Shams Consult gemäß DSGVO.",
        breadcrumb: "Datenschutz",
      },
      widerruf: {
        title: "Widerrufsbelehrung | Shams Consult",
        desc: "Widerrufsbelehrung für Verbraucher gemäß Fernabsatzrecht.",
        breadcrumb: "Widerruf",
      },
      barrierefreiheit: {
        title: "Erklärung zur Barrierefreiheit | Shams Consult",
        desc: "Erklärung zur digitalen Barrierefreiheit gemäß BITV 2.0 und WCAG 2.1 AA.",
        breadcrumb: "Barrierefreiheit",
      },
      notFound: {
        title: "Seite nicht gefunden (404) | Shams Consult",
        desc: "Die angeforderte Seite konnte leider nicht gefunden werden.",
      },
    },
    seoMeta: {
      referenceLabel: "Referenz",
      locationLabel: "Standort",
      journalLabel: "Magazin",
      authorJobTitle: "Architekt & Stadtplaner · Büroinhaber & Geschäftsführer",
      caseStudyPrefix: "Fallstudie",
      ratingSuffix: "/5 Sterne von",
      comparisonsHubTitle: "Architektur-Vergleich & Entscheidungshilfe für Bauherren | Shams Consult",
      comparisonsHubDesc: "Boutique-Architekturbüro vs. Großbüro, Freier Architekt vs. Bauträger, Vollarchitektur vs. reiner Entwurf: Objektiver Leitfaden für Bauherren in Hessen.",
      comparisonsBreadcrumb: "Vergleiche",
      researchTopicTitleSuffix: "Abschlussarbeit & Forschung | Shams Consult",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      projects: "Projects",
      siteVisits: "On-Site Proof",
      akhBadge: "AKH Hessen #21886 · Frankfurt UAS",
      caseStudies: "Client Reviews",
      process: "Process",
      blog: "Magazine",
      contact: "Contact",
      bookConsultation: "Book Consultation",
      research: "Research & Teaching",
      founder: "Founder",
      aboutOffice: "About the Practice",
      careers: "Careers",
    },
    hero: {
      eyebrow: "Architecture · Urban Planning · Project Development",
      titlePart1: "The relationships we build are just as important",
      titleHighlight: "as the buildings we design.",
      subtitle:
        "For public authorities, investors & private clients across the Rhine-Main region.",
      definitionLabel: "Practice Profile · AKH Hesse No. 21886",
      definitionText:
        "State-registered architectural practice in Frankfurt & Rödermark — HOAI Phases 1–9, HBO permits, DIN 276 cost control & QNG.",
      definitionFacts: [
        { label: "Chamber", value: "AKH #21886" },
        { label: "Scope", value: "HOAI 1–9" },
        { label: "Certification", value: "QNG & KfW 297/298" },
        { label: "Region", value: "Frankfurt & Rhine-Main" },
      ],
      philosophyStatement:
        "The relationships we build are just as important as the buildings we design.",
      bookConsultation: "Book Consultation",
      viewProjects: "View Projects",
      founderName: "Dipl.-Ing. Majeed Shams",
      founderTitle: "Architect · Urban Planner",
      founderRole: "Lecturer · Founder",
      founderCompany: "Shams Consult",
      founderStoryCta: "Read Personal Story & Journey →",
      trustBadges: [
        { label: "AKH Hessen", detail: "Registered German Architect & Planner" },
        { label: "HOAI 1–9 & VOB", detail: "Statutory Honorarium & Procurement" },
        { label: "DIN 276 Cost Control", detail: "Guaranteed Financial Certainty" },
        { label: "Frankfurt UAS", detail: "Lecturer & Building Research" },
      ],
    },
    team: {
      badge: "OUR EXPERT TEAM",
      title: "Team of 16 Architecture Experts",
      description:
        "Planning and construction management team led by Dipl.-Ing. Majeed Shams.",
      expertCountBadge: "+12",
      ctaButton: "Meet Team",
    },
    metrics: {
      yearsExp: { value: "17+", label: "Years of Experience" },
      completedProjects: { value: "100+", label: "Completed Projects" },
      largestProject: { value: "€13.5M", label: "Largest Project Volume" },
      dinVob: { value: "100% DIN & VOB", label: "German Engineering & Quality Standards" },
    },
    akhRegistration: {
      badge: "AKH HESSEN · PUBLIC LAW BODY",
      title: "Registered German Architect & Urban Planner (AKH Hessen)",
      description:
        "Full building permit authority nationwide · Statutory professional indemnity insurance (§ 16 HASG).",
      statutoryNotice: "Officially registered member of the Hessian Chamber of Architects and Urban Planners (AKH #21886).",
    },
    clients: {
      badge: "Selected Clients & Partners",
      heading: "Trusted by Industry Leaders, Municipalities & Academia.",
      subtitle:
        "Institutional clients, developers, and municipalities we partner with on complex projects.",
      viewAll: "View All Clients",
      backToHome: "Back to Home",
      pageTag: "Clients & Partners",
      visitWebsite: "Visit Official Website",
      viewCaseStudy: "View Project Case Study",
      ctaHeading: "Planning a joint project or development?",
      ctaSubtitle: "Let's discuss your building project, feasibility, and statutory permitting in a confidential consultation.",
      ctaButton: "Book Consultation →",
      networkBadge: "16+ EXPERTS IN COLLABORATIVE NETWORK",
      networkTitle: "Core Practice & Extended Multi-Disciplinary Engineering Network",
      networkCount: "16+ Total Specialists",
      networkDesc:
        "Our 6-person core leadership is seamlessly augmented on complex commissions by 10+ permanently associated structural engineers, MEP consultants, certified energy auditors, and fire safety specialists — ensuring seamless full-service delivery for projects up to €13.5M.",
      disciplines: {
        structural: "Structural Engineering",
        mep: "MEP Engineering",
        energy: "Energy & Sustainability",
        fireSafety: "Fire Safety & Building Physics",
        tendering: "VOB Cost & Tendering",
        landscape: "Landscape Architecture",
      },
      siteVisitsBadge: "ON-SITE COMMITMENT & PARTNERSHIP",
      siteVisitsTitle: "Hands-On Client Consultation & Technical Building Surveys",
      siteVisitsSubtitle:
        "Hands-on site consultations and precise building surveys led personally by Dipl.-Ing. Majeed Shams.",
      siteVisit1Title: "Personal Client Dialogue & Trust",
      siteVisit1Desc:
        "Direct eye-level collaboration: in-depth understanding of your building ambitions, budget parameters, and statutory options.",
      siteVisit2Title: "Accurate Building Survey & On-Site Measurement",
      siteVisit2Desc:
        "Exact digital and manual survey of existing structures, establishing a reliable technical foundation for HOAI phases 1–4.",
      viewAllSiteVisits: "View Full On-Site Photo Documentation & Project Records",
      pressBadge: "Press Article",
    },
    services: {
      badge: "Our Services",
      title: "Architecture, Urban Planning & Project Development",
      viewAll: "View All Services",
      items: [
        {
          title: "Architecture & Structural Design",
          desc: "Functional, aesthetic, and sustainable building design across all project phases.",
        },
        {
          title: "Urban Planning & Master Zoning",
          desc: "Legally compliant zoning plans and urban strategies shaping sustainable growth.",
        },
        {
          title: "Project Development",
          desc: "Minimizing investment risk through strategic statutory planning and cost management.",
        },
        {
          title: "Permits, Zoning & Change of Use",
          desc: "Code-compliant building permits, change of use, and architectural due diligence.",
        },
      ],
    },
    process: {
      badge: "HOAI Service Phases 1–9",
      titlePart1: "Structured delivery through the",
      titlePart2: "9 HOAI phases.",
      subtitle: "From initial concept to turnkey handover under Germany's official HOAI standard.",
      steps: [
        { num: "01", name: "Inception & Briefing", desc: "Requirements analysis, site assessment & project definition", norm: "HOAI § 34" },
        { num: "02", name: "Preliminary Design", desc: "Concept sketches, statutory feasibility & initial cost estimate", norm: "DIN 276" },
        { num: "03", name: "Developed Design", desc: "Coordinated architectural schemes & detailed cost calculation", norm: "DIN 276" },
        { num: "04", name: "Statutory Approvals", desc: "Permit applications & direct negotiation with building authorities", norm: "HBO / LBO" },
        { num: "05", name: "Technical Design", desc: "Working drawings 1:50 to 1:1, structural & MEP integration", norm: "DIN / VDI" },
        { num: "06", name: "Procurement Preparation", desc: "VOB-compliant bills of quantities & tender specifications", norm: "VOB/A" },
        { num: "07", name: "Tendering & Award", desc: "Objective bid evaluation, price comparison & contractor negotiations", norm: "VOB" },
        { num: "08", name: "Site Supervision", desc: "On-site quality assurance, schedule adherence & defect control", norm: "LBO / VOB/B" },
        { num: "09", name: "Handover & Closeout", desc: "Formal commissioning, defect remediation & warranty management", norm: "BGB / VOB" },
      ],
    },
    videoGuide: {
      badge: "Video Guide · Planning Law & Approvals",
      title: "Is your construction project eligible for planning approval?",
      subtitle: "Practical insights directly from the architect & urban planner",
      description: "How to evaluate permit eligibility under § 34 BauGB or local zoning plans before buying land or filing.",
      takeaways: [
        "Preliminary zoning & building law assessment (§ 34 BauGB / B-Plan)",
        "Preliminary permit enquiry (Vorbescheid) before land purchase",
        "Accelerate building permit approvals without bureaucratic delays",
      ],
      ctaConsultation: "Book Consultation",
      ctaChannel: "Visit YouTube Channel",
      privacyNote: "Privacy Notice: Video is served in privacy-enhanced mode (youtube-nocookie.com).",
    },
    vob: {
      badge: "DE Standard",
      title: "German VOB Compliance",
      subtitle: "Construction Contract Procedures",
      guaranteeBadge: "100% Defect & Legal Protection",
      pillars: [
        {
          part: "VOB/A",
          title: "Tendering & Awarding",
          desc: "Transparent contractor pricing without hidden fees",
        },
        {
          part: "VOB/B",
          title: "Contract Execution",
          desc: "Binding milestone schedules and dispute prevention",
        },
        {
          part: "VOB/C",
          title: "Technical Standards",
          desc: "Strict DIN compliance and active defect prevention",
        },
      ],
    },
    caseStudies: {
      badge: "GOOGLE REVIEWS IN DETAIL",
      title: "5.0 Stars Google Reviews",
      subtitle: "Real client testimonials and the project stories behind each review.",
      googleRating: "5.0",
      reviewsCount: "100% Recommendation Rate",
      allReviews: "View All Reviews",
      viewCaseStudy: "Read Story",
    },
    projects: {
      badge: "Featured Projects",
      viewAll: "View All Projects",
      items: [
        {
          title: "Commercial & Office Complex",
          location: "Frankfurt am Main, Germany",
          image: "/images/architektenleistung-leistungsphasen-1-9-hoai-.jpg",
        },
        {
          title: "Residential Development",
          location: "Wiesbaden, Germany",
          image: "/images/dreist-ckiges-mehrfamilienhaus-mit-gro-en-fenstern-a8b20c.png",
        },
        {
          title: "Educational Campus",
          location: "Darmstadt, Germany",
          image: "/images/architektenleistung-leistungsphasen-1-8-hoai-.jpg",
        },
      ],
    },
    projectsPage: {
      backToHome: "Back to Home",
      badge: "PROJECT PORTFOLIO",
      title: "Selected Architecture & Urban Planning Projects.",
      subtitle: "From statutory master zoning and mixed-use commercial hubs to bespoke residential and civic developments.",
      filterAll: "All Projects",
      filterUrban: "Urban & Master Planning",
      filterResidential: "Residential",
      filterCommercial: "Commercial & Mixed-Use",
      filterEducation: "Civic & Education",
      filterSustainability: "Sustainability & QNG",
      viewDetails: "View Project Details",
      ctaTitle: "Planning a New Building Project?",
      ctaSubtitle: "Gain immediate statutory clarity and full-lifecycle HOAI architecture execution.",
      ctaButton: "Book Consultation →",
    },
    projectDetail: {
      backToProjects: "Back to Projects Overview",
      clientLabel: "Client & Project Partner",
      locationLabel: "Location",
      legalBasisLabel: "Statutory Legal Basis",
      yearLabel: "Year / Status",
      scopeLabel: "Scope of Architecture",
      highlightsTitle: "PROJECT HIGHLIGHTS",
      challengeTitle: "1. Initial Situation & Urban Planning Challenge",
      objectiveTitle: "2. Objectives & Statutory Classification",
      conceptTitle: "3. Architectural & Spatial Concept",
      outcomeTitle: "4. Result & Value for Client and Municipality",
      officialDocsTitle: "OFFICIAL STATUTORY DOCUMENTS",
      bindingNotice: "Legally binding statutes and statutory justifications according to German BauGB/LBO.",
      inquiryHeading: "Planning a Similar Development?",
      inquirySub: "Let us review statutory feasibility and urban planning potential for your site.",
      inquiryButton: "Schedule Initial Consultation →",
      allProjectsButton: "View All Projects",
    },
    research: {
      badge: "ACADEMIA & RESEARCH",
      title: "Research, Teaching & Academia",
      subtitle: "Official lectureship at Frankfurt University of Applied Sciences (Faculty 1).",
      academicRole: "Academic Lecturer & Thesis Supervisor",
      institution: "Frankfurt University of Applied Sciences",
      viewTheses: "View Research Papers & Supervised Theses →",
      backToHome: "Back to Home",
      thesesTitle: "Academic Research & Publications",
      thesesSubtitle: "Applied cutting-edge research and supervision of Master and Bachelor theses at Frankfurt University of Applied Sciences.",
      statTheses: "7+",
      statThesesLabel: "Publications & Theses",
      statFields: "5+",
      statFieldsLabel: "Research Fields",
      statPractice: "100%",
      statPracticeLabel: "Practice Transfer",
      filterAll: "All Works",
      filterPub: "Publications",
      filterMaster: "Master Theses",
      filterBachelor: "Bachelor Theses",
      topicsLabel: "Topics:",
      academicFocus: "Academic Focus:",
      downloadPdf: "View / Download PDF",
      previewCaption: "Cover page, abstract & table of contents (PDF)",
      ctaTitle: "Interested in Academic Research Cooperation?",
      ctaSubtitle: "We supervise practical research topics and thesis projects in partnership with Frankfurt UAS.",
      ctaButton: "Contact for Research Cooperation →",
      openThesesBadge: "OPEN THESIS VACANCIES",
      openThesesTitle: "Science Meets Practice: Write Your Thesis With Us",
      openThesesSubtitle: "Shams Consult has collaborated with universities for years, supervising Bachelor's and Master's theses as secondary advisor. With our current research topics, we scientifically examine urgent questions from architectural practice: climate-resilient sponge city concepts, circular construction, and affordable housing.",
      openThesesParagraph2: "Students write their thesis on real projects from our practice, gaining hands-on insight into planning, approvals, and construction oversight. Primary academic supervision is provided by your university. This fosters a true win-win: students gain practical career experience while research insights feed back into practice and public knowledge.",
      openThesesApplyHint: "Application: Please send a brief cover letter, your CV, and transcript of records by email to office@shams-consult.de (Subject: e.g. 'Thesis Application Topic 01 – Sponge City').",
      viewDetails: "View Details",
      downloadFlyerTitle: "Download PDF Flyer",
      archiveBadge: "Completed Theses & Archive",
      archiveTitle: "Academic Archive & Publications",
      supervisionLabel: "Supervision:",
      announcementBadge: "3 Open Thesis Topics (Applications Open)",
    },
    founder: {
      badge: "Practice Principal",
      name: "Dipl.-Ing. (FH) Majeed Shams M.Eng.",
      roles: "Architect · Urban Planner · Frankfurt UAS Lecturer",
      bio: "With over 17 years of experience in architectural design, statutory permitting, and municipal building authority reviews, Majeed Shams steers complex building commissions with rigorous cost control and legal certainty.",
      button: "Read More About the Founder",
      stats: [
        { title: "17+ Years", desc: "Practical Experience" },
        { title: "100+ Projects", desc: "Successfully Built" },
        { title: "Research & Teaching", desc: "Frankfurt UAS Lecturer" },
        { title: "Municipal & Private", desc: "Statutory Expert" },
      ],
    },
    about: {
      badge: "PRACTICE PROFILE & VALUES",
      title: "Architecture, Urbanism & Construction Management with Passion.",
      subtitle: "We create sustainable living environments and legally binding building permits with precision and reliability.",
      backToHome: "Back to Home",
      profileBadge: "ABOUT THE PRACTICE",
      profileTitle: "Integrated Architectural & Planning Excellence for over 17 Years",
      profileText1: "Shams Consult stands for integrated architecture, forward-thinking urban planning, and rigorous quality-controlled construction delivery. For more than 17 years, we have delivered complex projects ranging from residential buildings to retail centers and municipal zoning plans.",
      profileText2: "Our methodology combines deep statutory building law knowledge with modern design aesthetics and strict cost control under DIN 276. As a registered practice with the Hessian Chamber of Architects (AKH), we hold full building permit authority across all 16 German federal states.",
      qualificationsBadge: "QUALIFICATIONS & REGULATORY ACCREDITATIONS",
      qualificationsTitle: "Regulatory Authority & Federal Certifications",
      akhRegistrationTitle: "Chamber Registration",
      akhRegistrationDesc: "Officially registered member of the Hessian Chamber of Architects and Urban Planners (AKH #21886) for architecture and urban planning.",
      qngTitle: "QNG & Federal LCA Expert",
      qngDesc: "Listed in the official Federal Energy Efficiency Expert Registry for Life Cycle Assessment (LCA) and QNG green building certification.",
      academiaTitle: "Academia & Teaching",
      academiaDesc: "Official academic lectureship at Frankfurt University of Applied Sciences in Architecture and Urban Planning.",
      teamBadge: "OUR EXPERT TEAM",
      teamTitle: "Meet Our Team of Professionals",
      teamSubtitle: "Our practice unifies experienced architects, urban planners, civil engineers, and computational specialists for integrated project delivery.",
      siteVisitsCtaBadge: "ON-SITE PRACTICE & FIELD EVIDENCE",
      siteVisitsCtaTitle: "Genuine On-Site Presence & Field Documentation",
      siteVisitsCtaDesc:
        "View authentic photographic proof of our practice: from millimeter-precise laser building surveys to hands-on site supervision under HOAI.",
      siteVisitsCtaButton: "View Field Documentation Album →",
      founderStoryBadge: "THE FOUNDER'S PERSONAL JOURNEY",
      founderStoryTitle: "Would you like to read Majeed Shams' personal story?",
      founderStoryDesc: "From refugee to successful architect, urban planner, and university lecturer in Germany.",
      founderStoryButton: "Read Founder Biography →",
      viewResearchContributions: "View Research Contributions →",
    },
    siteVisitsPage: {
      backToHome: "Back to Home",
      badge: "FIELD VISITS",
      title: "Authentic Site Visits",
      subtitle:
        "Architecture requires true on-site presence. Explore unedited photographic records from our daily practice—from initial building surveys to HOAI site supervision.",
      proofNotice: "Unedited original field photographs from ongoing building sites and client walkthroughs.",
      viewHighRes: "View Full Resolution",
      viewAlbum: "View Album",
      closeLightbox: "Close",
      photoRecordLabel: "Photo Record",
      prev: "← Previous",
      next: "Next →",
      ctaTitle: "Planning an On-Site Project or Development?",
      ctaSubtitle:
        "We are pleased to survey your plot or building in person for accurate measurements and early zoning appraisals.",
      ctaButton: "Schedule On-Site Consultation →",
      items: [
        {
          id: "datacenter-bebra-ecology",
          image: "/images/partners/site-visits/shams-fachgespraech-rechenzentrum-bebra-artenschutz.webp",
          tag: "Data Center & Ecology",
          phase: "HOAI Phase 1–3: Sustainability & Wildlife Protection",
          title: "Data Center Bebra Consultation: Wildlife Protection & Heat Recovery",
          desc: "In-depth technical consultation at Shams Consult offices with Dipl.-Ing. Eigenbrodt (client & operator representative): Architectural detailing, greenhouse waste-heat recovery, and local wildlife conservation.",
        },
        {
          id: "residential-excavation",
          image: "/images/partners/site-visits/shams-vor-ort-aussenanlagen-bauleitung-wohnungsbau.webp",
          tag: "Residential Complex",
          phase: "HOAI Phase 8: Site Supervision & Landscape",
          title: "Site Supervision & Landscape Works for Housing Complex",
          desc: "On-site coordination of earthworks and paving for a multi-family housing development: direct technical alignment with contractors.",
        },
        {
          id: "client-dialogue",
          image: "/images/partners/site-visits/shams-vor-ort-bauherrenberatung.webp",
          tag: "On-Site Consultation",
          phase: "HOAI Phase 1",
          title: "Personal Client Dialogue & Trust Building",
          desc: "Direct eye-level dialogue during an on-site property walkthrough: reviewing building intentions and zoning potential.",
        },
        {
          id: "industrial-safety",
          image: "/images/partners/site-visits/shams-vor-ort-gewerbehalle-begutachtung-helm.webp",
          tag: "Commercial Project",
          phase: "HOAI Phase 8: Site Supervision & Structural Survey",
          title: "Commercial Facility: Technical Survey & Safety Inspection",
          desc: "Dipl.-Ing. Majeed Shams surveying industrial facility doors, structural access, and building condition with helmet and high-vis vest.",
        },
        {
          id: "building-survey",
          image: "/images/partners/site-visits/shams-vor-ort-bestandsaufnahme-messung.webp",
          tag: "Building Survey",
          phase: "HOAI Phase 1: Inception & Briefing",
          title: "Technical Building Survey & Laser Measurement",
          desc: "Accurate manual and laser measurement of room geometry and existing structures to generate reliable as-built drawings.",
        },
        {
          id: "project-strategy",
          image: "/images/partners/site-visits/shams-vor-ort-projektbesprechung-plaene.webp",
          tag: "Project Strategy",
          phase: "HOAI Phase 2 & 3: Developed Design",
          title: "Project Consultation & Plan Review",
          desc: "In-depth review of architectural and zoning drawings with clients and investors in a dedicated planning meeting.",
        },
        {
          id: "commercial-handshake",
          image: "/images/partners/site-visits/shams-vor-ort-handschlag-gewerbebau.webp",
          tag: "Commercial Project",
          phase: "HOAI Phase 1 & 8",
          title: "Trusted Handshake at Commercial Facility",
          desc: "Dipl.-Ing. Majeed Shams concluding an on-site inspection and strategic alignment outside the logistics facility.",
        },
        {
          id: "site-supervision",
          image: "/images/partners/site-visits/shams-vor-ort-baustellenbegehung-sicherheitsweste.webp",
          tag: "Site Supervision",
          phase: "HOAI Phase 8: Site Supervision & VOB",
          title: "On-Site Inspection with Safety Equipment",
          desc: "On-site quality and safety control with high-vis vest and helmet: technical inspection of facility access and storage areas.",
        },
        {
          id: "ground-measurement",
          image: "/images/partners/site-visits/shams-vor-ort-asphaltierung-hoehung-messung.webp",
          tag: "Site Works & Paving",
          phase: "HOAI Phase 8: Site Supervision",
          title: "Precision Level Inspection & Courtyard Paving Survey",
          desc: "Dipl.-Ing. Majeed Shams conducting on-site elevation and slope checks for newly asphalted access ways with the site contractor.",
        },
        {
          id: "site-coordination-residential",
          image: "/images/partners/site-visits/shams-vor-ort-baustellenkoordination-wohnungsbau.webp",
          tag: "Residential Coordination",
          phase: "HOAI Phase 8: Site Supervision",
          title: "On-Site Construction Coordination for Housing Complex",
          desc: "Direct technical coordination of construction sequencing and earthworks on-site in front of the multi-family apartment building.",
        },
        {
          id: "courtyard-inspection",
          image: "/images/partners/site-visits/shams-vor-ort-bestandsbegehung-innenhof.webp",
          tag: "Existing Building Survey",
          phase: "HOAI Phase 1–2: Site Assessment & Client Coordination",
          title: "On-Site Structural Inspection & Courtyard Consultation",
          desc: "Direct on-site inspection by Dipl.-Ing. Majeed Shams: Direct technical consultation on building structure, façade condition, and refurbishment or conversion potentials.",
        },
        {
          id: "expert-dialogue-network",
          image: "/images/partners/site-visits/shams-fachdialog-netzwerk.jpg",
          tag: "Expert Exchange & Network",
          phase: "B2B Collaboration & Project Strategy",
          title: "High-Level Technical Exchange & Strategic Network Dialogue",
          desc: "Dipl.-Ing. Majeed Shams in focused technical dialogue with project partners on progressive architectural planning and construction innovation.",
        },
      ],
    },
    blog: {
      badge: "MAGAZINE & ARTICLES",
      title: "Latest Insights in Architecture, Building Law & Urbanism",
      subtitle: "In-depth expert analyses, statutory guidelines, and practical insights from our daily planning practice.",
      viewAll: "View All Articles",
      readMore: "Read Full Article",
      allTopics: "All Topics",
      searchPlaceholder: "Search articles by keyword...",
      noResults: "No articles found matching this term.",
      resetFilters: "Reset filters",
      backToHome: "Back to Home",
      backToBlog: "Back to Magazine",
      availableArticles: "Articles available",
      authorName: "Dipl.-Ing. Majeed Shams",
      authorRole: "Practice Principal · Architect · Urban Planner · Frankfurt UAS Lecturer",
      moreArticles: "More Articles",
      relatedTopics: "Related Topics",
      ctaHeading: "Have a Question on Building Law or Planning?",
      ctaSubheading: "Let's discuss your project parameters in a structured consultation.",
      ctaButton: "Request Consultation →",
      prev: "Previous",
      next: "Next",
      pauseScroll: "Pause Scroll",
      startScroll: "Resume Scroll",
    },
    contact: {
      badge: "Expert Consultation · 100% Credited Towards Project Order",
      headlinePart1: "Start Your Project with ",
      headlineHighlight: "Clarity",
      subtitle: "Book your personal 30–60 minute architectural and planning consultation with our founder & principal. The fee of €185 (+ VAT) is 100% credited towards your project contract.",
      calendarCardTitle: "ONLINE APPOINTMENT BOOKING",
      calendarCardHeading: "Select Your Preferred Time Slot in the Calendar",
      calendarCardDesc: "Choose your preferred time slot in our Microsoft 365 calendar for a 30–60 minute direct consultation with our principal (by phone or Microsoft Teams). The consultation fee is fully credited to your subsequent project commission.",
      calendarCardButton: "Select Time Slot in Calendar →",
      calendarCardBenefits: [
        "30–60 minutes in-depth technical consultation with the practice principal",
        "Statutory planning review (Zoning / § 34 BauGB / QNG sustainability)",
        "100% credit of the fee (€185 + VAT) against your subsequent contract",
      ],
      emailCardTitle: "Email the Architecture Practice",
      emailCardDesc: "Send us your project documents, drawings, or initial questions directly by email.",
      emailCardButton: "Email office@shams-consult.de →",
      whatsappTitle: "Quick Question via WhatsApp?",
      whatsappDesc: "Message us directly with preliminary property details or photos of your building plot.",
      whatsappButton: "Start WhatsApp Chat →",
      whatsappMessage: "Hello Mr. Shams, I would like to request an initial consultation for my building project.",
      phoneCardTitle: "Direct Telephone Consultation",
      phoneCardDesc: "Call us directly during office hours at our Frankfurt or Rödermark offices.",
      liveCalendar: "Live Calendar",
      onlineStatus: "Online",
      getDirections: "Open Route in Google Maps ↗",
      mapTabLabel: "Locations",
      directPhone: "+49 69 74 223 777",
      officesTitle: "Our Practice Offices",
      officesSubtitle: "Frankfurt am Main & Rödermark",
      insuranceReassurance: "Statutory Professional Indemnity (§ 16 HASG) · Full Safety",
    },
    mobileActionBar: {
      call: "Call",
      whatsapp: "WhatsApp",
      email: "Email",
      book: "Book Consultation",
    },
    legal: {
      backToHome: "Back to Home",
      impressumTitle: "Legal Notice (Impressum)",
      datenschutzTitle: "Privacy Policy (Datenschutz)",
      barrierefreiheitTitle: "Accessibility Statement",
      widerrufTitle: "Right of Withdrawal & Model Form",
      close: "Close",
      informationProvider: "Information Pursuant to § 5 TMG / § 18 MStV",
      owner: "Principal & Owner",
      contact: "Contact Information",
      chamber: "Competent Chamber & Professional Regulations",
      insurance: "Professional Indemnity Insurance",
      responsibleAuthority: "Competent Supervisory Authority",
    },
    footer: {
      description:
        "Shams Consult is your trusted architectural practice for structural design, urban planning, and project development in the Rhine-Main region and nationwide.",
      quickLinksTitle: "Navigation",
      servicesTitle: "Services",
      contactTitle: "Contact",
      followTitle: "Networks",
      brandTagline: "Architecture · Urban Planning · Project Development",
      legalImpressum: "Legal Notice",
      legalDatenschutz: "Privacy Policy",
      legalBarrierefreiheit: "Accessibility",
      legalWiderruf: "Withdrawal",
      cookieSettings: "Cookie Settings",
      developedBy: "Developed with ❤️ in Germany by",
      rights: "All rights reserved.",
      vCardLink: "Digital Business Card (.vcf)",
    },
    notFound: {
      badge: "404 Error",
      title: "Page Not Found",
      message:
        "The page you requested does not exist or may have been moved as part of our recent website update.",
      requestedPathLabel: "Requested URL path:",
      backHome: "Back to Home",
      exploreProjects: "Explore Projects",
      aboutUs: "About Shams Consult",
      contactUs: "Contact & Consultation",
      needAssistance: "Have questions or looking for a specific project? We are happy to assist you.",
    },
    regionalLandingPage: {
      homeBreadcrumb: "Home",
      akhRegistrationBadge: "AKH Hesse No. 21886",
      experienceBadge: "17+ Years Experience",
      requestConsultation: "Request Consultation",
      callDirectly: "Call directly:",
      regionalExpertiseBadge: "Regional Expertise & Building Law",
      realReferencesBadge: "Real References",
      realizedProjectsHeading: "Realized Projects in the Regional Area",
      realizedProjectsSubtitle: "Selected construction and planning projects with concrete metrics, construction volumes, and architectural specifications.",
      viewProjectDetails: "View project details",
      structuredWorkflowBadge: "Structured Project Workflow",
      hoaiPhasesHeading: "HOAI Work Phases 1–9 in Detail",
      hoaiPhasesSubtitle: "Transparency from the initial sketch to final building acceptance. We oversee end-to-end coordination of all specialist engineers and municipal authorities.",
      deliverablesLabel: "Deliverables & Outcomes:",
      officeAvailableBadge: "Locally Accessible for You",
      addressLabel: "Address",
      phoneLabel: "Telephone Contact",
      scheduleOfficeAppointment: "Schedule Office Appointment",
      startProjectBadge: "Start Your Project",
      ctaSubtitle: "Secure expert architectural guidance, rigorous cost discipline, and streamlined building permit approvals with Dipl.-Ing. Majeed Shams.",
      districtsBadge: "Districts & Micro-Locations",
      districtsHeading: "Architecture & Permits by District in",
      districtsSubtitle: "Every quarter brings distinct regulatory hurdles — from historic conservation and social preservation to master plan mandates and infill. Select your area:",
      selectDistrictAria: "Select district",
      coveredMicroLocationsLabel: "Covered micro-locations:",
      inquireProjectButton: "Inquire Project",
      callOfficeButton: "Call:",
      architecturalFocusHeading: "Architectural Focus Areas",
      zoningRequirementsHeading: "Zoning & Statutory Requirements",
      districtActionPrompt: "Planning a project in this district? We review feasibility and planning laws in advance.",
      inquireDistrictAction: "Request Consultation",
      readyForProjectPrefix: "Ready for Your Architecture Project in",
      faqBadge: "FAQ & Planning Regulations",
      faqHeading: "Key Questions on Costs, Permits & Timeline",
      faqSubtitle: "Transparent orientation for developers and homeowners regarding HOAI fees, authority milestones, and approvals.",
      faqActionPrompt: "Have a specific question regarding your building site or project?",
      faqActionCta: "Schedule a Consultation with the Architect",
      serviceTriadBadge: "Integrated Disciplines",
      serviceTriadHeading: "Architecture, Urban Planning & Permitting from One Source",
      serviceTriadSubtitlePrefix: "We provide property owners and developers in",
      serviceTriadSubtitleSuffix: "with comprehensive planning: from urban feasibility and HBO permits to turnkey construction supervision (HOAI 1–9).",
      pillar1Tag: "01 // HOAI 1–9",
      pillar1Title: "Building Architecture",
      pillar1Subtitle: "New Builds · Retrofits · Supervision",
      pillar1Desc: "From initial concept to detailed working drawings (1:50) and on-site construction supervision. High-standard residential and commercial architecture with strict DIN 276 budget control.",
      pillar1Bullets: [
        "Bespoke design & working drawings",
        "Tenders & BoQs under VOB",
        "Daily site clerk of works (HOAI 8)",
      ],
      pillar2Tag: "02 // Urbanistik",
      pillar2Title: "Urban Planning & Zoning",
      pillar2Subtitle: "Master Planning · Infill · Districts",
      pillar2Desc: "Officially registered urban planners with AKH Hesse. We develop urban master plans, evaluate infill potentials, and draft project-based zoning plans under German BauGB.",
      pillar2Bullets: [
        "Urban feasibility studies",
        "Densification & brownfield conversion",
        "Zoning bylaws (§ 12 & § 30 BauGB)",
      ],
      pillar3Tag: "03 // Genehmigung",
      pillar3Title: "Permits & Building Law",
      pillar3Subtitle: "HBO Code · Building Dept · Variances",
      pillar3Desc: "Full unrestricted building permit filing privileges (AKH Hesse No. 21886). We prepare bulletproof applications, preliminary permit queries, and negotiate statutory variances.",
      pillar3Bullets: [
        "Legally compliant HBO applications",
        "Change-of-use permits (commercial to residential)",
        "Preliminary permit inquiries (§ 34 BauGB)",
        "Heritage & environmental clearance",
      ],
      learnMore: "Learn more",
      referencesBadge: "References & Catchment",
      referencesHeading: "Selected References across Frankfurt & Rhine-Main Region",
      referencesSubtitlePrefix: "Representative completed buildings and planning projects from our portfolio. We plan for clients in",
      referencesSubtitleSuffix: "and the wider Rhine-Main area with the same dedication and regulatory rigor.",
    },
    faqSection: {
      badge: "Frequently Asked Questions",
      heading: "Key Questions on Architectural Services, Costs & Building Permits",
      subtitle: "Authoritative answers regarding HOAI fee structures, municipal permit durations across Hesse, KfW subsidies, and workflow milestones.",
      actionPrompt: "Do you have a specific inquiry regarding your property or upcoming project?",
      actionNote: "Dipl.-Ing. Majeed Shams advises you personally on building law, costs & feasibility.",
      actionCta: "Schedule a Consultation with the Architect",
      items: [
        {
          question: "How are architectural fees calculated under the German HOAI?",
          answer: "Architectural fees in Germany are structured per official Work Phases (1 through 9) under the statutory HOAI framework. The fee calculation is based on verified net construction expenditures and the building's complexity zone (typically Zone III or IV for custom residential or commercial builds). Shams Consult provides itemized, transparent phase proposals before contract commencement.",
        },
        {
          question: "How long does a building permit procedure take in Hesse (HBO)?",
          answer: "Under simplified permit procedures (§ 65 HBO), review times across Hessian building authorities (Frankfurt, Offenbach, Wiesbaden, Darmstadt) typically take between 3 and 5 months. As state-registered architects with unlimited submission authority, we submit meticulous, verified documentation covering structural, fire safety, and civil drainage engineering to eliminate administrative delays.",
        },
        {
          question: "Does Shams Consult manage full architectural delivery from design through site supervision?",
          answer: "Yes, we direct projects holistically across all 9 HOAI phases: from site assessment and preliminary designs (Phases 1–2), detailed design and permit submission (Phases 3–4), to precision working drawings (Phase 5), contractor tendering (Phases 6–7), and rigorous daily on-site supervision through final building handover (Phases 8–9).",
        },
        {
          question: "What federal subsidies are available for KfW efficiency homes and QNG green certifications?",
          answer: "Under federal energy-efficiency programs (BEG) and KfW Climate-Friendly New Construction guidelines (KFN 297/298), developers can access low-interest loans of up to €150,000 per dwelling unit with repayment subsidies. Achieving the federal QNG (Quality Seal for Sustainable Buildings) unlocks maximum subsidy caps. We engineer these standards directly into our architectural concepts.",
        },
        {
          question: "What can I expect during an initial architectural consultation?",
          answer: "During our consultation, we review your project vision, property zoning parameters (municipal master plan or § 34 BauGB infill context), and any existing structures. You receive an initial expert appraisal regarding legal feasibility, municipal approval probability, realistic budgets, and project milestones.",
        },
        {
          question: "What is the difference between a municipal master plan (B-Plan) and § 34 BauGB infill?",
          answer: "Where an active master plan (B-Plan) exists, it strictly defines site occupancy (GRZ), floor area ratios (GFZ), eaves heights, and roof geometries. In areas without a B-Plan, Section 34 BauGB applies: new construction must blend harmoniously into the character of the immediate neighborhood. We clarify statutory zoning with local planning authorities.",
        },
        {
          question: "Do I need a licensed architect for a change of use (e.g., commercial to residential)?",
          answer: "Yes. Under German building law (HBO), a change of use (Nutzungsänderung) requires a formal building permit whenever statutory requirements such as fire safety, parking ratios, emergency egress, or acoustic standards are impacted. With unlimited filing authorization (AKH Hesse No. 21886), we prepare compliant change-of-use permit applications and coordinate swift approvals with municipal building authorities.",
        },
      ],
    },
    vCard: {
      backToHome: "Back to Home",
      showQrCode: "Show QR Code",
      pageSubtitle: "Digital Business Card",
      verified: "Verified",
      roleSubtitle: "Architect & Urban Planner · Founder & Managing Director",
      subTitleDetail: "Frankfurt am Main & Rödermark",
      chamberTitle: "Officially Licensed & Registered",
      saveButtonText: "Save Contact to Phone (.vcf)",
      saveButtonSubtext: "Opens native Apple & Google Contacts",
      downloadSuccessNotice: "Download started! Tap the downloaded file to save the contact in your address book.",
      quickActionsHeading: "QUICK ACTIONS",
      frankfurtOffice: "Frankfurt Office",
      roedermarkOffice: "Rödermark Office",
      whatsappTitle: "WhatsApp Chat",
      whatsappSubtitle: "Direct Message",
      emailTitle: "Email",
      bookConsultationTitle: "Book Consultation",
      bookConsultationSubtitle: "Free 30-min architectural consultation",
      locationsHeading: "OFFICE LOCATIONS",
      hqTitle: "Headquarters Frankfurt am Main",
      branchTitle: "Branch Office Rödermark",
      routeButton: "Directions",
      websiteText: "shams-consult.de",
      conferenceModalTag: "CONFERENCE & EVENT MODE",
      conferenceModalSubtitle: "Scan with your phone camera to instantly save contact to address book.",
      directDownloadButton: "Download vCard directly",
      closeModal: "Close",
      stickySaveText: "Save Contact",
      callButton: "Call",
      qrSectionTitle: "QR Code to Scan",
      qrSectionSubtitle: "Scan with your smartphone camera to save the contact directly to your address book.",
    },
    founderPage: {
      backToHome: "Back to Home",
      founderPortal: "Founder Portal",
      portalTooltip: "Protected Founder Portal for Collateral",
      pageSubtitle: "About the Founder",
      storyBadge: "THE FOUNDER'S STORY",
      storyTitle: "From a Dream to Reality: The Journey of Our Founder",
      storySubtitle: "Trust, dedication, and the passion to create enduring value for people and communities through architecture and urban planning.",
      founderRole: "Architect · Urban Planner · Researcher · Founder",
      academicCredentials: "Academic Credentials",
      degree1: "Dipl.-Ing. (FH) Architecture — Karlsruhe University of Applied Sciences",
      degree2: "Master of Science (M.Sc.) Urban Planning — HFT Stuttgart",
      chamberMembership: "Member of the Chamber of Architects (AKH Hessen & AKBW)",
      lecturerRole: "Lecturer for Building Construction & Architectural Design",
      gratitudeBadge: "GRATITUDE & GERMAN ENGINEERING CALLING",
      gratitudeTitle: "Germany – A Homeland of Trust, Education, and Life-Changing Opportunity",
      gratitudeQuote: "“When I arrived in Germany in 2005 with nothing but the hope for education, this society placed its unconditional trust in me. Today, my highest life’s calling is to repay that trust through honest German planning discipline, uncompromising reliability under DIN & VOB, and building enduring architectural value for people and communities.”",
      lecturerTag: "Lecturer Frankfurt UAS · Founder Shams Consult",
      pressBadge: "HISTORICAL DOCUMENTATION",
      pressTitle: "Rheinische Post Newspaper, Edition August 30, 2005",
      pressCaptionPrefix: "Historical Press Record:",
      pressCaption: "Rheinische Post, August 30, 2005 — Article documenting Majeed Shams' arrival at Düsseldorf Airport and his guiding vision: 'From nobody to somebody, to help and share experiences with everybody.'",
      consultationHeading: "Would You Like to Discuss Your Project with Majeed Shams?",
      consultationDesc: "Whether residential construction, urban master planning, or complex permit proceedings — we stand by your side with dedication and proven expertise.",
      consultationCta: "Request Consultation →",
    },
    researchTopicPage: {
      backToHub: "Back to Research Hub",
      departmentLabel: "Frankfurt UAS · Faculty 1",
      overviewLabel: "Overview:",
      caseStudyBadge: "Built Case Study",
      factsHeading: "Key Facts & Data",
      problemHeading: "Context & Problem Statement",
      objectivesHeading: "Thesis Objectives",
      researchQuestionsHeading: "Key Research Questions",
      frameworkBadge: "Framework & Mentorship",
      frameworkHeading: "Science Meets Practice: Supervision Details",
      sourcesHeading: "Key Sources & Literature",
      faqBadge: "Frequently Asked Questions",
      faqHeading: "Questions on Application & Mentorship",
      faqSubtitle: "Key answers for students of architecture, civil engineering, and urban planning.",
      ctaBadge: "Interested in this Topic?",
      ctaTitle: "Apply for this Thesis Topic",
      ctaDescription: "Send a brief cover letter, your CV, and your transcript of records directly to office@shams-consult.de.",
      trustMentor: "1:1 Faculty Mentoring",
      trustData: "Built Project Data",
      trustCredit: "Co-Supervision Recognized",
      pdfFlyerButton: "PDF Flyer",
      applyEmailButton: "Apply via Email",
      otherTopicsHeading: "Other Open Research Topics",
      mobileApplyButton: "Apply Now",
      emailGreeting: "Dear Mr. Shams,",
      emailBodyInterest: "I am writing to express my interest in the thesis topic",
      emailBodyAttachment: "Please find attached my brief cover letter, CV, and current transcript of records.",
      emailBodyMeeting: "I look forward to discussing the potential collaboration.",
      emailClosing: "Best regards,",
      faqs: [
        {
          question: "Who can apply for this thesis topic?",
          answer: "Students enrolled in Architecture, Civil Engineering, Urban Planning, or related degree programs (Bachelor's or Master's) at any recognized university or university of applied sciences.",
        },
        {
          question: "What does thesis supervision at Shams Consult look like?",
          answer: "You benefit from continuous 1:1 mentoring by Dipl.-Ing. Majeed Shams (Lecturer at Frankfurt UAS), full access to real-world built projects and permit files, and support with academic methodology, BIM, and AI analysis tools.",
        },
        {
          question: "Is external supervision recognized by my university?",
          answer: "Yes, absolutely. Primary academic evaluation remains with your university professor. Shams Consult serves as your industry practice mentor and gladly acts as official secondary examiner upon departmental agreement.",
        },
        {
          question: "When can I start and how flexible are the deadlines?",
          answer: "Start dates are flexible year-round. The timeline adapts completely to your academic schedule and examination regulations (typically 3 to 6 months).",
        },
        {
          question: "What application documents do I need to submit?",
          answer: "The process is straightforward: email a brief letter of motivation with your intended start date, your CV, and your current transcript of records to office@shams-consult.de. We will reply promptly for an informal conversation.",
        },
      ],
    },
    cookieBanner: {
      ariaLabel: "Cookie Consent",
      badge: "Privacy & Transparency",
      title: "Cookie & Privacy Settings",
      closeModal: "Close",
      description: "We use cookies and similar technologies to ensure optimal performance, provide key functionality, and analyze anonymous site traffic.",
      essentialTitle: "1. Strictly Necessary",
      alwaysActive: "Always active",
      essentialAria: "Strictly necessary (active)",
      essentialDesc: "Required for basic website functions, page navigation, security, and contact form submission.",
      analyticsTitle: "2. Google Analytics 4 (Analytics)",
      analyticsDesc: "Helps us understand how visitors interact with our practice website to continuously improve content and user experience. Data is processed anonymously.",
      lessDetails: "Fewer details",
      customizeSettings: "Customize settings",
      privacy: "Privacy Policy",
      imprint: "Legal Notice",
      saveSelection: "Save selection",
      acceptAll: "Accept all",
      acceptEssential: "Essential only",
    },
    blogExtras: {
      planningPartnership: "Planning Partnership",
      quickAnswerAria: "Quick Answer",
      quickAnswerHeading: "Quick Answer & Direct Definition",
      faqEyebrow: "Frequently Asked Questions",
      faqHeading: "Direct Answers at a Glance",
    },
    comparisonPage: {
      breadcrumbHome: "Home",
      breadcrumbCategory: "Decision Guide & Comparisons",
      quickAnswerAria: "Quick Answer",
      quickAnswerHeading: "Quick Answer",
      scheduleConsultation: "Schedule Initial Consultation",
      backToHome: "Back to Home",
      topicsLabel: "Topics:",
      keyTakeawayHeading: "Key Takeaway at a Glance",
      comparisonHeading: "How Do Both Models Compare on Cost, Permits & Supervision?",
      comparisonSubtitle: "Objective performance and structural delivery comparison based on German building standards and HOAI regulations.",
      criterionHeader: "Criterion & Context",
      coreTakeawaysBadge: "Core Takeaways",
      advantagesHeading: "Your Advantages with Shams Consult",
      faqEyebrow: "Frequently Asked Questions",
      faqHeading: "Frequently Asked Questions on Fees, Permits & Contracts",
      personalConsultationBadge: "Personal Consultation",
      ctaHeading: "Let's Benchmark Your Development in an Initial Consultation",
      ctaDescription: "Whether new construction, vertical addition, adaptive reuse, or master planning: We audit your property and demonstrate how our approach ensures financial and permit certainty.",
    },
    aboutPageExtra: {
      teamRoles: {
        principal: "Managing Principal · Architect & Urban Planner",
        architect: "Architect",
        siteSupervision: "Site Supervision & Project Management",
        conceptualDesign: "Architecture & Conceptual Design",
        visualization: "3D Visualization & Computational Modeling",
        projectArchitect: "Project Architect",
        itSystems: "Marketing & Technology",
      },
      teamCredentials: {
        majeed: "Chamber Member AKH #21886 · HsKA with Honors 2008 · HfT Stuttgart M.Eng. 2011 · Lecturer Frankfurt UAS",
        hatice: "Karlsruhe University of Applied Sciences (HsKA) with Honors 2009/10 · Master of Arts (M.A.)",
        samuel: "Bachelor of Engineering · Civil Engineering Darmstadt University of Applied Sciences",
        ronak: "Master of Arts in Architecture · Staedelschule Frankfurt am Main",
        farhad: "Bachelor of Architecture · Specialist for Digital Building Models, Renderings & BIM",
        dewi: "Master of Engineering Architecture · Darmstadt University of Applied Sciences",
        kabeer: "Bachelor in IT · Mumbai University",
      },
      statYearsExperience: "Years Experience",
      statBuiltProjects: "Built Projects",
      statLargestProject: "Largest Project",
      statMemberNumber: "Member #21886",
      ctaHeading: "Would you like to discuss your building project?",
      ctaDesc: "Book a consultation with our principal for clear statutory direction and planning safety.",
      ctaButton: "Book Consultation →",
    },
    b2bPartnersPage: {
      backToHome: "Back to Home",
      brandTag: "B2B Developers & Partners",
      heroEyebrow: "B2B PROJECT DEVELOPMENT & INVESTORS",
      heroTitleBefore: "Architecture & Master Planning",
      heroTitleHighlight: "from a Single Hand",
      heroTitleAfter: "for Developers and Investors",
      heroSubtitle: "From preliminary statutory zoning through legally impervious building permits to on-site HOAI supervision: We fuse architecture and master planning in a single hand to eradicate friction, maximize usable floor area, and streamline permitting across Frankfurt and the Rhine-Main metropolitan area.",
      badgeAkh: "Chamber Member AKH #21886",
      badgeDegrees: "Dipl.-Ing. Architecture + M.Sc. Urban Planning",
      badgeHoai: "Full HOAI Phases 1–8 Coverage",
      metrics: [
        { value: "100%", label: "Legal Certainty", sub: "Zoning & Building Code unified" },
        { value: "Ø 4–6 Mon.", label: "Time Saved", sub: "Zero coordination lag" },
        { value: "100+", label: "Delivered Projects", sub: "Residential, Commercial & Master Plans" },
        { value: "17+ Years", label: "Hands-on Experience", sub: "AKH Chamber Member #21886" },
      ],
      lifecycleSteps: [
        {
          step: "01",
          name: "Feasibility & Pre-Design",
          lp: "LP 1–2",
          desc: "Evaluation of binding zoning plans, BauGB § 34, setback codes, GFA upside, and access before land acquisition.",
        },
        {
          step: "02",
          name: "Design & Permitting",
          lp: "LP 3–4",
          desc: "Direct peer-level alignment with building authorities, heritage, and environmental agencies for prompt approvals.",
        },
        {
          step: "03",
          name: "Technical Execution Planning",
          lp: "LP 5",
          desc: "Precise 1:50 and fabrication details, cross-discipline coordination of structural, MEP, fire safety, and materials.",
        },
        {
          step: "04",
          name: "Tendering & On-Site Supervision",
          lp: "LP 6–8",
          desc: "Rigorous tendering, real-time cost control, and personal on-site presence through to client acceptance.",
        },
      ],
      flyers: [
        {
          id: "b2b",
          title: "B2B Developers & Investors",
          subtitle: "GFA Optimization & Permitting Certainty",
          format: "DIN Lang Z-Fold (6 Pages)",
          downloadUrl: "/documents/flyer-b2b-developer.html?print=true",
          accent: "from-red-600 to-rose-700",
        },
        {
          id: "casestudy",
          title: "Project Lifecycle & Build Story",
          subtitle: "From Concept and Shell Construction to Handover",
          format: "DIN Lang Z-Fold (6 Pages)",
          downloadUrl: "/documents/flyer-casestudy.html?print=true",
          accent: "from-blue-700 to-slate-900",
        },
        {
          id: "gallery",
          title: "Photo Gallery & Portfolio",
          subtitle: "Authentic Site Inspections & Regional References",
          format: "DIN Lang Z-Fold (6 Pages)",
          downloadUrl: "/documents/flyer-gallery.html?print=true",
          accent: "from-amber-700 to-zinc-900",
        },
      ],
      gallery: [
        { src: "/images/b2b/Image.jpg", title: "Modern Multi-Family Residential Architecture", desc: "Precise execution, expansive glazing, and sustainable construction." },
        { src: "/images/b2b/1.png", title: "Project Planning & Permitting", desc: "Concept sketches, zoning alignment, and layout optimization." },
        { src: "/images/b2b/2.png", title: "Structural Shell & Site Inspection", desc: "Routine on-site quality inspections where building happens." },
        { src: "/images/b2b/4.png", title: "Facades & Materiality", desc: "High-grade tactile finishes, masonry, and precast concrete." },
        { src: "/images/b2b/5.png", title: "Interior Fit-Out & Detailing", desc: "Daylit living spaces engineered for maximum usable floor area." },
        { src: "/images/b2b/6.png", title: "Completion & Final Handover", desc: "On-schedule, on-budget delivery to clients and investors." },
      ],
      advantageBadge: "THE STRATEGIC ADVANTAGE",
      advantageHeading: "Why Developers and Investors Partner with Shams Consult",
      advantages: [
        {
          title: "Maximized Floor Area",
          desc: "We optimize site coverage, floor-area ratios, and setback bylaws to maximize the commercial yield of every square meter.",
        },
        {
          title: "Zero Interface Friction",
          desc: "No more costly finger-pointing between disconnected zoning consultancies and architects. Both mindsets are unified under one responsible lead.",
        },
        {
          title: "Peer-Level Regulatory Alignment",
          desc: "Leveraging rigorous knowledge of German statutory building law, we coordinate with municipal planning authorities productively and swiftly.",
        },
      ],
      flagshipBadge: "B2B FLAGSHIP PROJECT · CRITICAL INFRASTRUCTURE & ZONING",
      flagshipTitle: "Zoning Plan No. 18.1 'Robert-Bunsen-Straße Data Center', Bebra",
      flagshipDesc: "Development of a future-proof Tier 3/4 industrial and critical infrastructure hub (>50 MW IT load) spanning 56,000 m² featuring circular greenhouse waste-heat recovery and reclaimed wastewater cooling in close partnership with F&P Immobau and the City of Bebra.",
      projectPartnerLabel: "Project Partner",
      aerialAlt: "Bebra Data Center Master Plan Aerial Map",
      siteBadge: "56,000 m² Site under German BauGB",
      specs: [
        { label: "IT Load & Redundancy", value: ">50 MW IT Load · Tier 3/4", sub: "2N redundancy, 99.99% uptime" },
        { label: "Power Grid Infrastructure", value: "110 kV / 380 kV Substation", sub: "10,000 m² on-site battery storage" },
        { label: "Circular Waste Heat", value: "20,000 m² Greenhouses", sub: "Full waste heat reuse & district heating" },
        { label: "Water Conservation", value: "Municipal Effluent Cooling", sub: "Treated water preserves drinking water" },
      ],
      viewDossier: "View Full Project Dossier",
      visitPartner: "Visit Partner F&P Immobau",
      beforeAfterBadge: "REAL-WORLD EVIDENCE IN PRECAST & FINISHES",
      beforeAfterHeading: "Architecture & Construction in Action: Interactive Before-and-After Reveal",
      beforeAfterDesc: "Experience the real transformation: Move the slider from left to right to inspect the transition from structural shell assembly to turnkey architectural completion.",
      lifecycleBadge: "TRANSPARENT PROJECT LIFECYCLE",
      lifecycleHeading: "From Greenfield Feasibility to Final Handover (HOAI LP 1–8)",
      lifecycleDesc: "We guide developers and investors reliably across every statutory milestone with candid communication and dependable on-site presence.",
      siteVisitsBadge: "ON-SITE PRESENCE & REFERENCES",
      siteVisitsHeading: "Authentic Site Inspections & Realized Architecture",
      siteVisitsDesc: "No sterile 3D concepts disconnected from reality: discover real-life build phases, structural shells, and finished landmarks across the Rhine-Main metropolitan area.",
      downloadBadge: "DOWNLOAD HUB & BROCHURES",
      downloadHeading: "Download All 3 DIN-Lang Z-Fold Flyers as High-Res PDFs",
      downloadDesc: "Compact reference dossiers for internal board reviews, investor pitches, or evaluating your upcoming development:",
      generatePdf: "Generate PDF",
      ctaBadge: "INITIAL FEASIBILITY DIALOGUE",
      ctaHeading: "Planning a Residential or Commercial Development in Rhine-Main?",
      ctaDesc: "Confer directly with Managing Principal Dipl.-Ing. Majeed Shams on feasibility, zoning parameters, and tactical next steps for your site.",
      ctaButton: "Schedule Consultation",
      mobileCall: "Call",
      mobileConsult: "Consult",
    },
    beforeAfter: {
      sliderAriaPrefix: "Before-After reveal slider for",
      swipeHint: "◂ Swipe slider ▸",
      beforeLabel: "Before",
      afterLabel: "After",
      systemComponentLabel: "Structural System:",
      projectCounterUnit: "Project",
      prevTitle: "Show previous project",
      pauseTitle: "Pause auto-advance",
      playTitle: "Start auto-advance",
      nextTitle: "Show next project",
    },
    caseStudiesSection: {
      verifiedBadge: "100% Verified Client Feedback",
      ratingLabel: "Flawless 5.0-Star Overall Rating",
      statement: "“Shams Consult stands for unyielding reliability and proven success in building approvals, master planning, and permit legalizations across Germany.”",
      verifyOnGoogle: "Verify on Google",
      gbpSubtext: "Directly on Google Business Profile",
      reviewsEyebrow: "GOOGLE REVIEWS IN DETAIL",
      reviewsHeading: "Real Google Reviews – The Stories Behind Them",
      reviewsHint: "Reviews scroll automatically. Hover over any card to pause, or use the controls below to browse.",
      verifiedReviewFallback: "Google Verified Review",
      defaultLocation: "Hesse / Germany",
      readCaseStudy: "Read Case Study",
      prevTitle: "Move left",
      pauseTitle: "Pause scroll",
      playTitle: "Start scroll",
      nextTitle: "Move right",
    },
    caseStudyDetail: {
      backToOverview: "Back to Overview",
      viewOriginalGoogle: "View Original on Google",
      trustBadge: "TRUST & REFERRALS",
      referralQuote: "“We're proud that most of our work comes from referrals.”",
      founderTitle: "Architect · Urban Planner · Founder",
      reviewerLabel: "Reviewer / Client",
      serviceAreaLabel: "Service Area",
      legalBasisLabel: "Legal Basis",
      founderResponseLabel: "Response from Founder",
      challengeLabel: "The Challenge",
      problemTitle: "The Problem",
      solutionLabel: "The Solution",
      approachTitle: "Approach Taken",
      outcomeLabel: "The Outcome",
      approvedTitle: "Approved Result",
      ctaHeading: "Do You Have a Similar Planning or Permitting Project?",
      ctaDesc: "Have your project evaluated from a regulatory and architectural standpoint by our founder & principal architect.",
      ctaBook: "Book Consultation →",
      backToOverviewBtn: "Back to Overview",
    },
    featuredProjectsSection: {
      heading: "Completed Architecture & Master Plans.",
      subtitlePrefix: "Explore our",
      subtitleSuffix: "realized reference projects — from project-based zoning statutes to energy-efficient residential and commercial hubs.",
      viewProject: "View Project",
      prevTitle: "Move left",
      pauseTitle: "Pause scroll",
      playTitle: "Start scroll",
      nextTitle: "Move right",
      interactiveBadge: "INTERACTIVE REAL-WORLD COMPARISON",
      beforeAfterHeading: "From Structural Shell to Reality: The Before & After Reveal",
      beforeAfterDesc: "Experience delivered projects featuring precision structural components and interior design. Move the slider interactively left and right.",
    },
    founderNarrative: {
      h2Start: "The Courage to Begin Anew: Arriving with Zero Euros",
      p1Before: "This country and its people placed their trust in me when I arrived at Düsseldorf Airport in 2005",
      p1Strong: "with zero euros",
      p1After: "and a few cherished memories from Afghanistan.",
      p2Before: "My travel suitcase—containing all my photos, books, and belongings—was lost on the journey. But what no one could take away was my dream:",
      p2Em: "to become an architect and dedicate my life to designing spaces that protect, inspire, and unite communities.",
      h3Study: "Years of Relentless Study and Discipline",
      p3: "Nearly twenty years have passed since that day. I dedicated four years to my architecture degree in Karlsruhe, followed by two rigorous years completing my Master of Science in Urban Planning in Stuttgart while working full-time.",
      p4: "With over 17 years of professional practice as a licensed architect and urban planner, I stand today deeply grateful to give back to this society and its people through every design, master plan, and building approval.",
      h3Trust: "Why Architecture is Founded on Trust",
      p5: "Dozens of homeowners, investors, and public municipalities have placed their confidence in me and my team. We have successfully managed developments ranging from €1,000 up to €13.5 million with unyielding precision.",
      p6: "To me, architecture is not merely a job—it is a lifelong calling. The relationships we build with our clients are just as important as the buildings we design for them.",
    },
    founderPortal: {
      invalidPassword: "The entered password is incorrect. Please check your input.",
      backToMain: "Back to Main Site",
      vaultUnlocked: "Founder Vault Unlocked",
      restrictedVault: "Restricted Vault",
      lockVault: "Lock Vault",
      authBadge: "STRICTLY CONFIDENTIAL FOUNDER ACCESS",
      authTitle: "Founder & Management Portal",
      authDesc: "Protected document vault for Dipl.-Ing. Majeed Shams with unpublished B2B collateral, client files, and on-demand PDF generation.",
      passwordLabel: "Enter Vault Password",
      passwordPlaceholder: "Password...",
      unlockButton: "Unlock Vault →",
      configLabel: "Configuration: ",
      repoBadge: "CONFIDENTIAL REPOSITORY · FOUNDER VAULT",
      welcomeHeading: "Welcome, Dipl.-Ing. Majeed Shams",
      welcomeDesc: "Your executive document vault: Access and generate B2B sales collateral, whitepapers, and presentation decks for clients on-demand as PDFs. Zero binary PDF server footprint.",
      confidentialBadge: "STRICTLY CONFIDENTIAL",
      clientsUnit: "Clients",
      filesUnit: "Files",
      searchPlaceholder: "Search by client name, location, keyword, or document...",
      step1SelectClient: "1. Select Client",
      step2FilesPdf: "2. Files & PDF",
      clientDirectory: "Client Directory",
      entrySingular: "Entry",
      entryPlural: "Entries",
      noMatch: "No client matches your search.",
      resetSearch: "Reset Search",
      activeClientBadge: "ACTIVE CLIENT",
      filesCountUnit: "Files",
      availableDocs: "Available Documents & Print Templates",
      pdfTitle: "Generate & print PDF",
      pdfBtn: "Generate PDF",
      previewTitle: "Preview in Studio Viewer",
      previewBtn: "Preview",
      copyTitle: "Copy Link",
      copiedText: "Copied",
      selectPrompt: "Select a client from the left directory to view associated documents.",
    },
    leadMagnetModal: {
      invalidEmail: "Please provide a valid email address.",
      invalidPhone: "Please provide a valid phone number (e.g. +49 176 12345678 or 069 74223777).",
      fullNameValue: "Brochure Lead",
      projectTypeValue: "Brochure Download 2026",
      closeAria: "Close",
      editionBadge: "Free 2026 Edition · 12 Pages",
      title: "Official Architecture & Planning Monograph PDF",
      description: "Download our complete 12-page monograph featuring delivered projects, HOAI phases 1–9, VOB compliance, and regional building permit insights.",
      emailLabel: "Email Address *",
      emailPlaceholder: "your.name@company.com",
      phoneLabel: "Phone Number",
      phoneOptional: "(optional)",
      phonePlaceholder: "+49 176 12345678",
      preparing: "Preparing...",
      submitButton: "Download Free Brochure PDF ↗",
      gdprNote: "100% free & GDPR compliant. No spam, never shared.",
      successTitle: "Download Started!",
      successDesc: "Your 12-page Shams Consult architectural monograph is downloading.",
      fallbackLink: "Click here if download didn't start automatically ↗",
    },
    projectInquiry: {
      section: {
        eyebrow: "Building despite higher interest rates",
        heading: "Would you like to build, convert or rebuild?",
        text: "Many developers are putting their projects on hold right now. We are currently planning two residential projects in Rödermark. Good design, sustainable construction with the Quality Seal for Sustainable Buildings (QNG) and suitable subsidised loans can help a project pay off despite higher interest rates. We support you from the first idea through planning law and the building permit to completion and the 3D exposé for marketing.",
        button: "Yes, I am interested",
        note: "Design stage of the projects shown, subject to change. Funding depends on the individual case.",
      },
      bar: {
        ariaLabel: "Enquire about a project",
        question: "Would you like to build or convert?",
        button: "Yes, enquire now",
        closeAria: "Close this note",
      },
      modal: {
        closeAria: "Close form",
        title: "Tell us briefly about your project",
        requiredNote: "Fields marked with * are required. You can leave everything else empty.",
        intentLabel: "What are you planning?",
        intentOptions: { neubau: "New build", umbau: "Conversion or refurbishment", offen: "Not decided yet" },
        supportLabel: "What do you need support with?",
        supportHint: "You can choose several",
        supportOptions: {
          idee: "First idea and feasibility",
          recht: "Planning law and building permit",
          planung: "Design and site management",
          expose: "3D exposé and marketing",
          alles: "Everything from one source",
        },
        optional: "(optional)",
        nameLabel: "Name",
        phoneLabel: "Phone number *",
        phonePlaceholder: "e.g. +49 176 12345678",
        emailLabel: "Email address *",
        emailPlaceholder: "your.name@company.com",
        messageLabel: "Message",
        messageCounter: "characters",
        phoneRequired: "Please enter your phone number so that we can reach you.",
        emailRequired: "Please enter your email address.",
        privacyBefore: "We use your details only to answer your enquiry. Read more in our ",
        privacyLink: "privacy policy",
        privacyAfter: ".",
        newTab: "(opens in a new tab)",
        submit: "Send enquiry",
        sending: "Sending ...",
        success: "Thank you, your enquiry has reached us. We will get back to you.",
        closeButton: "Close",
        errorBefore: "Sorry, sending did not work. Please try again or write to ",
        errorAfter: ".",
      },
    },
    legalShared: {
      modalBadge: "Legal Notice & Transparency",
      closeAria: "Close",
      closeBtn: "Close",
      breadcrumbHome: "Home",
      pageSubtitle: "Official statutory disclosures, professional chamber details, and data privacy policies of Shams Consult.",
      titles: {
        impressum: "Legal Notice (Impressum)",
        datenschutz: "Privacy Policy",
        barrierefreiheit: "Accessibility Statement",
        widerruf: "Statutory Right of Withdrawal",
      },
      modalTitles: {
        impressum: "Legal Notice (Impressum)",
        datenschutz: "Privacy Policy",
        barrierefreiheit: "Accessibility Statement",
        widerruf: "Right of Withdrawal (Cancellation Policy)",
      },
      ddgHeading: "Information pursuant to § 5 German Digital Services Act (DDG)",
      ownerLabel: "Managing Principal",
      ownerRole: "Architect & Urban Planner · Managing Principal",
      countryLabel: "Germany",
      branchOfficeLabel: "Branch Office",
      contactHeading: "Contact",
      phoneFrankfurtLabel: "Phone Frankfurt",
      phoneRoedermarkLabel: "Phone Rödermark",
      chamberHeading: "Professional Title & Chamber Registration",
      profTitleLabel: "Statutory Professional Title",
      profTitleValue: "Independent Architect and Urban Planner",
      profTitleAwarded: "awarded in the Federal Republic of Germany",
      competentChamberLabel: "Competent Chamber",
      competentChamberPageLabel: "Competent Supervisory Authority / Chamber",
      akhMemberPrefix: "AKH Registration Number",
      regulationsHeading: "Professional Regulations",
      regulationsIntroModal: "The practice is governed by the following German professional codes and laws:",
      regulationsIntroPage: "The practice is governed by the following German professional codes and laws:",
      regulationsInspect: "The regulations can be inspected at:",
      insuranceHeading: "Professional Indemnity Insurance",
      insuranceText: "A comprehensive statutory professional liability insurance policy covers personal injury, property damage, and financial losses throughout the Federal Republic of Germany.",
      privacy1Heading: "1. Privacy at a Glance",
      privacy1Text: "We take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with statutory data protection regulations (EU GDPR) and this Privacy Policy.",
      privacy2Heading: "2. Data Controller",
      privacy3Heading: "3. Data Collection & Direct Inquiries",
      privacy3Text: "When you contact us by email, WhatsApp, or via our Microsoft 365 calendar scheduling platform, your submitted information (name, email address, phone number, project details) is processed solely for scheduling and answering your inquiry. We do not share this data with third parties without your explicit consent. This does not apply to technical service providers who work for us and process your data solely on our instructions.",
      privacy3InquiryText: "Enquiry form: When you write to us using the form, we process your phone number and email address as well as the details you give voluntarily (name, project, message) in order to answer your enquiry. The legal basis is Art. 6 para. 1 lit. b GDPR, and for general enquiries Art. 6 para. 1 lit. f GDPR. The details are sent to us through the mail service of our technical service provider Nordible Technologies. We delete them as soon as they are no longer needed for your enquiry and no statutory retention duties apply.",
      privacy4Heading: "4. Hosting & Server Log Files",
      privacy4Text: "This website is hosted by IONOS SE (Elgendorfer Str. 57, 56410 Montabaur, Germany). When visiting our pages, the web server automatically collects technically necessary server log files (browser type, operating system, referrer URL, hostname, time of request, IP address) to guarantee operational security (Art. 6 para. 1 lit. f GDPR).",
      privacy5Heading: "5. Cookies & Consent Management",
      privacy5TextModal: "Our website uses cookies. Strictly necessary cookies ensure essential website operations. Optional analytics cookies are only activated upon your explicit prior consent (Opt-In pursuant to § 25 para. 1 TDDDG and Art. 6 para. 1 lit. a GDPR).",
      privacy5TextPage: "Our website uses cookies. Strictly necessary cookies enable core features such as page navigation and storage of your privacy choices. Optional analytics cookies are only set after your explicit consent (Opt-In pursuant to § 25 para. 1 TDDDG and Art. 6 para. 1 lit. a GDPR).",
      adjustCookiesBtn: "Adjust Cookie Settings",
      privacy6Heading: "6. Web Analytics with Google Analytics 4",
      privacy6P1: "Subject to your prior consent, this website utilizes Google Analytics 4 (Measurement ID: G-X68PRZMTEE), provided by Google Ireland Limited ('Google'), Gordon House, Barrow Street, Dublin 4, Ireland.",
      privacy6P2: "Google Analytics uses cookies enabling pseudonymized analysis of website traffic. IP anonymization is permanently activated by default in GA4, ensuring your IP address is truncated within the EU. The legal basis is your explicit consent (Art. 6 para. 1 lit. a GDPR and § 25 para. 1 TDDDG). Data transfers to the USA rely on EU Standard Contractual Clauses and the EU-US Data Privacy Framework.",
      privacy6P3: "You can revoke your consent at any time via our Cookie Settings or by installing the Google Analytics opt-out browser add-on (https://tools.google.com/dlpage/gaoptout).",
      privacyEmbedHeading: "7. Embedded Content and Social Media Links",
      privacyEmbedText: `Interactive 3D models of our projects ${currentProjectNames.join(" and ")} from immoshare-frankfurt.com can be launched on the homepage. They are only loaded after you click; your IP address is transmitted to that website's server in the process. The responsible party is likewise the Shams Consult architecture firm. The follow and share buttons (Instagram, Facebook, LinkedIn, WhatsApp) are plain links: the respective provider only opens when you click, and its privacy policy then applies.`,
      privacy7Heading: "8. Your Statutory Rights",
      privacy7Text: "You have the right at any time to obtain free information about your stored personal data, its origin and recipients, and the purpose of data processing, as well as the right to rectification, restriction, or erasure of this data (Articles 15–21 GDPR).",
      accessibilityHeading: "Accessibility Statement",
      accessibilityP1: "Shams Consult is dedicated to ensuring digital accessibility for people with disabilities, in compliance with the German Act on Equal Opportunities for Persons with Disabilities (BGG), BITV 2.0, and EU Directive 2016/2102.",
      accessibilityP2: "This web platform was designed adhering to semantic HTML5 standards, responsive scalable typography, high-contrast color ratios (WCAG 2.1 AA standards), and seamless keyboard navigation.",
      withdrawalHeading: "Statutory Right of Withdrawal for Consumers",
      withdrawalP1: "As a consumer, you have the right to withdraw from this contract within fourteen days without giving any reason. The withdrawal period is fourteen days from the date of contract conclusion.",
      withdrawalP2Prefix: "To exercise your right of withdrawal, you must notify us (",
      withdrawalP2Middle: ", Email: ",
      withdrawalP2Suffix: ") by means of a clear statement regarding your decision.",
    },
    mobileBarExtra: {
      pathPrefix: "Path:",
      residential: "Residential",
      commercial: "Commercial",
      partners: "Partners",
    },
    projectDetailExtra: {
      partnershipLabel: "Partnership",
      constructionBadge: "CONSTRUCTION & PHOTO DOCUMENTATION",
      constructionHeading: "On-Site Field Records & Technical Assembly",
      pressBadge: "RELATED ARTICLE & PRESS COVERAGE",
      readArticle: "Read Article",
      pressArticle: "Press Article",
      fallbackRefTitle: "Tips for the Cost-Effective Execution of Sustainable Projects",
      fallbackRefDesc: "Learn more about sustainable project management, QNG certification, and public funding programs.",
    },
    headerExtra: {
      selectProfileLabel: "Select Profile (3 Paths)",
      residential: "Residential",
      commercial: "Commercial",
      partners: "Partners",
      languageLabel: "Language",
    },
    footerExtra: {
      b2bLink: "B2B Developers & Investors",
      comparisonsLink: "Decision Guide & Comparisons",
      researchLink: "Frankfurt UAS · Research & Theses",
      founderPortalLink: "Founder Portal (Internal)",
      brochurePdf: "Portfolio Brochure (PDF)",
    },
    researchExtra: {
      authorLabel: "Author:",
      graduateLabel: "Author / Graduate:",
    },
    sectionAnchor: {
      copyLabel: "Copy direct link to this section",
      copiedLabel: "Link copied!",
    },
    siteVisitsMoving: {
      cards: [
        {
          tag: "Homeowners",
          title: "Private Residential",
          desc: "Villas, modern family homes, extensions, and high-end residential interiors.",
          cta: "Explore Residential",
        },
        {
          tag: "Commercial",
          title: "Business & Commercial",
          desc: "Office spaces, commercial facilities, building law & master zoning plans (§ 34 BauGB).",
          cta: "Explore Commercial",
        },
        {
          tag: "Partners & B2B",
          title: "Developers & Partners",
          desc: "HOAI LP 1–9 execution planning, site supervision, tendering & legal certainty.",
          cta: "B2B Partner Portal",
        },
      ],
    },
    careers: {
      backToHome: "Back to Homepage",
      badge: "Careers",
      title: "Careers at Shams Consult",
      intro: "We are an architecture and urban planning practice based in Frankfurt am Main, with a planning office in Rödermark. Here you will find our current job openings.",
      jobsHeading: "Current job openings",
      locationLabel: "Location",
      viewJobButton: "View job advertisement",
      germanOnlyNote: "The job advertisement is available in German.",
      applyText: "We accept applications by email only:",
    },
    routes: {
      homeBreadcrumb: "Home",
      homeTitle: "Shams Consult — Architecture, Urban Planning & Project Development | Frankfurt & Rödermark",
      homeDesc: "Shams Consult — Architectural practice for architecture, urban planning & project development in Frankfurt & Rödermark (Rhine-Main). AKH Hessen Member (No. 21886). 15+ years experience.",
      projects: {
        title: "Realized Projects & Architecture Portfolio | Shams Consult",
        desc: "Explore our architectural references: residential complexes, commercial developments, and urban master plans in Frankfurt & Rhine-Main.",
        breadcrumb: "Projects",
      },
      blog: {
        title: "Architecture Journal & Insights | Shams Consult Frankfurt",
        desc: "Expert articles on German building codes (HBO), sustainability, and urban planning by Dipl.-Ing. Majeed Shams.",
        breadcrumb: "Journal",
      },
      about: {
        title: "About the Practice — Shams Consult Architecture",
        desc: "Learn about Shams Consult: Licensed architectural practice & urban planning consultancy (AKH Hessen No. 21886) in Frankfurt am Main.",
        breadcrumb: "About Us",
      },
      careers: {
        title: "Careers & Job Openings | Shams Consult Frankfurt",
        desc: "Current job openings at Shams Consult, architecture and urban planning practice in Frankfurt am Main and Rödermark. Applications by email only.",
        breadcrumb: "Careers",
      },
      founderPortal: {
        title: "Founder Portal — Official Marketing & B2B Assets | Shams Consult",
        desc: "Restricted Founder Portal for Dipl.-Ing. Majeed Shams. Access high-resolution brochures, LinkedIn PDFs, and partnership whitepapers.",
        breadcrumb: "Founder Portal",
      },
      founder: {
        title: "Dipl.-Ing. Majeed Shams — Architect & Urban Planner",
        desc: "Professional profile of Dipl.-Ing. (FH) Majeed Shams M.Eng.: Licensed German Architect & Urban Planner, AKH Hesse Member No. 21886.",
        breadcrumb: "Founder",
      },
      card: {
        title: "Dipl.-Ing. Majeed Shams — Digital Business Card & Contact (vCard)",
        desc: "Digital business card of Dipl.-Ing. (FH) Majeed Shams M.Eng. (AKH Hesse No. 21886). Save contact details directly to your phone address book.",
        breadcrumb: "Business Card",
      },
      b2b: {
        title: "B2B Property Developers & Investors — Architecture & Master Planning | Shams Consult",
        desc: "Specialized architectural and statutory zoning services for commercial developers and investors in Frankfurt & Rhine-Main. Maximized floor area, zero interface lag, and complete HOAI phases 1–8.",
        breadcrumb: "Developers & Investors",
      },
      research: {
        title: "Research, Academic Theses & Teaching | Shams Consult",
        desc: "Scientific theses and urban planning research by Shams Consult at the intersection of architecture and urbanism.",
        breadcrumb: "Research",
      },
      clients: {
        title: "Clients, Partners & References | Shams Consult",
        desc: "Successful collaborations with institutional clients, developers, municipalities, and private builders in Germany.",
        breadcrumb: "Partners",
      },
      siteVisits: {
        title: "Site Visits & Construction Insights | Shams Consult",
        desc: "On-site construction supervision, German VOB compliance, and progress updates from projects across Rhine-Main.",
        breadcrumb: "Site Visits",
      },
      impressum: {
        title: "Legal Notice & Regulatory Details | Shams Consult",
        desc: "Impressum und berufsrechtliche Angaben des Architekturbüros Shams Consult in Frankfurt am Main.",
        breadcrumb: "Legal Notice",
      },
      datenschutz: {
        title: "Privacy Policy | Shams Consult",
        desc: "Datenschutzerklärung der Shams Consult gemäß DSGVO.",
        breadcrumb: "Privacy Policy",
      },
      widerruf: {
        title: "Right of Withdrawal | Shams Consult",
        desc: "Widerrufsbelehrung für Verbraucher gemäß Fernabsatzrecht.",
        breadcrumb: "Right of Withdrawal",
      },
      barrierefreiheit: {
        title: "Accessibility Statement | Shams Consult",
        desc: "Erklärung zur digitalen Barrierefreiheit gemäß BITV 2.0 und WCAG 2.1 AA.",
        breadcrumb: "Accessibility",
      },
      notFound: {
        title: "Page Not Found (404) | Shams Consult",
        desc: "The requested page could not be found.",
      },
    },
    seoMeta: {
      referenceLabel: "Reference",
      locationLabel: "Location",
      journalLabel: "Journal",
      authorJobTitle: "Architect & Urban Planner · Managing Director",
      caseStudyPrefix: "Case Study",
      ratingSuffix: "/5 stars from",
      comparisonsHubTitle: "Architecture Comparisons & Decision Guide for Clients | Shams Consult",
      comparisonsHubDesc: "Boutique architecture firm vs. large corporate firm, licensed architect vs. general contractor: Objective decision guide for builders in Germany.",
      comparisonsBreadcrumb: "Comparisons",
      researchTopicTitleSuffix: "Thesis Research Topic | Shams Consult",
    },
  },
};
