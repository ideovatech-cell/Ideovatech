"use client";

import type { FormEvent } from "react";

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
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send `new FormData(event.currentTarget)` to your API route or form service.
  }

  return (
    <form className="grid grid-cols-1 gap-x-6 gap-y-[26px] rounded-[20px] border border-[var(--cream)] bg-[var(--cream)] p-[clamp(24px,3.4vw,44px)] max-[860px]:grid-cols-1" onSubmit={handleSubmit}>
      <div className="text-[var(--paper)] ">
        <label className={labelClassName} htmlFor="name">Name</label>
        <input className={fieldClassName} id="name" name="name" type="text" placeholder="Your name" autoComplete="name" />
      </div>
      <div>
        <label className={labelClassName} htmlFor="email">Work email</label>
        <input className={fieldClassName} id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
      </div>
      <div className="w-full">
      <SelectField id="service" name="service" label="Service type" options={serviceOptions} />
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
