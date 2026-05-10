import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// --- DATA ---
const coreValues = [
  { icon: '🌱', title_key: 'value_sustainability', description_key: 'desc_sustainability' },
  { icon: '💡', title_key: 'value_innovation', description_key: 'desc_innovation' },
  { icon: '💪', title_key: 'value_empowerment', description_key: 'desc_empowerment' },
  { icon: '⚖️', title_key: 'value_integrity', description_key: 'desc_integrity' },
  { icon: '🤝', title_key: 'value_trust', description_key: 'desc_trust' },
  { icon: '🎯', title_key: 'value_excellence', description_key: 'desc_excellence' },
];

const experts = [
  { 
    photo: '/images/man-02.jpg',
    name_key: 'expert1_name',
    title_key: 'expert1_title',
    bio_key: 'expert1_bio',
    fullBio_key: 'expert1_fullBio',
    specialties_key: ['expert1_specialty1', 'expert1_specialty2', 'expert1_specialty3'],
    education_key: 'expert1_education',
    awards_key: ['expert1_award1', 'expert1_award2']
  },
  { 
    photo: '/images/man-02.jpg',
    name_key: 'expert2_name',
    title_key: 'expert2_title',
    bio_key: 'expert2_bio',
    fullBio_key: 'expert2_fullBio',
    specialties_key: ['expert2_specialty1', 'expert2_specialty2', 'expert2_specialty3'],
    education_key: 'expert2_education',
    certifications_key: ['expert2_award1', 'expert2_award2']
  },
  { 
    photo: '/images/man-02.jpg',
    name_key: 'expert3_name',
    title_key: 'expert3_title',
    bio_key: 'expert3_bio',
    fullBio_key: 'expert3_fullBio',
    specialties_key: ['expert3_specialty1', 'expert3_specialty2', 'expert3_specialty3'],
    education_key: 'expert3_education',
    certifications_key: ['expert3_award1', 'expert3_award2']
  },
  { 
    photo: '/images/man-02.jpg',
    name_key: 'expert4_name',
    title_key: 'expert4_title',
    bio_key: 'expert4_bio',
    fullBio_key: 'expert4_fullBio',
    specialties_key: ['expert4_specialty1', 'expert4_specialty2', 'expert4_specialty3'],
    education_key: 'expert4_education',
    certifications_key: ['expert4_award1', 'expert4_award2']
  },
  // Add more experts following the same pattern
];

const About = () => {
  const { i18n, t } = useTranslation();
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleExpertClick = (expert) => {
    setSelectedExpert(expert);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedExpert(null);
  };

  return (
    <div className="about-page-wrapper">

      {/* --------------------------- 1. ABOUT HERO --------------------------- */}
      <section className="about-intro-banner">
        <div className="container-introduction">
          <div className="transition-effect">
            <h1 className="banner-title" style={{ animation: "slideInFromTop 0.8s ease-out 0.2s both" }}>
              {t("about_hero_title")}
            </h1>
            <div className="banner-underline"></div>
            <p className="banner-paragraph" style={{ animation: "slideInFromTop 0.8s ease-out 0.3s both" }}>
              {t("about_hero_paragraph1")}
            </p>
            <p className="banner-paragraph" style={{ animation: "slideInFromTop 0.8s ease-out 0.4s both" }}>
              {t("about_hero_paragraph2")}
            </p>
            <p className="banner-paragraph" style={{ animation: "slideInFromTop 0.8s ease-out 0.5s both" }}>
              {t("about_hero_paragraph3")}
            </p>
          </div>
        </div>
      </section>

      {/* --------------------------- 2. VISION / MISSION --------------------------- */}
      <section className="about-hero-section">
        <div className="container-introduction">
          <div className="vision-mission-grid">
            <div className="vision-block">
              <h3 className="section-heading">{t("vision_title")}</h3>
              <p className="section-body">{t("vision_body")}</p>
            </div>
            <div className="mission-block">
              <h3 className="section-heading">{t("mission_title")}</h3>
              <p className="section-body">{t("mission_body")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- 3. CORE VALUES --------------------------- */}
      <section className="core-values-section">
        <div className="container-introduction">
          <h2 className="main-section-heading">{t("core_values_title")}</h2>
          <div className="values-grid">
            {coreValues.map((value, index) => (
              <div key={index} className="value-card">
                <span className="value-icon">{value.icon}</span>
                <h3 className="value-title">{t(value.title_key)}</h3>
                <p className="value-description">{t(value.description_key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- 4. CEO MESSAGE --------------------------- */}
      <section className="ceo-message-section">
        <div className="container-introduction">
          <h2 className="main-section-heading">{t("ceo_message_title")}</h2>
          <div className="ceo-content-flex">
            <div className="ceo-image-container">
              <img src="/images/man-01.webp" alt={t("ceo_photo_alt")} className="ceo-photo" />
            </div>
            <div className="ceo-text-block">
              <blockquote className="ceo-quote">{t("ceo_quote")}</blockquote>
              <p className="ceo-signature-name">{t("ceo_name")}</p>
              <p className="ceo-title-line">{t("ceo_title")}</p>
              <div className="signature-container">
                <img src="/images/sign-02.svg" alt={t("ceo_signature_alt")} className="ceo-signature" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- 5. EXPERTS / TEAM --------------------------- */}
      <section className="expert-team-section">
        <div className="container-introduction">
          <h2 className="main-section-heading">{t("experts_title")}</h2>
          <div className="expert-cards-grid">
            {experts.map((expert, index) => (
              <div 
                key={index} 
                className="expert-card"
                onClick={() => handleExpertClick(expert)}
              >
                <div className="expert-photo-wrapper">
                  <img src={expert.photo} alt={t(expert.name_key)} className="expert-photo" />
                  <div className="expert-click-hint">{t("click_for_bio")}</div>
                </div>
                <h3 className="expert-name">{t(expert.name_key)}</h3>
                <p className="expert-title">{t(expert.title_key)}</p>
                <p className="expert-bio">{t(expert.bio_key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- 6. BIO MODAL --------------------------- */}
      {isModalOpen && selectedExpert && (
        <div className="expert-modal-overlay" onClick={closeModal}>
          <div className="expert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal}>×</button>
            
            <div className="modal-expert-header">
              <div className="modal-expert-image">
                <img src={selectedExpert.photo} alt={t(selectedExpert.name_key)} />
              </div>
              <div className="modal-expert-info">
                <h2>{t(selectedExpert.name_key)}</h2>
                <p className="modal-expert-title">{t(selectedExpert.title_key)}</p>
                <p className="modal-expert-education">{t(selectedExpert.education_key)}</p>
              </div>
            </div>

            <div className="modal-expert-body">
              <div className="modal-bio-section">
                <h3>{t("bio_heading")}</h3>
                <p>{t(selectedExpert.fullBio_key)}</p>
              </div>

              {selectedExpert.specialties_key && (
                <div className="modal-specialties-section">
                  <h3>{t("expertise_heading")}</h3>
                  <div className="specialties-tags">
                    {selectedExpert.specialties_key.map((specKey, idx) => (
                      <span key={idx} className="specialty-tag">{t(specKey)}</span>
                    ))}
                  </div>
                </div>
              )}

              {selectedExpert.certifications_key && (
                <div className="modal-certifications-section">
                  <h3>{t("awards_heading")}</h3>
                  <ul>
                    {selectedExpert.certifications_key.map((cert, idx) => (
                      <li key={idx}>{t(cert)}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedExpert.awards_key && (
                <div className="modal-awards-section">
                  <h3>{t("awards_heading")}</h3>
                  <ul>
                    {selectedExpert.awards_key.map((award, idx) => (
                      <li key={idx}>{t(award)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default About;
