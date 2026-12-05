import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import './Footer.css';
import { FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDiscord, FaFacebook, FaInstagram, FaSlack, FaYoutube, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer: React.FC = () => {
    const [logoColor, setLogoColor] = React.useState<string>(() => {
        return localStorage.getItem('kone-consult-logo-color') || 'blue';
    });

    React.useEffect(() => {
        const handleThemeChange = (e: Event) => {
            const customEvent = e as CustomEvent<string>;
            setLogoColor(customEvent.detail || 'blue');
        };
        window.addEventListener('themeChanged', handleThemeChange);
        return () => window.removeEventListener('themeChanged', handleThemeChange);
    }, []);

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
                        <Logo size={40} color={logoColor} className="logo-symbol" />
                        <span className="logo-text">Kone Consult</span>
                    </Link>
                    <p className="footer-tagline">Research. Data Analysis. Consulting.</p>
                    <div className="social-icons">
                        <a href="https://x.com/koneacademy" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
                        <a href="https://www.tiktok.com/@koneacademy?_r=1&_t=ZM-931L3z5lu71" target="_blank" rel="noreferrer" aria-label="TikTok"><FaTiktok /></a>
                        <a href="https://whatsapp.com/channel/0029VbDWjdP7dmeQdme7DB1p" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
                        <a href="https://discord.gg/Ab4SCxPgUK" target="_blank" rel="noreferrer" aria-label="Discord"><FaDiscord /></a>
                        <a href="https://www.linkedin.com/showcase/kone-consult-journal-club/about/?viewAsMember=true" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                        <a href="https://www.facebook.com/profile.php?id=61584327765846" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
                        <a href="https://www.instagram.com/koneacademy?igsh=bnlnaTZ5YmNsMXJ1&utm_source=qr" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
                        <a href="https://join.slack.com/t/koneacademy/shared_invite/zt-3te5lrqpj-d3gixasFIoSerlBnoQ1UMg" target="_blank" rel="noreferrer" aria-label="Slack"><FaSlack /></a>
                        <a href="https://youtube.com/@koneacademy?si=zqEGBiiu0NRdNk6p" target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <div className="link-group">
                        <h3>Services</h3>
                        <Link to="/services">Data Analysis</Link>
                        <Link to="/services">Report Writing</Link>
                        <Link to="/services">Consulting</Link>
                    </div>
                    <div className="link-group">
                        <h3>Company</h3>
                        <Link to="/about">About Us</Link>
                        <a href="https://academy.codkon.com/protocols">Protocols</a>
                        <a href="https://academy.codkon.com/docs">Docs</a>
                        <a href="https://academy.codkon.com/sitemap">Sitemap</a>
                        <Link to="/contact">Contact</Link>
                        <Link to="/login">Login</Link>
                    </div>
                    <div className="link-group">
                        <h3>Ecosystem</h3>
                        <a href="https://academy.codkon.com">Academy Home</a>
                        <a href="https://code.codkon.com">Kone Code</a>
                        <a href="https://lab.codkon.com">Kone Lab</a>
                        <a href="https://ai.codkon.com">Kone AI</a>
                        <a href="https://farms.codkon.com">Kone Farms</a>
                        <a href="https://kids.codkon.com">Kone Kids</a>
                        <a href="https://shop.codkon.com">Kone Shop</a>
                        <a href="https://warp.codkon.com">Kone Warp</a>
                        <a href="https://digital.codkon.com">Kone Digital</a>
                        <a href="https://pay.codkon.com">Kone Pay</a>
                        <Link to="/sitemap" style={{ fontWeight: 'bold', color: '#58a6ff' }}>Subdomain Sitemap</Link>
                    </div>
                    <div className="link-group">
                        <h3>Contact</h3>
                        <a href="mailto:phconsultgh@gmail.com"><FaEnvelope /> phconsultgh@gmail.com</a>
                        <a href="tel:+233551993820"><FaPhone /> +233 55 199 3820</a>
                        <span><FaMapMarkerAlt /> Accra, Ghana</span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Kone Consult. Part of Kone Academy.</p>
            </div>
        </footer>
    );
};

export default Footer;
