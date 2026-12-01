import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { Mail, Copy, Check, Send, Linkedin, Github } from 'lucide-react';

export const Contact: React.FC = () => {
  const { content } = useLanguage();
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = content.contact.form.errors.nameRequired;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      errs.email = content.contact.form.errors.emailInvalid;
    }
    if (!formData.subject.trim()) {
      errs.subject = content.contact.form.errors.subjectRequired;
    }
    if (!formData.message.trim()) {
      errs.message = content.contact.form.errors.messageRequired;
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      // Simulate accessible form send or mailto fallback
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
        // Pre-fill mailto link as transparent fallback
        const mailto = `mailto:${content.contact.emailAddress}?subject=${encodeURIComponent(
          formData.subject
        )}&body=${encodeURIComponent(
          `De: ${formData.name} (${formData.email})\n\n${formData.message}`
        )}`;
        window.location.href = mailto;
      }, 600);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ochre-600 mb-2">
                {content.contact.title}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
                {content.contact.subtitle}
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Puedes escribirme directamente a mi correo electrónico o contactar conmigo a través de LinkedIn.
            </p>

            <div className="space-y-4 pt-2">
              {/* Email direct copy box */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-ochre-600 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="block text-xs text-slate-500 font-medium">
                      {content.contact.emailLabel}
                    </span>
                    <span className="text-sm font-bold text-navy-900 truncate block">
                      {content.contact.emailAddress}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  aria-label={copied ? content.contact.copied : content.contact.copyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">{content.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>{content.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={content.contact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 hover:bg-slate-100/80 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#0A66C2] shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 font-medium">
                      {content.contact.linkedInLabel}
                    </span>
                    <span className="text-sm font-bold text-navy-900 group-hover:text-ochre-600 transition-colors">
                      Javier del Pozo Zapirain
                    </span>
                  </div>
                </div>
              </a>

              {/* GitHub */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 opacity-80">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 font-medium">
                      {content.contact.githubLabel}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      TODO (Pendiente de URL)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">
                  {content.contact.form.success}
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                >
                  Enviar otro mensaje
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {content.contact.form.name} *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={content.contact.form.namePlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 transition-colors ${
                      errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {content.contact.form.email} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={content.contact.form.emailPlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 transition-colors ${
                      errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {content.contact.form.subject} *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={content.contact.form.subjectPlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 transition-colors ${
                      errors.subject ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {content.contact.form.message} *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={content.contact.form.messagePlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 transition-colors resize-y ${
                      errors.message ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={loading}
                  className="w-full sm:w-auto"
                >
                  <Send className="w-3.5 h-3.5 mr-1.5" />
                  <span>{loading ? content.contact.form.sending : content.contact.form.send}</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
