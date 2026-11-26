export const viewingSlots: { value: string; label: string }[] = [];
for (let minutes = 9 * 60; minutes <= 17 * 60; minutes += 30) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const value = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const label = `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  viewingSlots.push({ value, label });
}

export const attendeeOptions = Array.from({ length: 8 }, (_, i) => String(i + 1));

export type ViewingValues = {
  name: string;
  phone: string;
  email: string;
  propertyId: string;
  date: string;
  time: string;
  attendees: string;
  message: string;
};
export type ViewingErrors = Partial<Record<keyof ViewingValues, string>>;

export const emptyViewing: ViewingValues = { name: "", phone: "", email: "", propertyId: "", date: "", time: "", attendees: "", message: "" };
export const viewingLimits = { name: 80, email: 120, message: 500 } as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function localToday(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function parseDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

export function formatLongDate(value: string): string {
  const date = parseDate(value);
  return date ? date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : value;
}

/** `validPropertyIds` keeps the form honest: only real sample listings can be chosen. */
export function validateViewing(values: ViewingValues, today: string, validPropertyIds: string[]): ViewingErrors {
  const errors: ViewingErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > viewingLimits.name) errors.name = "That name is too long.";

  if (!phone) errors.phone = "Please enter a phone number.";
  else if (!/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number, for example +234 705 987 6929.";
  }

  if (email && (!emailPattern.test(email) || email.length > viewingLimits.email)) errors.email = "That email address doesn't look right.";

  if (!values.propertyId) errors.propertyId = "Please choose a property.";
  else if (!validPropertyIds.includes(values.propertyId)) errors.propertyId = "Please choose one of the listed properties.";

  const date = parseDate(values.date);
  if (!values.date) errors.date = "Please choose a date.";
  else if (!date) errors.date = "That doesn't look like a valid date.";
  else if (values.date < today) errors.date = "Please choose today or a future date.";
  else if (date.getDay() === 0) errors.date = "The demo office is closed on Sundays. Please choose another day.";

  if (!values.time) errors.time = "Please choose a time.";
  else if (!viewingSlots.some((slot) => slot.value === values.time)) errors.time = "Please choose one of the times listed.";
  else if (date && date.getDay() === 6 && (values.time < "10:00" || values.time > "14:30")) {
    errors.time = "On Saturdays viewings run from 10:00 AM to 3:00 PM. Please choose a time in that window.";
  }

  if (!values.attendees) errors.attendees = "Please choose how many people will attend.";
  else if (!attendeeOptions.includes(values.attendees)) errors.attendees = "Please choose one of the options.";

  if (values.message.trim().length > viewingLimits.message) errors.message = `Please keep this under ${viewingLimits.message} characters.`;
  return errors;
}
