"use client";

import { useState, useRef, type FormEvent } from "react";

import { ArrowIcon } from "@/components/ui/Icons";
import { budgetOptions, serviceOptions } from "@/data/contact";

const labelClassName = "mb-[6px] block text-xs font-bold tracking-[0.14em] text-[var(--paper)] uppercase";
const fieldClassName =
  "w-full rounded-none border-0 border-b border-[var(--paper)] bg-transparent py-[10px] font-[inherit] text-base text-[var(--paper)] outline-none transition-colors duration-300 focus:border-[var(--gold)]";

function SelectField({ id, name, label, options }: { id: string; name: string; label: string; options: string[] }) {
  return (
    <div className="w-full">
      <label className={labelClassName} htmlFor={id}>{label}</label>
      <select className={fieldClassName} id={id} name={name}>
        <option value="">Select…</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const formData = new FormData(event.currentTarget);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        service: formData.get('service'),
        message: formData.get('message'),
        budget: formData.get('budget'),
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
        setMessage({
          type: 'success',
          text: result.message || 'Thank you for your inquiry! We will get back to you soon.',
        });
        // Reset form using ref instead of event.currentTarget
        if (formRef.current) {
          formRef.current.reset();
        }
      } else {
        setMessage({
          type: 'error',
          text: result.error || 'Something went wrong. Please try again.',
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setMessage({
        type: 'error',
        text: 'Failed to send your message. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form ref={formRef} className="grid grid-cols-1 gap-x-6 gap-y-[26px] rounded-[20px] border border-[var(--cream)] bg-[var(--cream)] p-[clamp(24px,3.4vw,44px)] max-[860px]:grid-cols-1" onSubmit={handleSubmit}>
      <div className="text-[var(--paper)] ">
        <label className={labelClassName} htmlFor="name">Name</label>
        <input 
          className={fieldClassName} 
          id="name" 
          name="name" 
          type="text" 
          placeholder="Your name" 
          autoComplete="name"
          required
          disabled={isLoading}
        />
      </div>
      <div>
        <label className={labelClassName} htmlFor="email">Work email</label>
        <input 
          className={fieldClassName} 
          id="email" 
          name="email" 
          type="email" 
          placeholder="you@company.com" 
          autoComplete="email"
          required
          disabled={isLoading}
        />
      </div>
      <div className="w-full">
        <SelectField id="service" name="service" label="Service type" options={serviceOptions} />
      </div>
      <div className="w-full">
        <SelectField id="budget" name="budget" label="Budget (optional)" options={budgetOptions} />
      </div>
      <div className="col-span-full">
        <label className={labelClassName} htmlFor="message">Message</label>
        <textarea 
          className={`${fieldClassName} min-h-[110px] resize-y`} 
          id="message" 
          name="message" 
          placeholder="Tell us about your project"
          required
          disabled={isLoading}
        />
      </div>

      {message && (
        <div className={`col-span-full p-3 rounded-lg text-sm font-medium ${
          message.type === 'success'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {message.text}
        </div>
      )}

      <div className="col-span-full">
        <button 
          className="btn disabled:opacity-50 disabled:cursor-not-allowed" 
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Sending...' : 'Send my enquiry'} <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
