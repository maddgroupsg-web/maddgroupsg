// Shared shape of a trial booking: what the form sends, what the API checks, what lands in the Google Sheet.
export type BookingKind = "trial" | "waitlist" | "audition" | "consultation" | "enquiry";
const KINDS: BookingKind[] = ["trial", "waitlist", "audition", "consultation", "enquiry"];
export const kindLabel: Record<BookingKind, string> = { trial: "Trial", waitlist: "Waitlist", audition: "Audition enquiry", consultation: "DSA consultation", enquiry: "Enquiry" };

export type Booking = {
  kind: BookingKind;
  programme: string;
  day: string;
  time: string;
  location: string;
  ages: string;
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  childAge: string;
  message: string;
  consent: boolean;
};

const LIMITS: Partial<Record<keyof Booking, number>> = {
  programme: 120, day: 20, time: 40, location: 60, ages: 40,
  parentName: 80, phone: 20, email: 120, childName: 80, childAge: 12, message: 1000,
};

// Returns a cleaned booking, or the first problem as a sentence the form can show.
export function checkBooking(input: unknown): { ok: true; value: Booking } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Missing details." };
  const b = input as Record<string, unknown>;
  const str = (k: keyof Booking) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, LIMITS[k] ?? 200) : "");
  const value: Booking = {
    kind: KINDS.includes(b.kind as BookingKind) ? (b.kind as BookingKind) : "trial",
    programme: str("programme"), day: str("day"), time: str("time"), location: str("location"), ages: str("ages"),
    parentName: str("parentName"), phone: str("phone"), email: str("email"), childName: str("childName"),
    childAge: str("childAge"), message: str("message"), consent: b.consent !== false,
  };
  if (!value.programme) return { ok: false, error: "Please pick a class." };
  if (!value.parentName) return { ok: false, error: "Please enter the parent's name." };
  if (!/^\+?[\d\s-]{8,15}$/.test(value.phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) return { ok: false, error: "Please enter a valid email address." };
  if (!value.childName) return { ok: false, error: "Please enter your child's name." };
  if (!value.childAge) return { ok: false, error: "Please choose your child's age." };
  return { ok: true, value };
}
