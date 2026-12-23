import { useState, useEffect, useCallback } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CurrentProjectSection } from "./components/CurrentProjectSection";
import { MetricsBar } from "./components/MetricsBar";
import { ServicesSection } from "./components/ServicesSection";
import { CaseStudiesSection } from "./components/CaseStudiesSection";
import { FeaturedProjectsSection } from "./components/FeaturedProjectsSection";
import { ProjectsPage } from "./components/ProjectsPage";
import { ProjectDetail } from "./components/ProjectDetail";
import { FounderPage } from "./components/FounderPage";
import { FounderPortalPage } from "./components/FounderPortalPage";
import { VCardPage } from "./components/VCardPage";
import { AboutPage } from "./components/AboutPage";
import { CareersPage } from "./components/CareersPage";
import { CaseStudyDetail } from "./components/CaseStudyDetail";
import { BlogSection } from "./components/BlogSection";
import { BlogPage } from "./components/BlogPage";
import { BlogDetail } from "./components/BlogDetail";
import { ResearchSection } from "./components/ResearchSection";
import { ResearchPage } from "./components/ResearchPage";
import { ResearchTopicPage } from "./components/ResearchTopicPage";
import { openThesesData, OpenThesisTopic } from "./lib/openTheses";
import { AkhRegistrationSection } from "./components/AkhRegistrationSection";
import { TeamSection } from "./components/TeamSection";
import { VobSection } from "./components/VobSection";
import { VideoSection } from "./components/VideoSection";
import { ClientsMovingSection } from "./components/ClientsMovingSection";
import { ClientsPage } from "./components/ClientsPage";
import { SiteVisitsMovingSection } from "./components/SiteVisitsMovingSection";
import { SiteVisitsPage } from "./components/SiteVisitsPage";
import { B2BPartnersPage } from "./components/B2BPartnersPage";
import { FaqSection } from "./components/FaqSection";
import { MobileStickyActionBar } from "./components/MobileStickyActionBar";
import { DesktopStickyActionBar } from "./components/DesktopStickyActionBar";
import { ContactSection } from "./components/ContactSection";
import { ShareBar } from "./components/ShareBar";
import { Footer } from "./components/Footer";
import { LegalModal, LegalModalType } from "./components/LegalModal";
import { LeadMagnetModal } from "./components/LeadMagnetModal";
import { ProjectInquiryModal } from "./components/ProjectInquiryModal";
import { InquiryFloatingBar } from "./components/InquiryFloatingBar";
import { LegalPage, LegalPageType } from "./components/LegalPage";
import { NotFoundPage } from "./components/NotFoundPage";
import { CookieBanner } from "./components/CookieBanner";
import { Language, content } from "./lib/i18n";
import { caseStudies, CaseStudy } from "./data/caseStudies";
import { projects, Project } from "./data/projects";
import { BlogPost, getBlogPostBySlug } from "./data/blog";
import { RegionalLandingPage } from "./components/RegionalLandingPage";
import { regionalLandingPages, RegionalLandingPageData } from "./data/regionalLandingPages";
import { ComparisonPage } from "./components/ComparisonPage";
import { comparisonTopics } from "./data/comparisons";
import { trackPageView } from "./lib/analytics";
import {
  updatePageSeo,
  getProjectSeo,
  getBlogPostSeo,
  getCaseStudySeo,
  getComparisonSeo,
  getResearchTopicSeo,
} from "./lib/seo";
import { parsePathLocale, getLocalizedPath } from "./lib/i18nRouting";

const LEGACY_PROJECT_ANCHORS: Record<string, string> = {
  "#project-dieburger-strasse-70": "project-dieburger-strasse",
  "#project-taunusstrasse-2": "project-taunus-2",
};

export function App() {
  const [language, setLanguage] = useState<Language>("de");
  const t = content[language];
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageType | null>(null);
  const [activeRegionalPage, setActiveRegionalPage] = useState<RegionalLandingPageData | null>(null);
  const [leadMessage] = useState<string>("");
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeBlogPost, setActiveBlogPost] = useState<BlogPost | null>(null);
  const [isProjectsPage, setIsProjectsPage] = useState<boolean>(false);
  const [isFounderPage, setIsFounderPage] = useState<boolean>(false);
  const [isFounderPortalPage, setIsFounderPortalPage] = useState<boolean>(false);
  const [isVCardPage, setIsVCardPage] = useState<boolean>(false);
  const [isAboutPage, setIsAboutPage] = useState<boolean>(false);
  const [isCareersPage, setIsCareersPage] = useState<boolean>(false);
  const [isClientsPage, setIsClientsPage] = useState<boolean>(false);
  const [isSiteVisitsPage, setIsSiteVisitsPage] = useState<boolean>(false);
  const [isBlogPage, setIsBlogPage] = useState<boolean>(false);
  const [isResearchPage, setIsResearchPage] = useState<boolean>(false);
  const [activeResearchTopic, setActiveResearchTopic] = useState<OpenThesisTopic | null>(null);
  const [isB2BPage, setIsB2BPage] = useState<boolean>(false);
  const [isComparisonPage, setIsComparisonPage] = useState<boolean>(false);
  const [activeComparisonTopicId, setActiveComparisonTopicId] = useState<string>("boutique-vs-grossbuero");
  const [isNotFound, setIsNotFound] = useState<boolean>(false);
  const [requestedPath, setRequestedPath] = useState<string>("");

  // Synchronize state with standard HTML5 URL paths safely handling encodings, legacy German aliases, and broken links
  const syncRoute = useCallback(() => {
    const rawPath = window.location.pathname;
    const { lang: detectedLang, cleanPath } = parsePathLocale(rawPath);
    const path = cleanPath;

    setLanguage(detectedLang);
    document.documentElement.lang = detectedLang;
    setRequestedPath(rawPath);
    trackPageView(rawPath);
    setActiveLegalPage(null);
    setActiveRegionalPage(null);
    setActiveCaseStudy(null);
    setActiveProject(null);
    setActiveBlogPost(null);
    setIsProjectsPage(false);
    setIsFounderPage(false);
    setIsFounderPortalPage(false);
    setIsVCardPage(false);
    setIsAboutPage(false);
    setIsCareersPage(false);
    setIsClientsPage(false);
    setIsSiteVisitsPage(false);
    setIsBlogPage(false);
    setIsResearchPage(false);
    setActiveResearchTopic(null);
    setIsB2BPage(false);
    setIsComparisonPage(false);
    setActiveComparisonTopicId("boutique-vs-grossbuero");
    setIsNotFound(false);

    // 0. Regional Hub-and-Spoke Landing Pages (/architektur-frankfurt, /architektur-roedermark, /architektur-dreieich, /stadtplanung-hessen)
    const regionalKey = path.replace(/^\//, "");
    if (regionalLandingPages[regionalKey]) {
      const pageData = regionalLandingPages[regionalKey];
      setActiveRegionalPage(pageData);
      setIsComparisonPage(false);
      setIsSiteVisitsPage(false);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 0.1 Comparison & Decision Guide Pages (/vergleich, /boutique-vs-grossbuero, /architekt-oder-bautraeger, /vollarchitektur-vs-entwurf)
    if (
      path === "/vergleich" ||
      path === "/vergleiche" ||
      path === "/comparison" ||
      path === "/comparisons" ||
      path.startsWith("/vergleich/") ||
      path === "/boutique-vs-grossbuero" ||
      path === "/architekt-oder-bautraeger" ||
      path === "/architekt-vs-bautraeger" ||
      path === "/vollarchitektur-vs-entwurf" ||
      path === "/vollarchitektur-vs-reiner-entwurf"
    ) {
      let topicId = "boutique-vs-grossbuero";
      if (path.includes("bautraeger")) topicId = "architekt-vs-bautraeger";
      else if (path.includes("entwurf")) topicId = "vollarchitektur-vs-reiner-entwurf";
      else if (path.startsWith("/vergleich/")) {
        const sub = path.replace(/^\/vergleich\//, "").trim();
        if (sub) topicId = sub;
      }
      setIsComparisonPage(true);
      setActiveComparisonTopicId(topicId);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      setActiveRegionalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 0.2 B2B Bauträger, Investoren & FCN Kundentag
    if (
      path === "/bautraeger-investoren" ||
      path === "/bautraeger" ||
      path === "/bauträger" ||
      path === "/investoren" ||
      path === "/investors" ||
      path === "/b2b" ||
      path === "/developers" ||
      path === "/developers-investors" ||
      path === "/b2b-partner"
    ) {
      setIsB2BPage(true);
      setIsComparisonPage(false);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      setActiveRegionalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 1. Site visits / Album / Baustelleneinblicke
    if (
      path === "/site-visits" ||
      path === "/album" ||
      path === "/einblicke" ||
      path === "/vor-ort" ||
      path === "/baustellen"
    ) {
      setIsSiteVisitsPage(true);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 2. Clients / Partner / Referenzen
    if (
      path === "/clients" ||
      path === "/kunden" ||
      path === "/partners" ||
      path === "/partner" ||
      path === "/referenzen" ||
      path === "/auftraggeber"
    ) {
      setIsClientsPage(true);
      setIsSiteVisitsPage(false);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 2.9 Dedicated Open Thesis Topic (/forschung/schwammstadt, /forschung/cradle-to-cradle, /forschung/gebaeudetyp-e)
    const researchTopicMatch = path.match(/^\/(?:forschung|research)\/([a-z0-9-]+)$/);
    if (researchTopicMatch) {
      const slug = researchTopicMatch[1];
      const foundTopic =
        openThesesData[detectedLang]?.find((t) => t.slug === slug || t.id === slug) ||
        openThesesData.de.find((t) => t.slug === slug || t.id === slug);
      if (foundTopic) {
        setActiveResearchTopic(foundTopic);
        setIsResearchPage(true);
        setIsAboutPage(false);
        setIsFounderPage(false);
        setIsProjectsPage(false);
        setIsClientsPage(false);
        setIsBlogPage(false);
        setIsNotFound(false);
        setActiveProject(null);
        setActiveCaseStudy(null);
        setActiveBlogPost(null);
        setActiveLegalPage(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 3. Research / Forschung & Lehre
    if (
      path === "/research" ||
      path === "/forschung" ||
      path === "/lehre" ||
      path === "/thesen" ||
      path === "/publikationen"
    ) {
      setIsResearchPage(true);
      setActiveResearchTopic(null);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 3b. Careers / Job Advertisements (/karriere)
    if (path === "/karriere") {
      setIsCareersPage(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 4. About / Team / Über uns / Büro
    if (
      path === "/about" ||
      path === "/team" ||
      path === "/über-uns" ||
      path === "/ueber-uns" ||
      path === "/uber-uns" ||
      path === "/wir-ueber-uns" ||
      path === "/buero" ||
      path === "/büro" ||
      path === "/profil" ||
      path === "/agentur"
    ) {
      setIsAboutPage(true);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 5. Founder / Inhaber / Vita
    if (
      path === "/founder" ||
      path === "/gruender" ||
      path === "/gründer" ||
      path === "/inhaber" ||
      path === "/vita" ||
      path === "/architekt"
    ) {
      setIsFounderPage(true);
      setIsFounderPortalPage(false);
    setActiveResearchTopic(null);
      setIsAboutPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 5b. Founder Portal / Locked Flyers (/founder-portal, /gruender-portal, /portal, /intern, /flyers)
    if (
      path === "/founder-portal" ||
      path === "/gruender-portal" ||
      path === "/portal" ||
      path === "/intern" ||
      path === "/flyers" ||
      path === "/flyer"
    ) {
      setIsFounderPortalPage(true);
      setIsFounderPage(false);
      setIsAboutPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 5c. Digital Business Card & vCard (/card, /vcard, /visitenkarte, /kontaktkarte, /contact-card)
    if (
      path === "/card" ||
      path === "/vcard" ||
      path === "/visitenkarte" ||
      path === "/kontaktkarte" ||
      path === "/contact-card"
    ) {
      setIsVCardPage(true);
      setIsFounderPortalPage(false);
    setActiveResearchTopic(null);
      setIsFounderPage(false);
      setIsAboutPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsComparisonPage(false);
      setIsB2BPage(false);
      setIsSiteVisitsPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      setActiveRegionalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 6. Projects Overview
    if (
      path === "/projects" ||
      path === "/projekte" ||
      path === "/portfolio" ||
      path === "/bauten" ||
      path === "/arbeiten"
    ) {
      setIsProjectsPage(true);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsClientsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 7. Blog Overview
    if (
      path === "/blog" ||
      path === "/magazin" ||
      path === "/news" ||
      path === "/aktuelles" ||
      path === "/artikel" ||
      path === "/beitraege"
    ) {
      setIsBlogPage(true);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      setActiveLegalPage(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 8. Blog Detail
    if (
      path.startsWith("/blog/") ||
      path.startsWith("/magazin/") ||
      path.startsWith("/news/") ||
      path.startsWith("/artikel/")
    ) {
      const slug = path.replace(/^\/(blog|magazin|news|artikel)\//, "").replace(/\/$/, "");
      const found = getBlogPostBySlug(slug);
      if (found) {
        setActiveBlogPost(found);
        setIsBlogPage(false);
        setIsProjectsPage(false);
        setIsAboutPage(false);
        setIsFounderPage(false);
        setIsClientsPage(false);
        setIsResearchPage(false);
        setIsNotFound(false);
        setActiveCaseStudy(null);
        setActiveProject(null);
        setActiveLegalPage(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 9. Project Detail
    if (
      path.startsWith("/project/") ||
      path.startsWith("/projekt/") ||
      path.startsWith("/projekte/")
    ) {
      const id = path.replace(/^\/(project|projekt|projekte)\//, "").replace(/\/$/, "");
      const found = projects.find((p) => p.id === id || p.slug === id);
      if (found) {
        setActiveProject(found);
        setIsProjectsPage(false);
        setIsAboutPage(false);
        setIsFounderPage(false);
        setIsClientsPage(false);
        setIsBlogPage(false);
        setIsResearchPage(false);
        setIsNotFound(false);
        setActiveCaseStudy(null);
        setActiveBlogPost(null);
        setActiveLegalPage(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 10. Case Study Detail
    if (
      path.startsWith("/case-study/") ||
      path.startsWith("/fallstudie/") ||
      path.startsWith("/referenz/")
    ) {
      const id = path.replace(/^\/(case-study|fallstudie|referenz)\//, "").replace(/\/$/, "");
      const found = caseStudies.find((c) => c.id === id);
      if (found) {
        setActiveCaseStudy(found);
        setIsProjectsPage(false);
        setIsAboutPage(false);
        setIsFounderPage(false);
        setIsClientsPage(false);
        setIsBlogPage(false);
        setIsResearchPage(false);
        setIsNotFound(false);
        setActiveProject(null);
        setActiveBlogPost(null);
        setActiveLegalPage(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // 11. Legal Pages
    if (path === "/impressum" || path === "/imprint") {
      setActiveLegalPage("impressum");
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (
      path === "/datenschutz" ||
      path === "/privacy" ||
      path === "/datenschutzerklaerung" ||
      path === "/datenschutzerklärung"
    ) {
      setActiveLegalPage("datenschutz");
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (path === "/barrierefreiheit" || path === "/accessibility") {
      setActiveLegalPage("barrierefreiheit");
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (path === "/widerruf" || path === "/widerrufsbelehrung") {
      setActiveLegalPage("widerruf");
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveCaseStudy(null);
      setActiveBlogPost(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // 12. Direct Home Shortcuts & Scroll Targets
    if (path === "/kontakt" || path === "/contact" || path === "/beratung" || path === "/termin") {
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveBlogPost(null);
      setActiveCaseStudy(null);
      setActiveLegalPage(null);
      setTimeout(() => {
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }

    if (path === "/services" || path === "/leistungen" || path === "/hoai") {
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveBlogPost(null);
      setActiveCaseStudy(null);
      setActiveLegalPage(null);
      setTimeout(() => {
        const el = document.getElementById("services");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }

    // 13. Default Home view
    if (path === "" || path === "/" || path === "/home" || path === "/index.html" || path === "/start") {
      setIsComparisonPage(false);
      setIsAboutPage(false);
      setIsFounderPage(false);
      setIsFounderPortalPage(false);
    setActiveResearchTopic(null);
      setIsVCardPage(false);
      setIsProjectsPage(false);
      setIsClientsPage(false);
      setIsSiteVisitsPage(false);
      setIsBlogPage(false);
      setIsResearchPage(false);
      setIsNotFound(false);
      setActiveProject(null);
      setActiveBlogPost(null);
      setActiveCaseStudy(null);
      setActiveLegalPage(null);
      if (window.location.hash) {
        const hashId = LEGACY_PROJECT_ANCHORS[window.location.hash] ?? window.location.hash.replace(/^#/, "");
        setTimeout(() => {
          const el = document.getElementById(hashId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
      return;
    }

    // 14. Unknown Path -> Graceful 404
    setIsNotFound(true);
    setIsComparisonPage(false);
    setIsAboutPage(false);
    setIsFounderPage(false);
    setIsFounderPortalPage(false);
    setActiveResearchTopic(null);
    setIsVCardPage(false);
    setIsProjectsPage(false);
    setIsClientsPage(false);
    setIsSiteVisitsPage(false);
    setIsBlogPage(false);
    setIsResearchPage(false);
    setActiveProject(null);
    setActiveBlogPost(null);
    setActiveCaseStudy(null);
    setActiveLegalPage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    syncRoute();
    window.addEventListener("popstate", syncRoute);
    const handleHashChange = () => {
      if (window.location.hash) {
        const hashId = LEGACY_PROJECT_ANCHORS[window.location.hash] ?? window.location.hash.replace(/^#/, "");
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [syncRoute]);

  // Dynamic SEO meta tags and JSON-LD schema update on route or language change
  useEffect(() => {
    if (activeRegionalPage) {
      const regCity = activeRegionalPage.office.city[language] ?? activeRegionalPage.office.city.de;
      const graph: Record<string, unknown>[] = [
        {
          "@type": ["LocalBusiness", "ProfessionalService", "ArchitecturalService"],
          name: `Shams Consult — ${activeRegionalPage.h1[language] ?? activeRegionalPage.h1.de}`,
          description: activeRegionalPage.metaDescription[language] ?? activeRegionalPage.metaDescription.de,
          url: `https://shams-consult.de${activeRegionalPage.path}`,
          telephone: activeRegionalPage.office.phoneHref.replace("tel:", ""),
          address: {
            "@type": "PostalAddress",
            streetAddress: activeRegionalPage.office.street,
            addressLocality: regCity.replace(/^\d+\s*/, "").replace(/\(.*?\)/, "").trim(),
            postalCode: regCity.match(/\d{5}/)?.[0] || "60596",
            addressCountry: "DE",
          },
        },
      ];

      if (activeRegionalPage.faqs && activeRegionalPage.faqs.length > 0) {
        graph.push({
          "@type": "FAQPage",
          mainEntity: activeRegionalPage.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question[language] ?? faq.question.de,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer[language] ?? faq.answer.de,
            },
          })),
        });
      }

      const regCanonicalPath = activeRegionalPage.slug === "stadtplanung-hessen" ? "/stadtplanung" : activeRegionalPage.path;
      updatePageSeo({
        title: activeRegionalPage.metaTitle[language] ?? activeRegionalPage.metaTitle.de,
        description: activeRegionalPage.metaDescription[language] ?? activeRegionalPage.metaDescription.de,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath(regCanonicalPath, language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: activeRegionalPage.eyebrow[language] ?? activeRegionalPage.eyebrow.de, item: getLocalizedPath(regCanonicalPath, language) },
        ],
        alternateLanguages: [
          { lang: "de", href: `https://shams-consult.de${regCanonicalPath}` },
          { lang: "en", href: `https://shams-consult.de/en${regCanonicalPath}` },
          { lang: "x-default", href: `https://shams-consult.de${regCanonicalPath}` },
        ],
        customJsonLd: {
          "@context": "https://schema.org",
          "@graph": graph,
        },
      });
    } else if (activeProject) {
      updatePageSeo(getProjectSeo(activeProject, language));
    } else if (activeBlogPost) {
      updatePageSeo(getBlogPostSeo(activeBlogPost, language));
    } else if (activeCaseStudy) {
      updatePageSeo(getCaseStudySeo(activeCaseStudy, language));
    } else if (isProjectsPage) {
      updatePageSeo({
        title: t.routes.projects.title,
        description: t.routes.projects.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/projects", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.projects.breadcrumb, item: getLocalizedPath("/projects", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/projects" },
          { lang: "en", href: "https://shams-consult.de/en/projects" },
          { lang: "x-default", href: "https://shams-consult.de/projects" },
        ],
      });
    } else if (isBlogPage) {
      updatePageSeo({
        title: t.routes.blog.title,
        description: t.routes.blog.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/blog", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.blog.breadcrumb, item: getLocalizedPath("/blog", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/blog" },
          { lang: "en", href: "https://shams-consult.de/en/blog" },
          { lang: "x-default", href: "https://shams-consult.de/blog" },
        ],
      });
    } else if (isCareersPage) {
      updatePageSeo({
        title: t.routes.careers.title,
        description: t.routes.careers.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/karriere", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.careers.breadcrumb, item: getLocalizedPath("/karriere", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/karriere" },
          { lang: "en", href: "https://shams-consult.de/en/karriere" },
          { lang: "x-default", href: "https://shams-consult.de/karriere" },
        ],
      });
    } else if (isAboutPage) {
      updatePageSeo({
        title: t.routes.about.title,
        description: t.routes.about.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/about", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.about.breadcrumb, item: getLocalizedPath("/about", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/about" },
          { lang: "en", href: "https://shams-consult.de/en/about" },
          { lang: "x-default", href: "https://shams-consult.de/about" },
        ],
      });
    } else if (isFounderPortalPage) {
      updatePageSeo({
        title: t.routes.founderPortal.title,
        description: t.routes.founderPortal.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/founder-portal", language)}`,
        noIndex: true,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.founderPortal.breadcrumb, item: getLocalizedPath("/founder-portal", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/founder-portal" },
          { lang: "en", href: "https://shams-consult.de/en/founder-portal" },
          { lang: "x-default", href: "https://shams-consult.de/founder-portal" },
        ],
      });
    } else if (isFounderPage) {
      updatePageSeo({
        title: t.routes.founder.title,
        description: t.routes.founder.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/founder", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.founder.breadcrumb, item: getLocalizedPath("/founder", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/founder" },
          { lang: "en", href: "https://shams-consult.de/en/founder" },
          { lang: "x-default", href: "https://shams-consult.de/founder" },
        ],
      });
    } else if (isVCardPage) {
      updatePageSeo({
        title: t.routes.card.title,
        description: t.routes.card.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/card", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.card.breadcrumb, item: getLocalizedPath("/card", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/card" },
          { lang: "en", href: "https://shams-consult.de/en/card" },
          { lang: "x-default", href: "https://shams-consult.de/card" },
        ],
      });
    } else if (isB2BPage) {
      updatePageSeo({
        title: t.routes.b2b.title,
        description: t.routes.b2b.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/bautraeger-investoren", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          {
            name: t.routes.b2b.breadcrumb,
            item: getLocalizedPath("/bautraeger-investoren", language),
          },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/bautraeger-investoren" },
          { lang: "en", href: "https://shams-consult.de/en/bautraeger-investoren" },
          { lang: "x-default", href: "https://shams-consult.de/bautraeger-investoren" },
        ],
      });
    } else if (isResearchPage && activeResearchTopic) {
      updatePageSeo(getResearchTopicSeo(activeResearchTopic, language, t.researchTopicPage));
    } else if (isResearchPage) {
      updatePageSeo({
        title: t.routes.research.title,
        description: t.routes.research.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/research", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.research.breadcrumb, item: getLocalizedPath("/research", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/research" },
          { lang: "en", href: "https://shams-consult.de/en/research" },
          { lang: "x-default", href: "https://shams-consult.de/research" },
        ],
      });
    } else if (isClientsPage) {
      updatePageSeo({
        title: t.routes.clients.title,
        description: t.routes.clients.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/clients", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.clients.breadcrumb, item: getLocalizedPath("/clients", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/clients" },
          { lang: "en", href: "https://shams-consult.de/en/clients" },
          { lang: "x-default", href: "https://shams-consult.de/clients" },
        ],
      });
    } else if (isSiteVisitsPage) {
      updatePageSeo({
        title: t.routes.siteVisits.title,
        description: t.routes.siteVisits.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/site-visits", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.siteVisits.breadcrumb, item: getLocalizedPath("/site-visits", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/site-visits" },
          { lang: "en", href: "https://shams-consult.de/en/site-visits" },
          { lang: "x-default", href: "https://shams-consult.de/site-visits" },
        ],
      });
    } else if (activeLegalPage === "impressum") {
      updatePageSeo({
        title: t.routes.impressum.title,
        description: t.routes.impressum.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/impressum", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.impressum.breadcrumb, item: getLocalizedPath("/impressum", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/impressum" },
          { lang: "en", href: "https://shams-consult.de/en/impressum" },
          { lang: "x-default", href: "https://shams-consult.de/impressum" },
        ],
      });
    } else if (activeLegalPage === "datenschutz") {
      updatePageSeo({
        title: t.routes.datenschutz.title,
        description: t.routes.datenschutz.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/datenschutz", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.datenschutz.breadcrumb, item: getLocalizedPath("/datenschutz", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/datenschutz" },
          { lang: "en", href: "https://shams-consult.de/en/datenschutz" },
          { lang: "x-default", href: "https://shams-consult.de/datenschutz" },
        ],
      });
    } else if (activeLegalPage === "widerruf") {
      updatePageSeo({
        title: t.routes.widerruf.title,
        description: t.routes.widerruf.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/widerruf", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.widerruf.breadcrumb, item: getLocalizedPath("/widerruf", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/widerruf" },
          { lang: "en", href: "https://shams-consult.de/en/widerruf" },
          { lang: "x-default", href: "https://shams-consult.de/widerruf" },
        ],
      });
    } else if (activeLegalPage === "barrierefreiheit") {
      updatePageSeo({
        title: t.routes.barrierefreiheit.title,
        description: t.routes.barrierefreiheit.desc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/barrierefreiheit", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
          { name: t.routes.barrierefreiheit.breadcrumb, item: getLocalizedPath("/barrierefreiheit", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/barrierefreiheit" },
          { lang: "en", href: "https://shams-consult.de/en/barrierefreiheit" },
          { lang: "x-default", href: "https://shams-consult.de/barrierefreiheit" },
        ],
      });
    } else if (isComparisonPage) {
      const cleanComparePath = window.location.pathname.replace(/^\/(en|de)(?=\/|$)/, "") || "/";
      const isHubRoot =
        cleanComparePath === "/vergleich" ||
        cleanComparePath === "/vergleiche" ||
        cleanComparePath === "/comparison" ||
        cleanComparePath === "/comparisons";
      const topic =
        comparisonTopics.find((t) => t.id === activeComparisonTopicId || t.slug === activeComparisonTopicId) ||
        comparisonTopics[0];
      updatePageSeo(getComparisonSeo(topic, language, isHubRoot));
    } else if (isNotFound) {
      updatePageSeo({
        title: t.routes.notFound.title,
        description: t.routes.notFound.desc,
        canonicalUrl: `https://shams-consult.de${requestedPath}`,
        noIndex: true,
      });
    } else {
      updatePageSeo({
        title: t.routes.homeTitle,
        description: t.routes.homeDesc,
        canonicalUrl: `https://shams-consult.de${getLocalizedPath("/", language)}`,
        breadcrumbs: [
          { name: t.routes.homeBreadcrumb, item: getLocalizedPath("/", language) },
        ],
        alternateLanguages: [
          { lang: "de", href: "https://shams-consult.de/" },
          { lang: "en", href: "https://shams-consult.de/en" },
          { lang: "x-default", href: "https://shams-consult.de/" },
        ],
        customJsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faqSection.items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        },
      });
    }
  }, [
    language,
    requestedPath,
    activeProject,
    activeBlogPost,
    activeCaseStudy,
    isProjectsPage,
    isBlogPage,
    isAboutPage,
    isCareersPage,
    isFounderPage,
    isFounderPortalPage,
    isVCardPage,
    isResearchPage,
    activeResearchTopic,
    isB2BPage,
    isClientsPage,
    isSiteVisitsPage,
    isComparisonPage,
    activeComparisonTopicId,
    activeRegionalPage,
    activeLegalPage,
    isNotFound,
    t.faqSection.items,
    t.researchTopicPage,
  ]);

  const navigateTo = (path: string) => {
    const localizedTarget = getLocalizedPath(path, language);
    const [targetPathname, targetHash] = localizedTarget.split("#");
    const currentPathname = window.location.pathname;

    if (targetHash) {
      if (currentPathname !== targetPathname.split("?")[0]) {
        window.history.pushState(null, "", localizedTarget);
        syncRoute();
      } else {
        window.history.pushState(null, "", `#${targetHash}`);
      }
      setTimeout(() => {
        const el = document.getElementById(targetHash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }

    const currentFull = window.location.pathname + window.location.search;
    if (currentFull !== localizedTarget) {
      window.history.pushState(null, "", localizedTarget);
      syncRoute();
      window.dispatchEvent(new Event("routechange"));
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLanguageChange = (newLang: Language) => {
    if (newLang === language) return;
    const currentPath = window.location.pathname + window.location.search + window.location.hash;
    const targetPath = getLocalizedPath(currentPath, newLang);
    window.history.pushState(null, "", targetPath);
    syncRoute();
  };

  const handleSelectCaseStudy = (cs: CaseStudy) => {
    navigateTo(`/case-study/${cs.id}`);
  };

  const handleSelectProject = (proj: Project) => {
    navigateTo(`/project/${proj.id}`);
  };

  const handleSelectProjectById = (projectId: string) => {
    navigateTo(`/project/${projectId}`);
  };

  const handleSelectBlogPost = (post: BlogPost) => {
    navigateTo(`/blog/${post.slug}`);
  };

  const handleViewAllBlog = () => {
    navigateTo("/blog");
  };

  const handleBackToBlog = () => {
    navigateTo("/blog");
  };

  const handleBackToProjects = () => {
    navigateTo("/projects");
  };

  const handleNavigateFounder = () => {
    navigateTo("/founder");
  };

  const handleNavigateResearch = () => {
    navigateTo("/research");
  };

  const handleBackToHome = () => {
    navigateTo("/");
  };

  const handleBookConsultation = () => {
    const isHome = window.location.pathname === "/" || window.location.pathname === "/en";
    if (!isHome) {
      navigateTo(getLocalizedPath("/#contact", language));
    } else {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", "#contact");
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900 font-sans pb-16 md:pb-0">
      {/* 1. Header Navigation */}
      <Header
        t={t.nav}
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigateHome={handleBackToHome}
        onNavigate={navigateTo}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeLegalPage ? (
          /* Dedicated Standalone Legal Notice Page */
          <LegalPage
            type={activeLegalPage}
            language={language}
            onNavigateHome={handleBackToHome}
          />
        ) : activeRegionalPage ? (
          /* Dedicated Regional Hub-and-Spoke Landing Page */
          <RegionalLandingPage
            data={activeRegionalPage}
            language={language}
            t={t.regionalLandingPage}
            onBookConsultation={handleBookConsultation}
            onNavigateHome={handleBackToHome}
            onNavigateProject={handleSelectProjectById}
          />
        ) : isComparisonPage ? (
          /* Dedicated Comparison & Decision Guide Page */
          <ComparisonPage
            initialTopicId={activeComparisonTopicId}
            language={language}
            onNavigateHome={handleBackToHome}
            onBookConsultation={handleBookConsultation}
            onNavigateTopic={(slug) => navigateTo(`/vergleich/${slug}`)}
          />
        ) : isClientsPage ? (
          /* Dedicated Clients & Project Partners Page */
          <ClientsPage
            t={t.clients}
            language={language}
            onBack={handleBackToHome}
            onNavigateSiteVisits={() => navigateTo("/site-visits")}
            onBookConsultation={handleBookConsultation}
          />
        ) : isSiteVisitsPage ? (
          /* Dedicated On-Site Visits & Field Proof Album Page */
          <SiteVisitsPage
            t={t.siteVisitsPage}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : isCareersPage ? (
          /* Dedicated Careers Page (Job Advertisements) */
          <CareersPage
            t={t.careers}
            language={language}
            onBack={handleBackToHome}
          />
        ) : isAboutPage ? (
          /* Dedicated Company About Page (Business & Practice) */
          <AboutPage
            t={t.about}
            clientsT={t.clients}
            language={language}
            onBack={handleBackToHome}
            onNavigateFounder={handleNavigateFounder}
            onNavigateSiteVisits={() => navigateTo("/site-visits")}
            onNavigateResearch={handleNavigateResearch}
            onBookConsultation={handleBookConsultation}
          />
        ) : isB2BPage ? (
          /* Dedicated B2B Partners, Developers & Kundentag Page */
          <B2BPartnersPage
            language={language}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
            onSelectProject={handleSelectProjectById}
          />
        ) : isFounderPortalPage ? (
          /* Dedicated Locked Founder Portal Page */
          <FounderPortalPage
            language={language}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : isFounderPage ? (
          /* Dedicated Founder Story Page */
          <FounderPage
            t={t.founderPage}
            language={language}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : isVCardPage ? (
          /* Dedicated Digital Business Card & vCard Page */
          <VCardPage
            t={t.vCard}
            language={language}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : isResearchPage && activeResearchTopic ? (
          /* Dedicated Open Thesis Topic Landing Page */
          <ResearchTopicPage
            topic={activeResearchTopic}
            t={t.researchTopicPage}
            language={language}
            onBack={() => navigateTo(getLocalizedPath("/forschung", language))}
            onNavigateTopic={(slug) => navigateTo(getLocalizedPath(`/forschung/${slug}`, language))}
          />
        ) : isResearchPage ? (
          /* Dedicated Research & Theses Page */
          <ResearchPage
            t={t.research}
            language={language}
            onBack={handleBackToHome}
            onNavigateTopic={(slug) => navigateTo(getLocalizedPath(`/forschung/${slug}`, language))}
            onBookConsultation={handleBookConsultation}
          />
        ) : activeBlogPost ? (
          /* Dedicated Blog Post Detail Page */
          <BlogDetail
            key={activeBlogPost.slug}
            post={activeBlogPost}
            t={t.blog}
            language={language}
            onBack={handleBackToBlog}
            onSelectPost={handleSelectBlogPost}
            onBookConsultation={handleBookConsultation}
          />
        ) : isBlogPage ? (
          /* Dedicated Full Blog Overview Page */
          <BlogPage
            t={t.blog}
            language={language}
            onSelectPost={handleSelectBlogPost}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : activeProject ? (
          /* Dedicated Single Project Detail Page */
          <ProjectDetail
            project={activeProject}
            t={t.projectDetail}
            language={language}
            onBack={handleBackToProjects}
            onBookConsultation={handleBookConsultation}
          />
        ) : isProjectsPage ? (
          /* Dedicated Projects Hub Landing Page */
          <ProjectsPage
            t={t.projectsPage}
            language={language}
            onSelectProject={handleSelectProject}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : activeCaseStudy ? (
          /* Dedicated Case Study Detail Page */
          <CaseStudyDetail
            caseStudy={activeCaseStudy}
            language={language}
            onBack={handleBackToHome}
            onBookConsultation={handleBookConsultation}
          />
        ) : isNotFound ? (
          /* Graceful 404 Not Found Fallback */
          <NotFoundPage
            t={t.notFound}
            requestedPath={requestedPath}
            onNavigateHome={handleBackToHome}
            onNavigateProjects={() => navigateTo("/projects")}
            onNavigateAbout={() => navigateTo("/about")}
            onBookConsultation={handleBookConsultation}
          />
        ) : (
          /* Full Homepage */
          <>
            {/* 1. Hero Section */}
            <div id="hero">
              <Hero
                t={t.hero}
                onBookConsultation={handleBookConsultation}
                onNavigateProjects={() => navigateTo("/projects")}
                onNavigateFounder={() => navigateTo("/founder")}
              />
            </div>

            {/* 1a. Current ImmoShare Project with Click-to-Load 3D Model */}
            <div id="current-project" className="scroll-mt-24">
              <CurrentProjectSection language={language} />
            </div>
            <InquiryFloatingBar language={language} />

            {/* 1b. Architecture & Planning Law Video Guide */}
            <div id="video-guide" className="scroll-mt-24">
              <VideoSection
                t={t.videoGuide}
                language={language}
                onBookConsultation={handleBookConsultation}
              />
            </div>

            {/* 2. On-Site Visits & Field Proof Moving Photo Carousel */}
            <div id="site-visits" className="scroll-mt-24">
              <SiteVisitsMovingSection
                t={t.siteVisitsPage}
                language={language}
                onNavigateSiteVisits={() => navigateTo("/site-visits")}
                onNavigate={navigateTo}
              />
            </div>

            {/* 3. Metrics Strip */}
            <div id="metrics" className="scroll-mt-24">
              <MetricsBar t={t.metrics} />
            </div>

            {/* 4. Official AKH Hessen Chamber Registration Authority (Registered German Architect & Planner) */}
            <div id="akh" className="scroll-mt-24">
              <AkhRegistrationSection t={t.akhRegistration} />
            </div>

            {/* 5. Selected Clients & Partners Moving Logos Track (Positioned above HOAI phases) */}
            <div id="clients" className="scroll-mt-24">
              <ClientsMovingSection
                t={t.clients}
                language={language}
                onNavigateClients={() => navigateTo("/clients")}
              />
            </div>

            {/* 6. Unified Services & 9 HOAI Leistungsphasen Section */}
            <div id="services" className="scroll-mt-24">
              <ServicesSection t={t.services} processT={t.process} />
            </div>

            {/* 7. Dedicated Subtle VOB Compliance Section */}
            <div id="vob" className="scroll-mt-24">
              <VobSection t={t.vob} />
            </div>

            {/* 8. Team of 16 Architecture Experts (Subtle Authority Section before case studies) */}
            <div id="team" className="scroll-mt-24">
              <TeamSection
                t={t.team}
                onNavigateAbout={() => navigateTo("/about")}
              />
            </div>

            {/* 9. Verified 5-Star Google Reviews & Moving Track */}
            <div id="case-studies" className="scroll-mt-24">
              <CaseStudiesSection
                language={language}
                onSelectCaseStudy={handleSelectCaseStudy}
              />
            </div>

            {/* 10. Featured Projects Section (Moving Track) */}
            <div id="projects" className="scroll-mt-24">
              <FeaturedProjectsSection
                t={t.projects}
                language={language}
                onSelectProject={handleSelectProject}
                onViewAllProjects={() => navigateTo("/projects")}
              />
            </div>

            {/* 11. Academic Research & Teaching (Frankfurt UAS Lecturer in Urban Architecture) */}
            <div id="research" className="scroll-mt-24">
              <ResearchSection
                t={t.research}
                language={language}
                onNavigateResearch={handleNavigateResearch}
              />
            </div>

            {/* 12. From The Blog / Magazin */}
            <div id="blog" className="scroll-mt-24">
              <BlogSection
                t={t.blog}
                language={language}
                onSelectPost={handleSelectBlogPost}
                onViewAll={handleViewAllBlog}
              />
            </div>

            {/* 13. Science-Backed FAQ Accordion Section with FAQPage Schema */}
            <div id="faq" className="scroll-mt-24">
              <FaqSection
                t={t.faqSection}
                onBookConsultation={handleBookConsultation}
              />
            </div>

            {/* 14. Contact & Consultation Booking Section */}
            <div id="contact" className="bg-[#121316] scroll-mt-24">
              <ContactSection t={t.contact} language={language} initialMessage={leadMessage} />
            </div>
          </>
        )}
      </main>

      {!isVCardPage && !isFounderPortalPage && !isNotFound && !activeLegalPage && <ShareBar language={language} />}

      {/* 8. Comprehensive Dark Footer */}
      <Footer
        t={t.footer}
        navT={t.nav}
        servicesT={t.services}
        language={language}
        onNavigate={navigateTo}
      />

      {/* 9. Frictionless Legal Modals & Brochure Lead Magnet */}
      <LegalModal type={legalModal} language={language} onClose={() => setLegalModal(null)} />
      <LeadMagnetModal language={language} />
      <ProjectInquiryModal language={language} />

      {/* 10. Science-Backed Mobile Sticky Quick-Action Bar (Thumb Zone) */}
      {!isVCardPage && (
        <MobileStickyActionBar
          t={t.mobileActionBar}
          contactT={t.contact}
          language={language}
          onBookConsultation={handleBookConsultation}
          onNavigate={navigateTo}
        />
      )}

      {/* 11. Subtle Desktop Floating Quick-Action Dock (Zero Clutter, 1-Click Access) */}
      {!isVCardPage && (
        <DesktopStickyActionBar
          t={t.mobileActionBar}
          contactT={t.contact}
          onBookConsultation={handleBookConsultation}
          showShare={!isVCardPage && !isFounderPortalPage && !isNotFound && !activeLegalPage}
        />
      )}

      {/* 12. GDPR & TDDDG Compliant Cookie Banner */}
      <CookieBanner
        t={t.cookieBanner}
        language={language}
        onOpenPrivacy={() => navigateTo("/datenschutz")}
        onOpenImpressum={() => navigateTo("/impressum")}
      />
    </div>
  );
}

export default App;
