// Counts visits and "Start your league" taps with PostHog. Nothing is kept on the
// phone and nobody is identified. The app has its own copy, which counts more.
const waiting = [];
let posthog = null;
const count = (event, properties) => (posthog ? posthog.capture(event, properties) : waiting.push([event, properties]));
document.addEventListener("click", (event) => {
  if (event.target.closest?.('a[href="https://play.getpickleballers.app/start"]')) count("start_tapped", { from: location.pathname });
});

/** Our own addresses keep the page and any utm_ tags. Other sites keep only their name. */
function clean(value) {
  if (typeof value === "string" && /^https?:\/\//.test(value) && URL.canParse(value)) {
    const url = new URL(value);
    if (url.origin !== location.origin) return `${url.origin}/`;
    const tags = new URLSearchParams([...url.searchParams].filter(([key]) => key.startsWith("utm_")));
    return url.origin + url.pathname + (tags.size ? `?${tags}` : "");
  }
  if (Array.isArray(value)) return value.map(clean);
  if (value === null || typeof value !== "object" || value instanceof Date) return value;
  return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, clean(v)]));
}

async function load() {
  const { token, host } = await (await fetch("/analytics.json")).json();
  if (!token) return;
  const { default: ph } = await import("/welcome/posthog-1.467.13.js");
  ph.init(token, {
    api_host: host,
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    respect_dnt: true,
    autocapture: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    before_send: (event) => event && { ...event, properties: clean(event.properties), $set: undefined, $set_once: undefined },
  });
  posthog = ph;
  waiting.splice(0).forEach((args) => count(...args));
}

// After the page is up, so counting never slows it down. Missing a visit is fine.
const later = window.requestIdleCallback ?? ((run) => setTimeout(run, 1500));
const go = () => later(() => load().catch(() => {}));
if (document.readyState === "complete") go();
else addEventListener("load", go, { once: true });
