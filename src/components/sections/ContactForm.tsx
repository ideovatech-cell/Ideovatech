"use client";

import type { FormEvent } from "react";

import { ArrowIcon } from "@/components/ui/Icons";
import { budgetOptions, serviceOptions } from "@/data/contact";

const labelClassName = "mb-[6px] block text-xs font-bold tracking-[0.14em] text-[var(--mute)] uppercase";
const fieldClassName =
  "w-full rounded-none border-0 border-b border-[var(--line)] bg-transparent py-[10px] font-[inherit] text-base text-[var(--ink)] outline-none transition-colors duration-300 focus:border-[var(--red)]";

function SelectField({ id, name, label, options }: { id: string; name: string; label: string; options: string[] }) {
  return (
    <div>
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
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send `new FormData(event.currentTarget)` to your API route or form service.
  }

  return (
    <form className="grid grid-cols-2 gap-x-6 gap-y-[26px] rounded-[20px] border border-[var(--line)] bg-[var(--paper)] p-[clamp(24px,3.4vw,44px)] max-[860px]:grid-cols-1" onSubmit={handleSubmit}>
      <div>
        <label className={labelClassName} htmlFor="name">Name</label>
        <input className={fieldClassName} id="name" name="name" type="text" placeholder="Your name" autoComplete="name" />
      </div>
      <div>
        <label className={labelClassName} htmlFor="email">Work email</label>
        <input className={fieldClassName} id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
      </div>
      <SelectField id="service" name="service" label="Service type" options={serviceOptions} />
      <SelectField id="budget" name="budget" label="Estimated budget" options={budgetOptions} />
      <div className="col-span-full">
        <label className={labelClassName} htmlFor="website">Website</label>
        <input className={fieldClassName} id="website" name="website" type="text" placeholder="https://" autoComplete="url" />
      </div>
      <div className="col-span-full">
        <label className={labelClassName} htmlFor="message">Message</label>
        <textarea className={`${fieldClassName} min-h-[110px] resize-y`} id="message" name="message" placeholder="Tell us about your project" />
      </div>
      <div className="col-span-full">
        <button className="btn" type="submit">
          Send my enquiry <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
