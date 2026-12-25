import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from '../components/SafeImage';
import type { Language } from '../types';

interface CareersPageProps {
  language: Language;
}

interface ApplicationFormState {
  fullName: string;
  education: string;
  birthDate: string;
  email: string;
  phone: string;
  department: string;
  fileName: string;
}

const INITIAL_FORM: ApplicationFormState = {
  fullName: '',
  education: '',
  birthDate: '',
  email: '',
  phone: '',
  department: '',
  fileName: '',
};

function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function CareersPage({ language }: CareersPageProps) {
  const t = TRANSLATIONS[language].careers;
  const [form, setForm] = useState<ApplicationFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setFileError(null);
      setForm((prev) => ({ ...prev, fileName: '' }));
      return;
    }

    const validExt = /\.(pdf|doc|docx)$/i.test(file.name);
    if (!validExt) {
      setFileError(t.errorFile);
      event.target.value = '';
      setForm((prev) => ({ ...prev, fileName: '' }));
      return;
    }

    setFileError(null);
    setForm((prev) => ({ ...prev, fileName: file.name }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Candidatura Alho Pan — ${form.department || 'Geral'} — ${form.fullName}`
    );
    const body = encodeURIComponent(
      [
        `${t.fullName}: ${form.fullName}`,
        `${t.education}: ${form.education}`,
        `${t.birthDate}: ${form.birthDate}`,
        `${t.email}: ${form.email}`,
        `${t.phone}: ${form.phone}`,
        `${t.department}: ${form.department}`,
        form.fileName ? `${t.resume}: ${form.fileName}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:contato@alhopan.com?subject=${subject}&body=${body}`;
  })();

  const inputClass =
    'w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-deep-burgundy focus:ring-2 focus:ring-metallic-gold/40 focus:outline-none transition-colors';

  return (
    <>
      {/* CAREERS HERO */}
      <section className="bg-dark-wine py-12 md:py-20 border-b border-metallic-gold/30">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center">
          {/* Mobile image first, Desktop image second */}
          <div className="md:hidden rounded-md overflow-hidden border border-metallic-gold/30">
            <SafeImage
              src={BRAND_ASSETS.careersTeam}
              alt={
                language === 'pt'
                  ? 'Equipe de produção e qualidade da Alho Pan'
                  : 'Equipo de producción y calidad de Alho Pan'
              }
              fallbackVariant="dark"
              fallbackLabel="Equipe Alho Pan"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="md:col-span-6 flex flex-col gap-4 md:gap-5">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
              {t.heroEyebrow}
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-white text-balance">
              {t.heroTitleStart}
              <span className="block font-script text-script-lg-mobile md:text-script-lg text-champagne-gold font-normal mt-1">
                {t.heroTitleScript}
              </span>
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-warm-cream/90 text-pretty">
              {t.heroDesc}
            </p>
          </div>

          <div className="hidden md:block md:col-span-6">
            <div className="rounded-lg overflow-hidden border border-metallic-gold/30 shadow-xl">
              <SafeImage
                src={BRAND_ASSETS.careersTeam}
                alt={
                  language === 'pt'
                    ? 'Equipe de produção e qualidade da Alho Pan'
                    : 'Equipo de producción y calidad de Alho Pan'
                }
                fallbackVariant="dark"
                fallbackLabel="Equipe Alho Pan"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM & CONTACT */}
      <section className="bg-warm-cream py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Headquarters Card */}
          <div className="order-2 md:order-1 md:col-span-4 flex flex-col gap-6">
            <div className="bg-light-surface-container-lowest rounded-md md:rounded-lg p-6 md:p-8 border border-light-outline-variant shadow-sm flex flex-col gap-4 md:gap-5">
              <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
                {t.hqEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-deep-burgundy">
                {t.hqTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.hqDesc}
              </p>
              <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant">
                <div className="flex items-center gap-3 text-deep-burgundy">
                  <MapPin className="h-5 w-5 text-light-tertiary shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-md">
                    Av. Manoel Elias, 420 — Porto Alegre/RS
                  </span>
                </div>
                <div className="flex items-center gap-3 text-deep-burgundy">
                  <Mail className="h-5 w-5 text-light-tertiary shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:contato@alhopan.com"
                    className="font-body text-body-md hover:text-rich-red transition-colors"
                  >
                    contato@alhopan.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-deep-burgundy">
                  <Phone className="h-5 w-5 text-light-tertiary shrink-0" aria-hidden="true" />
                  <a
                    href="tel:+555135575376"
                    className="font-body text-body-md tabular-nums hover:text-rich-red transition-colors"
                  >
                    51 3557-5376
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="order-1 md:order-2 md:col-span-8 bg-light-surface-container-lowest rounded-md md:rounded-lg p-6 md:p-10 border border-light-outline-variant shadow-md">
            <form className="flex flex-col gap-5 md:gap-6" onSubmit={handleSubmit}>
              <div className="border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-deep-burgundy">
                  {t.formTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  {t.formDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                {/* Full Name */}
                <label className="md:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.fullName}
                  </span>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                    placeholder={t.fullNamePlaceholder}
                    className={inputClass}
                  />
                </label>

                {/* Education */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.education}
                  </span>
                  <select
                    required
                    value={form.education}
                    onChange={(e) => setForm((prev) => ({ ...prev, education: e.target.value }))}
                    className={inputClass}
                  >
                    <option value="">{t.educationPlaceholder}</option>
                    {t.educationOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Birth Date */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.birthDate}
                  </span>
                  <input
                    type="date"
                    required
                    value={form.birthDate}
                    onChange={(e) => setForm((prev) => ({ ...prev, birthDate: e.target.value }))}
                    className={inputClass}
                  />
                </label>

                {/* Email */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.email}
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="h-4 w-4 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      inputMode="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder={t.emailPlaceholder}
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </label>

                {/* Phone */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.phone}
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: formatPhoneBR(e.target.value) }))
                    }
                    placeholder={t.phonePlaceholder}
                    className={`${inputClass} tabular-nums`}
                  />
                </label>

                {/* Department */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.department}
                  </span>
                  <select
                    required
                    value={form.department}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, department: e.target.value }))
                    }
                    className={inputClass}
                  >
                    <option value="">{t.departmentPlaceholder}</option>
                    {t.departmentOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Resume Upload */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.resume}
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-md text-light-on-surface"
                  />
                  {fileError ? (
                    <span className="font-body text-xs text-light-error">{fileError}</span>
                  ) : form.fileName ? (
                    <span className="font-body text-xs text-deep-burgundy">
                      {t.resumeSelected} {form.fileName}
                    </span>
                  ) : (
                    <span className="font-body text-xs text-light-on-surface-variant">
                      {t.resumeHint}
                    </span>
                  )}
                </label>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="rounded-md bg-warm-cream border border-metallic-gold p-4 md:p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-deep-burgundy shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-deep-burgundy">
                        {t.successTitle}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface">
                        {t.successMessage}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pl-8">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded bg-deep-burgundy text-white hover:bg-rich-red transition-colors font-label text-label-md uppercase tracking-wider"
                    >
                      <Mail className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
                      <span>{t.successSendEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="font-label text-label-md uppercase tracking-wider text-deep-burgundy hover:text-rich-red underline underline-offset-4 cursor-pointer"
                    >
                      {t.successReset}
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 md:py-4 rounded bg-deep-burgundy text-white hover:bg-rich-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-metallic-gold transition-colors duration-150 ease-out shadow-md cursor-pointer"
                >
                  <Send className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
                  <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                    {t.submitBtn}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
