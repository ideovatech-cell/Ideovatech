"use client";

import type { FormEvent } from "react";

import { ArrowIcon } from "@/components/ui/Icons";
import { budgetOptions, serviceOptions } from "@/data/contact";

import styles from "./ContactForm.module.css";

function SelectField({ id, name, label, options }: { id: string; name: string; label: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name}>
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
    <form className={styles.form} onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" placeholder="Your name" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="email">Work email</label>
        <input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
      </div>
      <SelectField id="service" name="service" label="Service type" options={serviceOptions} />
      <SelectField id="budget" name="budget" label="Estimated budget" options={budgetOptions} />
      <div className={styles.full}>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" placeholder="https://" autoComplete="url" />
      </div>
      <div className={styles.full}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Tell us about your project" />
      </div>
      <div className={styles.full}>
        <button className="btn" type="submit">
          Send my enquiry <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
