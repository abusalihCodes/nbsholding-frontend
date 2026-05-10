import { Link } from 'react-router-dom';
import AnimatedCounters from '../components/AnimatedCounters.jsx'; 
import PartnersSection from '../components/Partners.jsx';
import { useTranslation } from 'react-i18next';
import '../components/Responsive.css';

const Home = () => {
    const { t } = useTranslation();

    // --------------------------------------------------------
    // Homepage Content Data
    // --------------------------------------------------------

    const companyIntro = {
        headline: t("company_intro_headline"),
        body: t("company_intro_body"),
        ctaText: t("company_intro_cta")
    };

    const counterStats = [
        { end: 3500000000, label: t("counter_assets"), prefix: "$", suffix: "B", isLargeNumber: true },
        { end: 40, label: t("counter_years"), prefix: "", suffix: "+" },
        { end: 8, label: t("counter_sectors"), prefix: "", suffix: "" },
        { end: 500, label: t("counter_employees"), prefix: "", suffix: "+" },
    ];

    // --------------------------------------------------------

    return (
        <main>
            {/* 1. DYNAMIC BANNER / HERO SECTION */}
            <section className="dynamic-banner">
                <div className="banner-content">
                    <div className="banner-logo-overlay">
                        <img src="/images/Logo-02.svg" alt={t("nbs_logo_alt")} className="logo-on-banner" />
                    </div>
                    <div className="banner-text-area">
                        <h1 className="event-title">{t("hero_title")}</h1>
                        <p className="event-subtitle">{t("hero_subtitle")}</p>
                        <Link to="/news" className="banner-cta">{t("hero_cta")}</Link>
                    </div>
                </div>
            </section>

            {/* 2. BRIEF COMPANY INTRODUCTION */}
            <section className="company-introduction">
                <div className="container-introduction">
                    <h2 className="intro-headline">{companyIntro.headline}</h2>
                    <p className="intro-body">{companyIntro.body}</p>
                    <Link to="/about" className="intro-cta-link">{companyIntro.ctaText}</Link>
                </div>
            </section>
            
            {/* 3. ANIMATED COUNTERS */}
            <AnimatedCounters stats={counterStats} />

            <PartnersSection />
        </main>
    );
};

export default Home;
