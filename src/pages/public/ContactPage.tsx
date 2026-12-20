import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Send, 
  MapPin, 
  MessageSquare, 
  Copy, 
  Check, 
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  FileText
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Button } from '../../components/common/Button';
import { BackButton } from '../../components/common/BackButton';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { GithubIcon, LinkedinIcon } from '../../components/common/SocialIcons';

const formatProfileDisplay = (url: string, fallback: string): string => {
  if (!url) return fallback;
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/^\/+|\/+$/g, '');
    return path || parsed.hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '') || fallback;
  }
};

export const ContactPage: React.FC = () => {
  const { settings, addMessage } = useData();
  const { success: showSuccess, error: showError, info: showInfo } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const targetEmail = settings.email || 'anshcseaiml0169@gmail.com';
  const customEndpoint = settings.contactFormEndpoint?.trim();
  const endpoint = customEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim() || 'Portfolio Direct Message';
    const message = formData.message.trim();

    if (!name || !email || !message) {
      const missingMsg = 'Please fill in all required fields (Name, Email, Message).';
      setFormError(missingMsg);
      showError('Required Fields Missing', missingMsg);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const invalidEmailMsg = 'Please enter a valid email address.';
      setFormError(invalidEmailMsg);
      showError('Invalid Email Address', invalidEmailMsg);
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Dispatch real email via FormSubmit or configured endpoint
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `Portfolio Message from ${name}: ${subject}`,
          subject,
          message,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => null);

      // 2. Also archive locally in DataContext for the Admin Inbox
      await addMessage({
        name,
        email,
        subject,
        message,
      });

      // 3. User feedback
      if (result && result.message && typeof result.message === 'string' && result.message.toLowerCase().includes('activation')) {
        showInfo(
          'Activation Email Sent',
          `FormSubmit sent a one-time activation link to ${targetEmail}. Please check inbox to activate automatic forwarding.`
        );
      } else {
        showSuccess('Message Delivered', `Thank you ${name}! Your message has been sent to ${targetEmail}.`);
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.warn('Network submission error:', err);
      // Still save locally so nothing is lost
      await addMessage({
        name,
        email,
        subject,
        message,
      });

      setFormError('Direct network submission could not connect. You can open your mail app to send directly.');
      showError('Network Issue', 'Could not reach external email server. Click "Send via Email Client" to send directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    showInfo('Copied to Clipboard', `Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hello Ansh,\n\n${formData.message ? formData.message : '[Write your message here]'}\n\nBest regards,\n${formData.name || '[Your Name]'}\n${formData.email || '[Your Email]'}`
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12 font-sans pb-16">
      {/* Top Left Back Navigation */}
      <ScrollReveal>
        <div className="mb-4 sm:mb-6">
          <BackButton />
        </div>
      </ScrollReveal>

      {/* 1. Header */}
      <ScrollReveal>
        <SectionHeader
          headingTag="h1"
          badge="Contact"
          badgeVariant="brand"
          title="Connect with"
          highlightText="Ansh"
          description="Have a question about a frontend development project, internship opportunity, or developer collaboration? Reach out to Ansh (Frontend Developer) directly."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Left Col: Contact Information Cards */}
        <ScrollReveal direction="left" className="lg:col-span-5 h-full">
          <div className="h-full flex flex-col bg-[#FFFFFF] border border-[#CCD5AE] rounded-3xl p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(36,33,29,0.12)]">
            {/* Matching Card Header */}
            <div className="flex items-start gap-3.5 pb-5 mb-6 border-b border-[#CCD5AE]/60">
              <div className="w-10 h-10 rounded-xl bg-[#FAEDCD]/80 border border-[#D4A373]/30 text-[#BD8C5C] flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="space-y-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-bold text-[#24211D] tracking-tight leading-tight">
                  Contact Details
                </h2>
                <p className="text-xs sm:text-[13px] text-[#575249] leading-relaxed">
                  Reach out by email, inspect code on GitHub, or connect on LinkedIn.
                </p>
              </div>
            </div>

            {/* Contact Channels */}
            <div className="space-y-3">
              {/* Email */}
              <div className="group/contact p-3.5 rounded-2xl bg-[#FEFAE0]/60 hover:bg-[#FAEDCD]/50 border border-[#CCD5AE]/70 hover:border-[#D4A373]/80 flex items-center justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#BD8C5C] border border-[#CCD5AE]/70 shadow-sm flex items-center justify-center shrink-0 group-hover/contact:border-[#D4A373]/50 group-hover/contact:scale-105 transition-all duration-200">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.08em] text-[#575249] uppercase">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[13px] sm:text-sm font-semibold text-[#24211D] hover:text-[#BD8C5C] transition-colors truncate block"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(settings.email, 'email')}
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] border border-[#CCD5AE]/60 hover:border-[#D4A373]/70 text-[#575249] hover:text-[#24211D] active:scale-90 focus-visible:ring-2 focus-visible:ring-[#D4A373] transition-all duration-150"
                  title="Copy email"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* GitHub */}
              <div className="group/contact p-3.5 rounded-2xl bg-[#FEFAE0]/60 hover:bg-[#FAEDCD]/50 border border-[#CCD5AE]/70 hover:border-[#D4A373]/80 flex items-center justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#24211D] border border-[#CCD5AE]/70 shadow-sm flex items-center justify-center shrink-0 group-hover/contact:border-[#D4A373]/50 group-hover/contact:scale-105 transition-all duration-200">
                    <GithubIcon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.08em] text-[#575249] uppercase">GitHub</p>
                    <a
                      href={settings.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] sm:text-sm font-semibold text-[#24211D] hover:text-[#BD8C5C] transition-colors truncate block"
                    >
                      {formatProfileDisplay(settings.githubUrl, 'GitHub Profile')}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] border border-[#CCD5AE]/60 hover:border-[#D4A373]/70 text-[#575249] hover:text-[#24211D] transition-all duration-150"
                    title="Open GitHub profile"
                    aria-label="Open GitHub profile"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(settings.githubUrl, 'GitHub URL')}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] border border-[#CCD5AE]/60 hover:border-[#D4A373]/70 text-[#575249] hover:text-[#24211D] active:scale-90 focus-visible:ring-2 focus-visible:ring-[#D4A373] transition-all duration-150"
                    title="Copy GitHub URL"
                    aria-label="Copy GitHub URL"
                  >
                    {copiedField === 'GitHub URL' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="group/contact p-3.5 rounded-2xl bg-[#FEFAE0]/60 hover:bg-[#FAEDCD]/50 border border-[#CCD5AE]/70 hover:border-[#D4A373]/80 flex items-center justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#BD8C5C] border border-[#CCD5AE]/70 shadow-sm flex items-center justify-center shrink-0 group-hover/contact:border-[#D4A373]/50 group-hover/contact:scale-105 transition-all duration-200">
                    <LinkedinIcon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.08em] text-[#575249] uppercase">LinkedIn</p>
                    <a
                      href={settings.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] sm:text-sm font-semibold text-[#24211D] hover:text-[#BD8C5C] transition-colors truncate block"
                    >
                      {formatProfileDisplay(settings.linkedinUrl, 'LinkedIn Profile')}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] border border-[#CCD5AE]/60 hover:border-[#D4A373]/70 text-[#575249] hover:text-[#24211D] transition-all duration-150"
                    title="Open LinkedIn profile"
                    aria-label="Open LinkedIn profile"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(settings.linkedinUrl, 'LinkedIn URL')}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] border border-[#CCD5AE]/60 hover:border-[#D4A373]/70 text-[#575249] hover:text-[#24211D] active:scale-90 focus-visible:ring-2 focus-visible:ring-[#D4A373] transition-all duration-150"
                    title="Copy LinkedIn URL"
                    aria-label="Copy LinkedIn URL"
                  >
                    {copiedField === 'LinkedIn URL' ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="group/contact p-3.5 rounded-2xl bg-[#FEFAE0]/60 border border-[#CCD5AE]/70 flex items-center gap-3 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#BD8C5C] border border-[#CCD5AE]/70 shadow-sm flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.08em] text-[#575249] uppercase">Location</p>
                  <p className="text-[13px] sm:text-sm font-semibold text-[#24211D] leading-snug">
                    Gonda, Uttar Pradesh
                  </p>
                  <p className="text-[11px] text-[#575249]">
                    Near Ayodhya, India
                  </p>
                </div>
              </div>
            </div>

            {/* Availability & Quick Resume Footer (balances card height naturally) */}
            <div className="mt-auto pt-6">
              <div className="rounded-2xl bg-[#E9EDC9]/55 border border-[#CCD5AE]/80 p-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="relative flex h-2.5 w-2.5 mt-1 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-60" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-700" />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-bold text-[#24211D] leading-snug">
                      {settings.statusBadge}
                    </p>
                    <p className="text-[11px] text-[#575249]">
                      {settings.education} · {settings.university}
                    </p>
                  </div>
                </div>
                <Link
                  to="/resume"
                  className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-xl bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] border border-[#CCD5AE]/80 hover:border-[#D4A373] text-xs font-semibold text-[#24211D] transition-all duration-150 group/resume"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#BD8C5C]" />
                    <span>View Resume</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#575249] group-hover/resume:text-[#24211D] group-hover/resume:translate-x-0.5 group-hover/resume:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Col: Contact Message Form */}
        <ScrollReveal direction="right" delay={0.1} className="lg:col-span-7 h-full">
          <div className="h-full flex flex-col bg-[#FFFFFF] border border-[#CCD5AE] rounded-3xl p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(36,33,29,0.12)]">
            {/* Matching Card Header */}
            <div className="flex items-start gap-3.5 pb-5 mb-6 border-b border-[#CCD5AE]/60">
              <div className="w-10 h-10 rounded-xl bg-[#FAEDCD]/80 border border-[#D4A373]/30 text-[#BD8C5C] flex items-center justify-center shrink-0">
                <Send className="w-4 h-4" />
              </div>
              <div className="space-y-1 min-w-0">
                <h2 className="text-lg sm:text-xl font-bold text-[#24211D] tracking-tight leading-tight">
                  Send a Direct Message
                </h2>
                <p className="text-xs sm:text-[13px] text-[#575249] leading-relaxed">
                  Fill out the form below or dispatch your inquiry directly to{' '}
                  <a href={`mailto:${targetEmail}`} className="text-[#BD8C5C] hover:text-[#24211D] hover:underline font-semibold transition-colors">
                    {targetEmail}
                  </a>.
                </p>
              </div>
            </div>

            {isSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 rounded-2xl bg-[#E9EDC9]/60 border border-[#CCD5AE] text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] text-emerald-700 border border-[#CCD5AE] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-[#24211D]">
                    Message Dispatched Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#575249] max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Your message has been sent to{' '}
                    <span className="text-[#24211D] font-mono font-semibold">{targetEmail}</span>.
                    I will review your inquiry and reply promptly.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    className="rounded-xl px-6"
                    onClick={() => setIsSuccess(false)}
                  >
                    Send Another Message
                  </Button>
                  <Button
                    href={`mailto:${targetEmail}`}
                    variant="outline"
                    size="lg"
                    className="rounded-xl px-5"
                    icon={<Mail className="w-4 h-4 text-[#BD8C5C]" />}
                  >
                    Open in Mail App
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{formError}</span>
                    </div>
                    <a
                      href={mailtoHref}
                      className="underline text-red-700 hover:text-red-900 shrink-0 font-bold"
                    >
                      Open Mail App
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-[#24211D] flex items-center gap-1">
                      <span>Your Name</span>
                      <span className="text-[#BD8C5C]">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-[#FEFAE0]/45 hover:bg-[#FEFAE0]/80 focus:bg-[#FFFFFF] border border-[#CCD5AE]/90 text-[#24211D] placeholder:text-[#575249]/55 focus:outline-none focus:border-[#D4A373] focus:ring-4 focus:ring-[#D4A373]/15 transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-[#24211D] flex items-center gap-1">
                      <span>Your Email</span>
                      <span className="text-[#BD8C5C]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-[#FEFAE0]/45 hover:bg-[#FEFAE0]/80 focus:bg-[#FFFFFF] border border-[#CCD5AE]/90 text-[#24211D] placeholder:text-[#575249]/55 focus:outline-none focus:border-[#D4A373] focus:ring-4 focus:ring-[#D4A373]/15 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-[#24211D] flex items-center justify-between">
                    <span>Subject</span>
                    <span className="text-[11px] font-normal text-[#575249]/75">Optional</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Frontend Developer Role / Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[#FEFAE0]/45 hover:bg-[#FEFAE0]/80 focus:bg-[#FFFFFF] border border-[#CCD5AE]/90 text-[#24211D] placeholder:text-[#575249]/55 focus:outline-none focus:border-[#D4A373] focus:ring-4 focus:ring-[#D4A373]/15 transition-all duration-200"
                  />
                </div>

                <div className="space-y-1.5 flex-1 flex flex-col">
                  <label htmlFor="message" className="text-xs font-semibold text-[#24211D] flex items-center gap-1">
                    <span>Message</span>
                    <span className="text-[#BD8C5C]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="Hi Ansh, I'm reaching out about..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full flex-1 min-h-[148px] px-4 py-3 text-sm rounded-xl bg-[#FEFAE0]/45 hover:bg-[#FEFAE0]/80 focus:bg-[#FFFFFF] border border-[#CCD5AE]/90 text-[#24211D] placeholder:text-[#575249]/55 focus:outline-none focus:border-[#D4A373] focus:ring-4 focus:ring-[#D4A373]/15 transition-all duration-200 resize-y leading-relaxed"
                  />
                </div>

                <div className="pt-5 mt-auto border-t border-[#CCD5AE]/60 space-y-3">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="rounded-xl px-6"
                      isLoading={isSubmitting}
                      icon={<Send className="w-4 h-4" />}
                    >
                      Send Message
                    </Button>

                    <Button
                      href={mailtoHref}
                      variant="outline"
                      size="lg"
                      className="rounded-xl px-5"
                      icon={<Mail className="w-4 h-4 text-[#BD8C5C]" />}
                      title="Open in your default email application"
                    >
                      Send via Email Client
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#575249]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#BD8C5C] shrink-0" />
                    <span>
                      Delivers directly to{' '}
                      <a href={`mailto:${targetEmail}`} className="text-[#24211D] hover:text-[#BD8C5C] hover:underline font-semibold transition-colors">
                        {targetEmail}
                      </a>
                    </span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ContactPage;

