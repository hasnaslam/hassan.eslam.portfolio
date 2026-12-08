import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, MessageSquare, Copy, Check } from 'lucide-react';
import '../styles/contact.css';
import { useLang } from '../i18n.jsx';

const EMAIL = 'hasneslamhasn@gmail.com';

const Contact = () => {
  const { t } = useLang();
  const c = t.contact;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copied, setCopied] = useState(false);

  const buildMessage = () =>
    `${c.hello} ${formData.name} (${formData.email}).\n${c.subject}: ${formData.subject}\n\n${formData.message}`;

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const text = buildMessage();
    window.open(
      `https://api.whatsapp.com/send?phone=201033879807&text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    );
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="section-title-wrap text-center"
        >
          <h2 className="section-title">{c.title}</h2>
          <span className="section-subtitle">{c.sub}</span>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="contact-info glass-panel"
          >
            <div className="contact-info-header">
              <MessageSquare size={38} className="contact-icon-large" aria-hidden="true" />
              <h3 className="contact-title">{c.head}</h3>
              <p className="contact-text">{c.text}</p>
            </div>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div className="contact-email-group">
                  <a className="contact-email" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    className="copy-email-btn interactive"
                    onClick={handleCopyEmail}
                    aria-label={c.copyEmail}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? c.copied : c.copyEmail}</span>
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <span>{c.loc}</span>
              </div>
            </div>

            <div className="contact-social">
              <a
                href="https://www.behance.net/HassanEslam70"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label={c.be}
              >
                Be
              </a>
              <a
                href="https://www.instagram.com/hassan.e_graphic_design"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label={c.ig}
              >
                Ig
              </a>
              <a
                href="https://www.facebook.com/hassan.islam.352532"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label={c.fb}
              >
                Fb
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=201033879807"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label={c.wa}
              >
                Wa
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="contact-form glass-panel"
            onSubmit={handleSubmitWhatsApp}
          >
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder={c.name}
                  aria-label={c.name}
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  className="form-input"
                  placeholder={c.email}
                  aria-label={c.email}
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <input
                type="text"
                className="form-input"
                placeholder={c.subject}
                aria-label={c.subject}
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>

            <div className="form-group">
              <textarea
                className="form-input form-textarea"
                placeholder={c.message}
                aria-label={c.message}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-submit interactive">
                <span>{c.sendWa}</span>
                <Send size={17} />
              </button>
              <button
                type="button"
                onClick={handleSendEmail}
                className="btn btn-secondary btn-submit interactive"
              >
                <Mail size={17} />
                <span>{c.sendEmail}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
