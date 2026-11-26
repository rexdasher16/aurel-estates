"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { disclosure } from "@/lib/config";
import { buildContactMessage, whatsappUrl } from "@/lib/whatsapp";
import Field from "./ui/Field";

type Values = { name: string; phone: string; email: string; interest: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", phone: "", email: "", interest: "", message: "" };
const interests = ["Buying a property", "Renting a property", "Selling or letting my property", "Investment advice", "Something else"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  const digits = v.phone.replace(/\D/g, "");
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.phone.trim()) e.phone = "Please enter a phone number.";
  else if (!/^[+\d\s().-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15) e.phone = "Please enter a valid phone number.";
  if (v.email.trim() && !emailPattern.test(v.email.trim())) e.email = "That email address doesn't look right.";
  if (!interests.includes(v.interest)) e.interest = "Please choose what you're interested in.";
  if (v.message.trim().length < 5) e.message = "Please write a short message.";
  else if (v.message.trim().length > 600) e.message = "Please keep this under 600 characters.";
  return e;
}

export default function EnquiryForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  const change = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((c) => ({ ...c, [name]: value }));
    setErrors((c) => ({ ...c, [name]: undefined }));
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setReady(true);
    else document.getElementById(`c-${Object.keys(found)[0]}`)?.focus();
  };
  const aria = (n: keyof Values) => ({ "aria-invalid": errors[n] ? (true as const) : undefined, "aria-describedby": errors[n] ? `c-${n}-error` : undefined });

  if (ready) {
    const message = buildContactMessage({ name: values.name.trim(), phone: values.phone.trim(), email: values.email.trim(), interest: values.interest, message: values.message.trim() });
    return (
      <div className="card pop-in p-6 sm:p-8">
        <h2 className="font-display text-3xl">Ready to send</h2>
        <p className="muted mt-3 text-sm leading-6">{disclosure.whatsapp}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-md btn-primary"><MessageCircle size={18} aria-hidden="true" /> Open WhatsApp</a>
          <button type="button" className="btn btn-md btn-outline" onClick={() => setReady(false)}>Edit details</button>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="card p-6 sm:p-8">
      <h2 className="font-display text-3xl">Send an enquiry</h2>
      <p className="muted mt-2 text-sm">{disclosure.whatsapp}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Full name" error={errors.name}><input id="c-name" name="name" className="field" autoComplete="name" value={values.name} onChange={change} {...aria("name")} /></Field>
        <Field id="c-phone" label="Phone number" error={errors.phone}><input id="c-phone" name="phone" type="tel" className="field" autoComplete="tel" value={values.phone} onChange={change} {...aria("phone")} /></Field>
        <div className="sm:col-span-2"><Field id="c-email" label="Email" optional error={errors.email}><input id="c-email" name="email" type="email" className="field" autoComplete="email" value={values.email} onChange={change} {...aria("email")} /></Field></div>
        <div className="sm:col-span-2"><Field id="c-interest" label="I'm interested in" error={errors.interest}>
          <select id="c-interest" name="interest" className="field" value={values.interest} onChange={change} {...aria("interest")}><option value="">Choose one</option>{interests.map((i) => <option key={i}>{i}</option>)}</select>
        </Field></div>
        <div className="sm:col-span-2"><Field id="c-message" label="Message" error={errors.message}><textarea id="c-message" name="message" rows={4} className="field" value={values.message} onChange={change} {...aria("message")} /></Field></div>
      </div>
      <button type="submit" className="btn btn-md btn-primary mt-8">Review enquiry</button>
    </form>
  );
}
