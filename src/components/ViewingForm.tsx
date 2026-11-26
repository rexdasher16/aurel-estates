"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { getPropertyById, properties } from "@/data/properties";
import { disclosure } from "@/lib/config";
import { attendeeOptions, emptyViewing, formatLongDate, localToday, validateViewing, viewingLimits, viewingSlots, type ViewingErrors, type ViewingValues } from "@/lib/viewing";
import { buildViewingMessage, whatsappUrl } from "@/lib/whatsapp";
import Field from "./ui/Field";

const ids = properties.map((p) => p.id);

export default function ViewingForm() {
  const params = useSearchParams();
  const preselected = properties.find((p) => p.slug === params.get("property"))?.id ?? "";
  const [values, setValues] = useState<ViewingValues>({ ...emptyViewing, propertyId: preselected });
  const [errors, setErrors] = useState<ViewingErrors>({});
  const [reviewing, setReviewing] = useState(false);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateRef.current) dateRef.current.min = localToday();
  }, [reviewing]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((c) => ({ ...c, [name]: value }));
    setErrors((c) => ({ ...c, [name]: undefined }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateViewing(values, localToday(), ids);
    setErrors(found);
    if (Object.keys(found).length === 0) setReviewing(true);
    else document.getElementById(`v-${Object.keys(found)[0]}`)?.focus();
  };

  const aria = (name: keyof ViewingValues) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `v-${name}-error` : undefined,
  });

  if (reviewing) {
    const property = getPropertyById(values.propertyId)!;
    const timeLabel = viewingSlots.find((s) => s.value === values.time)?.label ?? values.time;
    const dateLabel = formatLongDate(values.date);
    const message = buildViewingMessage({
      name: values.name.trim(), phone: values.phone.trim(), email: values.email.trim(),
      propertyTitle: property.title, reference: property.reference, dateLabel, timeLabel,
      attendees: values.attendees, message: values.message.trim(),
    });
    const rows: [string, string][] = [
      ["Property", `${property.title} (${property.reference})`], ["Name", values.name.trim()], ["Phone", values.phone.trim()],
      ["Email", values.email.trim()], ["Preferred date", dateLabel], ["Preferred time", timeLabel],
      ["Attendees", values.attendees], ["Message", values.message.trim()],
    ];
    return (
      <div className="card pop-in p-6 sm:p-8">
        <h2 className="font-display text-3xl">Review your request</h2>
        <p className="mt-3 border border-gold-deep p-4 text-sm leading-6"><strong>Not a confirmed appointment.</strong> {disclosure.viewing}</p>
        <dl className="mt-6 space-y-3">
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="hairline flex justify-between gap-6 border-b pb-3 text-sm"><dt className="muted">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-md btn-primary"><MessageCircle size={18} aria-hidden="true" /> Open WhatsApp to send request</a>
          <button type="button" className="btn btn-md btn-outline" onClick={() => setReviewing(false)}>Edit details</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <p className="border border-gold-deep p-4 text-sm leading-6"><strong>Viewing request only.</strong> {disclosure.viewing}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="v-propertyId" label="Property" error={errors.propertyId}>
            <select id="v-propertyId" name="propertyId" className="field" value={values.propertyId} onChange={handleChange} {...aria("propertyId")}>
              <option value="">Choose a property</option>
              {properties.map((p) => <option key={p.id} value={p.id}>{p.title} · {p.location}</option>)}
            </select>
          </Field>
        </div>
        <Field id="v-name" label="Full name" error={errors.name}>
          <input id="v-name" name="name" className="field" autoComplete="name" maxLength={viewingLimits.name} value={values.name} onChange={handleChange} {...aria("name")} />
        </Field>
        <Field id="v-phone" label="Phone number" error={errors.phone}>
          <input id="v-phone" name="phone" type="tel" className="field" autoComplete="tel" placeholder="+234 …" value={values.phone} onChange={handleChange} {...aria("phone")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="v-email" label="Email" optional error={errors.email}>
            <input id="v-email" name="email" type="email" className="field" autoComplete="email" maxLength={viewingLimits.email} value={values.email} onChange={handleChange} {...aria("email")} />
          </Field>
        </div>
        <Field id="v-date" label="Preferred date" error={errors.date}>
          <input id="v-date" name="date" type="date" ref={dateRef} className="field" value={values.date} onChange={handleChange} {...aria("date")} />
        </Field>
        <Field id="v-time" label="Preferred time" error={errors.time}>
          <select id="v-time" name="time" className="field" value={values.time} onChange={handleChange} {...aria("time")}>
            <option value="">Choose a time</option>
            {viewingSlots.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="v-attendees" label="Number of attendees" error={errors.attendees}>
            <select id="v-attendees" name="attendees" className="field" value={values.attendees} onChange={handleChange} {...aria("attendees")}>
              <option value="">Choose attendees</option>
              {attendeeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="v-message" label="Message" optional error={errors.message}>
            <textarea id="v-message" name="message" rows={4} className="field" maxLength={viewingLimits.message + 50} value={values.message} onChange={handleChange} {...aria("message")} />
          </Field>
        </div>
      </div>
      <button type="submit" className="btn btn-md btn-primary mt-8">Review request</button>
    </form>
  );
}
