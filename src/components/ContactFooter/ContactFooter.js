import React, { memo, useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCopy,
  faCheck,
  faEnvelope,
  faPaperPlane,
  faPhone,
  faArrowUp,
  faArrowUpRightFromSquare,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { handleCardSpotlight } from '../../hooks/usePortfolioHooks';
import './ContactFooter.css';

const TOPICS = [
  'AI / ML Engineering',
  'Full-Stack Role',
  'System Architecture',
  'General Inquiry',
];

function ContactFooter({ profile, navItems, onCopy }) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submitState, setSubmitState] = useState({ status: 'idle', note: '' });
  const currentYear = new Date().getFullYear();

  const endpoint = (profile.contactFormEndpoint || '').trim();
  const hasDirectEndpoint = Boolean(endpoint);

  const trimmedName = name.trim();
  const trimmedMessage = message.trim();
  const subjectText = `[Portfolio] ${topic}${trimmedName ? ` — from ${trimmedName}` : ''}`;
  const bodyText = `${trimmedMessage || `Hi Chitvan,\n\nI would love to connect regarding ${topic}.`}\n\nBest regards,\n${trimmedName || 'Visitor'}`;

  const mailtoUrl = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const fullDraftText = `To: ${profile.email}\nSubject: ${subjectText}\n\n${bodyText}`;

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      onCopy(`Copied ${label}`);
      return true;
    } catch {
      onCopy(`Copy failed — ${label}: ${value}`);
      return false;
    }
  };

  const handleCopyDraft = async () => {
    const ok = await copyText(fullDraftText, 'email draft');
    if (ok) {
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    }
  };

  const handleComposeSubmit = async (event) => {
    event.preventDefault();

    if (!hasDirectEndpoint) {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      onCopy('Opening Gmail compose with your draft');
      return;
    }

    setSubmitState({ status: 'sending', note: '' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName || 'Visitor',
          email: senderEmail.trim(),
          topic,
          subject: subjectText,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setSubmitState({ status: 'sent', note: 'Message sent! Thanks for reaching out.' });
      setName('');
      setSenderEmail('');
      setMessage('');
      onCopy('Message sent successfully');
    } catch {
      setSubmitState({
        status: 'error',
        note: 'Could not send directly. Please use Open in Gmail or Copy Draft below.',
      });
    }
  };

  return (
    <>
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">06 // Get in Touch</span>
              <h2 className="section-title">
                Let&apos;s build something <span className="gradient-text">intelligent &amp; resilient</span>
              </h2>
              <p className="section-subtitle">
                Open to impactful AI engineering, backend architecture, and full-stack software opportunities. Reach out directly by email, phone, or use the quick draft composer to start a conversation.
              </p>

              <div className="contact-channels">
                <div className="contact-channel surface-card">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </span>
                  <div className="contact-channel__meta">
                    <span className="contact-channel__label">Email</span>
                    <a href={`mailto:${profile.email}`} className="contact-channel__value">
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyText(profile.email, 'email address')}
                    aria-label="Copy email address"
                  >
                    <FontAwesomeIcon icon={faCopy} />
                  </button>
                </div>

                <div className="contact-channel surface-card">
                  <span className="contact-channel__icon contact-channel__icon--indigo" aria-hidden="true">
                    <FontAwesomeIcon icon={faPhone} />
                  </span>
                  <div className="contact-channel__meta">
                    <span className="contact-channel__label">Phone</span>
                    <a href={`tel:${profile.phoneHref}`} className="contact-channel__value">
                      {profile.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyText(profile.phone, 'phone number')}
                    aria-label="Copy phone number"
                  >
                    <FontAwesomeIcon icon={faCopy} />
                  </button>
                </div>
              </div>

              <div className="contact-socials">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <FontAwesomeIcon icon={faGithub} />
                  GitHub
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <FontAwesomeIcon icon={faLinkedinIn} />
                  LinkedIn
                </a>
              </div>
            </div>

            <form
              className="contact-form surface-card"
              onSubmit={handleComposeSubmit}
              onMouseMove={handleCardSpotlight}
            >
              <div className="contact-form__head">
                <span className="contact-form__title">
                  {hasDirectEndpoint ? 'Send a Message' : 'Quick Email Composer'}
                </span>
                <span className="contact-form__hint">
                  {hasDirectEndpoint ? 'Sends directly from this page' : 'Opens pre-filled in Gmail'}
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Alex Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {hasDirectEndpoint && (
                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="you@example.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                  />
                </div>
              )}

              <div className="form-field">
                <span className="form-label">Topic</span>
                <div className="topic-pills" role="group" aria-label="Select conversation topic">
                  {TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`topic-pill ${topic === item ? 'is-active' : ''}`}
                      onClick={() => setTopic(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  className="form-input form-textarea"
                  placeholder="Tell me about the role, product, or AI pipeline you're building..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {submitState.note && (
                <p
                  className={`form-status form-status--${submitState.status}`}
                  role="status"
                >
                  {submitState.note}
                </p>
              )}

              {hasDirectEndpoint ? (
                <div className="contact-form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary contact-submit"
                    disabled={submitState.status === 'sending'}
                  >
                    <FontAwesomeIcon icon={faPaperPlane} />
                    {submitState.status === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary contact-copy-draft"
                    onClick={handleCopyDraft}
                  >
                    <FontAwesomeIcon icon={copiedDraft ? faCheck : faCopy} />
                    {copiedDraft ? 'Copied' : 'Copy Draft'}
                  </button>
                </div>
              ) : (
                <div className="contact-form-actions">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary contact-submit"
                    onClick={() => onCopy('Opening Gmail compose with your draft')}
                  >
                    <FontAwesomeIcon icon={faPaperPlane} />
                    Open in Gmail
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="contact-btn-ext" />
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary contact-copy-draft"
                    onClick={handleCopyDraft}
                  >
                    <FontAwesomeIcon icon={copiedDraft ? faCheck : faCopy} />
                    {copiedDraft ? 'Copied' : 'Copy Draft'}
                  </button>
                </div>
              )}

              <p className="contact-form-alt">
                Prefer another app?{' '}
                <a
                  href={mailtoUrl}
                  className="contact-alt-link"
                  onClick={() => onCopy('Trying your default mail app')}
                >
                  Open default mail app
                </a>
              </p>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="nav-brand__badge" aria-hidden="true">{profile.initials}</span>
            <div>
              <div className="footer-brand__name">{profile.name}</div>
              <div className="footer-brand__sub">{profile.designation}</div>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <Link key={item.id} smooth to={`#${item.id}`} className="footer-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <Link smooth to="#home" className="footer-top-btn" aria-label="Back to top">
            <FontAwesomeIcon icon={faArrowUp} />
          </Link>
        </div>

        <div className="container footer-bottom">
          <span>© {currentYear} {profile.name}. All rights reserved.</span>
          <span className="footer-stack">Built with React · GSAP · FontAwesome</span>
        </div>
      </footer>
    </>
  );
}

export default memo(ContactFooter);
