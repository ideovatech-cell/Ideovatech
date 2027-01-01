"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { contactPromises, serviceOptions } from "@/data/contact";
import { site } from "@/data/site";

const steps = [
  { name: "Project", title: "What would you like us to build?" },
  { name: "Your details", title: "How can we reach you?" },
  { name: "Message", title: "Tell us a little about your project" },
];

const noScrollbar = "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";
const labelClassName = "mb-2 block text-sm font-semibold text-[var(--charcoal)]";
const fieldClassName =
  "w-full rounded-xl border border-[var(--charcoal)]/15 bg-white/70 px-4 py-3.5 text-base text-[var(--charcoal)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--charcoal-soft)] hover:border-[var(--charcoal)]/35 focus:border-[var(--gold)] focus:bg-white focus:ring-4 focus:ring-[var(--gold)]/20";

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    function openContactModal(event: MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const contactLink = target.closest<HTMLAnchorElement>('a[href="#contact"]');
      if (!contactLink) return;

      event.preventDefault();
      setStep(0);
      setService("");
      setName("");
      setEmail("");
      setMessage("");
      setIsOpen(true);
    }

    document.addEventListener("click", openContactModal, true);
    return () => document.removeEventListener("click", openContactModal, true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("modal-scroll-lock"));

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new Event("modal-scroll-unlock"));
    };
  }, [isOpen]);

  function continueToNextStep() {
    if (!formRef.current?.reportValidity()) return;
    setStep((currentStep) => currentStep + 1);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitForm();
  }

  async function submitForm() {
    setIsLoading(true);
    setResponseMessage(null);

    try {
      const data = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        service: service.trim(),
        message: message.trim(),
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setResponseMessage({
          type: 'success',
          text: result.message || 'Thank you for your inquiry! We will get back to you soon.',
        });
        
        // Reset form and close after 2 seconds
        setTimeout(() => {
          setName("");
          setEmail("");
          setMessage("");
          setService("");
          setStep(0);
          setIsOpen(false);
          setResponseMessage(null);
        }, 2000);
      } else {
        setResponseMessage({
          type: 'error',
          text: result.error || 'Something went wrong. Please try again.',
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setResponseMessage({
        type: 'error',
        text: 'Failed to send your message. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-modal-title"
      data-lenis-prevent
      className={`fixed inset-0 m-auto max-h-[min(92dvh,720px)] w-[min(960px,calc(100%-24px))] overflow-y-auto rounded-[28px] border-0 bg-[var(--cream)] p-0 text-[var(--charcoal)] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.7)] backdrop:bg-black/70 backdrop:backdrop-blur-md ${noScrollbar}`}
      onCancel={() => setIsOpen(false)}
      onClose={() => setIsOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <button
        type="button"
        autoFocus
        aria-label="Close enquiry form"
        className="absolute top-4 right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full border border-[var(--charcoal)]/15 bg-[var(--cream)] text-xl leading-none text-[var(--charcoal)] transition-colors hover:bg-[var(--charcoal)] hover:text-[var(--cream)]"
        onClick={() => setIsOpen(false)}
      >
        <span aria-hidden="true">&times;</span>
      </button>

      <div className="grid min-h-full md:min-h-[620px] md:grid-cols-[5fr_7fr]">
        {/* ───────── Brand side ───────── */}
        <aside className="relative flex flex-col overflow-hidden bg-[var(--charcoal)] p-6 pr-16 text-[var(--cream)] sm:p-8 sm:pr-16 md:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.28)_0%,transparent_65%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -bottom-24 size-[320px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,transparent_65%)]"
          />

          <p className="label relative m-0 mb-4 text-[var(--gold)]">Let&apos;s get started</p>
          <h2
            id="contact-modal-title"
            className="disp relative m-0 text-[clamp(32px,6vw,46px)] leading-[1.02] text-[var(--cream)]"
          >
            Tell us what you&apos;re building.
          </h2>

          <ul className="relative m-0 mt-8 hidden list-none flex-col gap-3.5 p-0 md:flex">
            {contactPromises.map((promise) => (
              <li key={promise} className="flex items-start gap-3 text-[15px] leading-snug text-[var(--cream)]/80">
                <span
                  aria-hidden
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--gold)]/20 text-[11px] font-bold text-[var(--gold)]"
                >
                  ✓
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <div className="relative mt-auto hidden border-t border-[var(--cream)]/15 pt-6 md:block">
            <p className="label m-0 mb-1.5 text-[var(--cream)]/55">Prefer to talk directly?</p>
            <a
              className="block text-[var(--cream)] no-underline decoration-[var(--gold)] underline-offset-4 hover:underline"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            <a
              className="mt-1 block text-[var(--cream)]/80 no-underline decoration-[var(--gold)] underline-offset-4 hover:underline"
              href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
            >
              {site.phone}
            </a>
          </div>
        </aside>

        {/* ───────── Form side ───────── */}
        <div className="flex flex-col p-6 sm:p-8 md:p-10">
          {/* progress */}
          <ol aria-label={`Step ${step + 1} of ${steps.length}`} className="m-0 mb-8 grid list-none grid-cols-3 gap-2 p-0 pr-12">
            {steps.map((s, index) => (
              <li key={s.name} aria-current={step === index ? "step" : undefined}>
                <div
                  className={`h-1 rounded-full transition-colors duration-500 ${
                    index <= step ? "bg-[var(--gold)]" : "bg-[var(--charcoal)]/10"
                  }`}
                />
                <span
                  className={`mt-2.5 text-[11px] font-bold tracking-[0.12em] uppercase ${
                    index === step ? "block text-[var(--charcoal)]" : "hidden text-[var(--charcoal-soft)] sm:block"
                  }`}
                >
                  {index + 1}. {s.name}
                </span>
              </li>
            ))}
          </ol>

          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <div className="flex-1">
              {step === 0 && (
                <fieldset className="m-0 min-w-0 border-0 p-0">
                  <legend className="mb-5 p-0 text-xl font-semibold text-[var(--charcoal)]">{steps[0].title}</legend>
                  <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
                    {[...serviceOptions, "Something else"].map((option) => (
                      <label
                        key={option}
                        className="group flex min-h-16 cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--charcoal)]/15 bg-white/60 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--charcoal)]/40 has-[:checked]:border-[var(--charcoal)] has-[:checked]:bg-[var(--charcoal)] has-[:checked]:text-[var(--cream)] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[var(--gold)]/30"
                      >
                        <input
                          className="sr-only"
                          type="radio"
                          name="service"
                          value={option}
                          required
                          checked={service === option}
                          onChange={(event) => setService(event.target.value)}
                        />
                        <span className="text-sm leading-snug font-semibold">{option}</span>
                        <span
                          aria-hidden
                          className="grid size-5 shrink-0 place-items-center rounded-full border border-[var(--charcoal)]/25 text-[11px] font-bold text-transparent transition-colors group-has-[:checked]:border-[var(--gold)] group-has-[:checked]:bg-[var(--gold)] group-has-[:checked]:text-[var(--charcoal)]"
                        >
                          ✓
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 1 && (
                <div className="grid gap-5">
                  <h3 className="m-0 text-xl font-semibold text-[var(--charcoal)]">{steps[1].title}</h3>
                  <div>
                    <label className={labelClassName} htmlFor="contact-modal-name">Your name</label>
                    <input
                      className={fieldClassName}
                      id="contact-modal-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClassName} htmlFor="contact-modal-email">Email address</label>
                    <input
                      className={fieldClassName}
                      id="contact-modal-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="m-0 mb-4 text-xl font-semibold text-[var(--charcoal)]">{steps[2].title}</h3>
                  <p className="m-0 mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--charcoal)]/[0.07] px-3.5 py-1.5 text-xs font-bold tracking-[0.08em] uppercase">
                    <span className="text-[var(--gold)]">●</span>
                    {service}
                  </p>
                  <label className="sr-only" htmlFor="contact-modal-message">Project details</label>
                  <textarea
                    className={`${fieldClassName} min-h-44 resize-y`}
                    id="contact-modal-message"
                    name="message"
                    placeholder="What are you hoping to make?"
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap-reverse items-center justify-between gap-3">
              {step > 0 ? (
                <button
                  className="min-h-12 cursor-pointer rounded-full border-0 bg-transparent px-5 font-semibold text-[var(--charcoal)] transition-colors hover:bg-[var(--charcoal)]/10 disabled:opacity-50"
                  type="button"
                  onClick={() => setStep((currentStep) => currentStep - 1)}
                  disabled={isLoading}
                >
                  ← Back
                </button>
              ) : (
                <span aria-hidden="true" />
              )}

              {step < steps.length - 1 ? (
                <button 
                  className="btn min-h-12 max-[480px]:w-full max-[480px]:justify-center disabled:opacity-50" 
                  type="button" 
                  onClick={continueToNextStep}
                  disabled={isLoading}
                >
                  Continue
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button 
                  className="btn min-h-12 max-[480px]:w-full max-[480px]:justify-center disabled:opacity-50" 
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending...' : 'Send my enquiry'}
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>

            {responseMessage && (
              <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${
                responseMessage.type === 'success'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {responseMessage.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </dialog>
  );
}