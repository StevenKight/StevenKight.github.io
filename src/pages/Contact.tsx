import { LINKS } from '../links';

import './styles/Contact.css';

function Contact() {
    return (
        <div className="contact-container">
            <p className="contact-text">
                I'm always open to collaboration. If you have a project in mind or just want to chat about AI, simulations, or anything else, feel free to reach out!
            </p>
            <p className="contact-links">
                Connect with me on{' '}
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                </a>{' '}
                or check out my work on{' '}
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                </a>.
            </p>
            <p className="contact-email">
                Or shoot me an email at{' '}
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>.
            </p>
        </div>
    );
}

export default Contact;
