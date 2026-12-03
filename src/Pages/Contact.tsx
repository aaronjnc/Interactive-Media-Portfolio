/**
 * Contact page showing my email, a copy-to-clipboard button, and links to find me elsewhere.
 * By: Aaron King
 */

import "./Contact.css";
import { useState } from "react";

/**
 * Builds the contact page with the email link, copy button, and footer.
 * @returns the contact page element
 */
function Contact() {
    // Tracks whether the email was just copied so the button text can change
    const [copied, setCopied] = useState(false);
    const email = "aaronkingnc@gmail.com";

    // Copies the email to the clipboard, then resets the button text after 1.8 seconds
    const copyEmail = async () => {
        await navigator.clipboard?.writeText(email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
    };
    return (
        <main className="page contact-page">
            {/*Header for the page*/}
            <header className="page-header">
                <span>Contact</span>
                <span>Based in Limerick, IE</span>
            </header>

            {/*Main section with the heading, intro text, email link, and copy button*/}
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
                {/*Opens the visitor's email app with my address filled in*/}
                <a className="email-link" href={`mailto:${email}`}>
                {email}
                </a>
                {/*Button text switches to a confirmation once the email is copied*/}
                <button className="copy-button" onClick={copyEmail}>
                {copied ? "Copied to clipboard" : "Copy email"}
                </button>
            </section>

            {/*Footer with social links, current location, and copyright*/}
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