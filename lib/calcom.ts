// Cal.com v2 client — SERVER ONLY. Powers the booking tools the ElevenLabs
// agent calls during a conversation.
const BASE = "https://api.cal.com/v2";

function key() {
  const k = process.env.CAL_API_KEY;
  if (!k) throw new Error("CAL_API_KEY is not set");
  return k;
}
function eventTypeId() {
  const id = Number(process.env.CAL_EVENT_TYPE_ID);
  if (!id) throw new Error("CAL_EVENT_TYPE_ID is not set");
  return id;
}

/** Available slots for a date range, formatted for a voice agent to read out. */
export async function getAvailability(date?: string): Promise<string> {
  const start = date || new Date().toISOString().slice(0, 10);
  const end = date
    ? date
    : new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  const url = `${BASE}/slots?eventTypeId=${eventTypeId()}&start=${start}&end=${end}&timeZone=Europe/Istanbul`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${key()}`, "cal-api-version": "2024-09-04" },
  });
  if (!res.ok) throw new Error(`cal availability ${res.status}`);
  const j = (await res.json()) as { data?: Record<string, { start: string }[]> };
  const data = j.data ?? {};
  const days = Object.entries(data).slice(0, 3);
  if (days.length === 0) return "No available slots in that range.";
  return days
    .map(
      ([d, arr]) =>
        `${d}: ${(arr ?? []).slice(0, 5).map((s) => (s.start || "").slice(11, 16)).join(", ")}`
    )
    .join(" | ");
}

export interface BookingRow {
  uid: string;
  start: string;
  end: string | null;
  status: string;
  title: string | null;
  attendeeName: string | null;
  attendeeEmail: string | null;
}

/** List recent bookings for the dashboard. */
export async function listBookings(): Promise<BookingRow[]> {
  const res = await fetch(`${BASE}/bookings?take=100&sortStart=desc`, {
    headers: { Authorization: `Bearer ${key()}`, "cal-api-version": "2024-08-13" },
  });
  if (!res.ok) throw new Error(`cal bookings ${res.status}`);
  const j = (await res.json()) as { data?: Record<string, unknown>[] };
  return (j.data ?? []).map((b) => {
    const att = (b.attendees as { name?: string; email?: string }[] | undefined)?.[0];
    return {
      uid: String(b.uid ?? ""),
      start: String(b.start ?? ""),
      end: b.end ? String(b.end) : null,
      status: String(b.status ?? ""),
      title: b.title ? String(b.title) : null,
      attendeeName: att?.name ?? null,
      attendeeEmail: att?.email ?? null,
    };
  });
}

/** Create a booking at an ISO start time. Returns a confirmation string. */
export async function createBooking(input: {
  start: string;
  name: string;
  email: string;
  notes?: string;
}): Promise<string> {
  const res = await fetch(`${BASE}/bookings`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key()}`,
      "cal-api-version": "2024-08-13",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      start: input.start,
      eventTypeId: eventTypeId(),
      attendee: { name: input.name, email: input.email, timeZone: "Europe/Istanbul", language: "en" },
      metadata: input.notes ? { notes: input.notes } : {},
    }),
  });
  const j = (await res.json()) as { data?: { uid?: string }; error?: unknown };
  if (!res.ok || !j.data?.uid) {
    throw new Error(`cal booking failed (${res.status})`);
  }
  return `Appointment booked for ${input.start}. A confirmation email has been sent to ${input.email}.`;
}
