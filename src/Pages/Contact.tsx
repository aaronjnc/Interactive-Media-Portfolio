import "./Contact.css";
import { useState } from "react";

function Contact() {
    const [copied, setCopied] = useState(false);
    const email = "aaronkingnc@gmail.com";

    const copyEmail = async () => {
        await navigator.clipboard?.writeText(email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
    };
    return (
        <main className="page contact-page">
            <header className="page-header">
                <span>Contact</span>
                <span>Based in Limerick, IE</span>
            </header>
            <section className="contact-main">
                <p className="eyebrow">Start a conversation</p>
                <h1>
                Question about
                <br />
                my work?
                </h1>
                <p className="contact-intro">
                I'd love to hear from you and talk about the creative process.
                </p>
                <a className="email-link" href={`mailto:${email}`}>
                {email}
                </a>
                <button className="copy-button" onClick={copyEmail}>
                {copied ? "Copied to clipboard" : "Copy email"}
                </button>
            </section>
            <footer className="contact-footer">
                <div>
                <p className="eyebrow">Elsewhere</p>
                <a href="https://www.linkedin.com/in/aaron-j-king/" target="_blank" rel="noreferrer">
                    LinkedIn
                </a>
                </div>
                <div>
                <p className="eyebrow">Currently</p>
                <p>
                    Limerick, Ireland
                    <br />
                    GMT
                </p>
                </div>
                <p className="copyright">© 2026 Aaron King</p>
            </footer>
        </main>
    );
}

export default Contact;