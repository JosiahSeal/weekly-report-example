// Example data. The business and numbers are made up.
// Nothing typed or picked here leaves the phone.
const DAY = 864e5, noon = new Date(new Date().setHours(12, 0, 0, 0));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const back = (d, n) => new Date(new Date(d.getTime() - n * DAY).setHours(12, 0, 0, 0));

const made = back(noon, (noon.getDay() + 2) % 7);            // the latest Friday
const end = back(made, 5), start = back(end, 6);             // the full Monday to Sunday Google has counted by then
const early = end.getDate() < 10, last = new Date(end.getFullYear(), end.getMonth(), 0, 12);
const shown = early ? last : end, days = shown.getDate();    // too early in a month: show the full month before
const prev = new Date(shown.getFullYear(), shown.getMonth(), 0, 12);
const part = n => Math.round(n * (early ? 1 : days / 30)), before = iso(back(made, 28));
const pics = window.EXAMPLE_PHOTOS || [];

const me = {
  example: true, name: "Example Contracting", town: "Dawson", plan: null, paid_through: null, review_link: "#", minutes: 20, jobs: [], asks: [],
  week: {
    made: iso(made),
    numbers: {
      week: { start: iso(start), end: iso(end), calls: 4, calls_before: 3, directions: 2, directions_before: 2, quotes: 1, quotes_before: 0 },
      ranks: [["deck builder", 7, 14], ["remodeling", 11, 16], ["handyman", 15, 13]].map(([term, now, was]) =>
        ({ term, town: "Dawson", status: "ok", now, before: was, before_date: before })),
      month: { this: iso(shown).slice(0, 7), last: iso(prev).slice(0, 7), days, calls: [part(15), part(9)], directions: [part(8), part(7)], quotes: [part(4), part(2)] },
    },
    review: { count: 12, stars: 5, text: "Showed up on time and the deck looks great.", count_before: 9, since: before },
    words: { next: "Two handyman jobs go up on Google, and your gutter page goes live on the website.",
      rank: "Handyman slipped two spots. Next week we post two handyman jobs to work on it." },
  },
  work: [
    { day: iso(back(made, 1)), what: "Deck in Dawson, now on Google and your website", photos: pics },
    { day: iso(back(made, 2)), what: "Answered your new 5-star review", photos: [] },
    { day: iso(back(made, 3)), what: "Added deck repair to your services", small: "You asked for this. 20 of your 60 minutes used this month.", photos: [] },
  ],
  wins: [{ id: 1, amount: 4800 }],
};

let job = "";
export async function rpc(name, args) {
  const p = args.p || {};
  if (args.act === "job_start") { job = p.job; return 1; }
  if (args.act === "job_done") me.jobs.unshift(job);
  if (args.act === "win") me.wins.push({ id: me.wins.length + 1, amount: p.amount });
  if (args.act === "win_undo") me.wins.pop();
  if (args.act === "ask") me.asks.push(p.text);
  return me;
}
export const putPhoto = async () => {};
export const photoUrl = p => `img/${p}`;
export const session = async () => null;
export const LOCAL = true;
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const money = n => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const at = d => new Date(d.slice(0, 10) + "T12:00");
export const day = d => at(d).toLocaleDateString("en-US", { month: "long", day: "numeric" });
export const shortDay = d => at(d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
export const weekday = d => at(d).toLocaleDateString("en-US", { weekday: "short" });
export const monthName = m => at(m + "-01").toLocaleDateString("en-US", { month: "long" });
