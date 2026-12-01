import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { personalData } from '../../data/personal';
import { Reveal } from '../Motion/Reveal';
import './Contact.css';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'ready'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${personalData.links.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    setFormStatus('ready');
    window.location.href = `mailto:${personalData.links.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className="contact-layout">
            <div className="contact-info">
              <span className="section-eyebrow">Contact</span>
              <h2 id="contact-heading" className="section-title">
                {personalData.contact.headline}
              </h2>
              <p className="contact-info__text">{personalData.contact.supportingText}</p>

              <div className="contact-email-box">
                <div className="contact-email-box__label">Direct Email</div>
                <div className="contact-email-box__row">
                  <a href={`mailto:${personalData.links.email}`} className="contact-email-box__address">
                    {personalData.links.email}
                  </a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="contact-actions">
                <a href={`mailto:${personalData.links.email}`} className="btn btn--primary">
                  <Mail size={16} aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <a
                  href={personalData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personalData.links.resumeUrl}
                  download={personalData.links.resumeFileName}
                  className="btn btn--secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} aria-label="Compose email message">
              <div className="contact-form__header">
                <h3>Quick message</h3>
                <p>Drafts a message directly in your default mail client.</p>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setFormStatus('idle');
                  }}
                  placeholder="Your name"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setFormStatus('idle');
                  }}
                  placeholder="you@example.com"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setFormStatus('idle');
                  }}
                  placeholder="Tell me about the engineering problem, role, or project..."
                />
              </div>

              <div className="contact-form__footer">
                <button type="submit" className="btn btn--primary contact-form__submit">
                  <Send size={15} aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>
                {formStatus === 'ready' && (
                  <p className="contact-form__status" role="status">
                    Opening your email client with the pre-filled message.
                  </p>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
