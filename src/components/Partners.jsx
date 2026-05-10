import { useTranslation } from 'react-i18next';

const partnerLogos = [
    { nameKey: 'partner_energy', iconClass: 'fa-solid fa-lightbulb' },
    { nameKey: 'partner_infra', iconClass: 'fa-solid fa-building' },
    { nameKey: 'partner_tech', iconClass: 'fa-solid fa-microchip' },
    { nameKey: 'partner_finance', iconClass: 'fa-solid fa-money-bill-transfer' },
    { nameKey: 'partner_logistics', iconClass: 'fa-solid fa-truck-fast' },
    { nameKey: 'partner_health', iconClass: 'fa-solid fa-heart-pulse' },
    { nameKey: 'partner_education', iconClass: 'fa-solid fa-graduation-cap' },
    { nameKey: 'partner_aviation', iconClass: 'fa-solid fa-plane' },
];

const PartnersSection = () => {
    const { t } = useTranslation();

    return (
        <section className="partners-section">
            <div className="container">
                <h2 className="partners-heading">{t('partners_heading')}</h2>
                <div className="logos-grid">
                    {partnerLogos.map((partner, index) => (
                        <div key={index} className="partner-logo-container">
                            <i 
                                className={`partner-icon-placeholder ${partner.iconClass}`}
                                title={t(partner.nameKey)}
                            ></i>
                            <span className="partner-name-label">{t(partner.nameKey)}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;
