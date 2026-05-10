import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const Footer = () => {
    const { t } = useTranslation();

    const navLinks = [
        { nameKey: 'home', path: '/' },
        { nameKey: 'about', path: '/about' },
        { nameKey: 'services', path: '/services' },
        { nameKey: 'careers', path: '/careers' },
        { nameKey: 'news', path: '/news' },   
        { nameKey: 'contact', path: '/contact' },
    ];

    const contactInfo = {
        addressKey: 'contact_address',
        phoneKey: 'contact_phone',
        emailKey: 'contact_email'
    };

    const socialLinks = [
        { nameKey: 'linkedin', icon: 'In', url: 'https://linkedin.com/nbsholdings' },
        { nameKey: 'twitter', icon: 'X', url: 'https://twitter.com/nbsholdings' },
        { nameKey: 'facebook', icon: 'f', url: 'https://facebook.com/nbsholdings' },
    ];

    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                
                {/* Column 1: Logo & Mission */}
                <div className="footer-column footer-brand">
                    <Link to="/" className="footer-logo">
                        <span className="logo-text">
                            <img src='/images/Logo-02.svg' alt={t('nbs_logo_alt-foot')} />
                        </span>
                    </Link>
                    <p className="mission-statement">{t('mission_statement')}</p>
                </div>
                
                {/* Column 2: Quick Links */}
                <div className="footer-column">
                    <h4 className="footer-heading">{t('quick_links')}</h4>
                    <ul className="footer-links">
                        {navLinks.map((link) => (
                            <li key={link.nameKey}>
                                <Link to={link.path}>{t(link.nameKey)}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* Column 3: Contact Information */}
                <div className="footer-column">
                    <h4 className="footer-contact">{t('contact-foot')}</h4>
                    <ul className="footer-links contact-details">
                        <li>{t('address')}: {t(contactInfo.addressKey)}</li>
                        <li>{t('phone')}: <a href={`tel:${t(contactInfo.phoneKey)}`}>{t(contactInfo.phoneKey)}</a></li>
                        <li>{t('email')}: <a href={`mailto:${t(contactInfo.emailKey)}`}>{t(contactInfo.emailKey)}</a></li>
                    </ul>
                </div>

                {/* Column 4: Social Media & Legal */}
                <div className="footer-column footer-social">
                    <h4 className="footer-heading">{t('connect')}</h4>
                    <div className="social-icons">
                        {socialLinks.map((social) => (
                            <a 
                                key={social.nameKey} 
                                href={social.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-icon"
                                title={t(social.nameKey)}
                            >
                                {social.icon} 
                            </a>
                        ))}
                    </div>
                </div>

            </div>

            {/* Bottom Bar: Copyright & Privacy */}
            <div className="footer-bottom">
                <div className="container footer-copyright-row">
                    <p>&copy; {new Date().getFullYear()} NBS Holdings. {t('all_rights_reserved')}</p>
                    <div className="footer-legal-links">
                        <Link to="/privacy">{t('privacy_policy')}</Link>
                        <Link to="/terms">{t('terms_of_use')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
