import posthog from 'posthog-js';

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

// Anonymous visit counting: cookieless and without person profiles, so no
// consent banner is needed. Without the env vars production stays a no-op.
if (token && host) {
  posthog.init(token, {
    api_host: host,
    // The host can be a proxy on our own domain; links back to PostHog need the real one.
    ui_host: 'https://us.posthog.com',
    defaults: '2026-08-30',
    cookieless_mode: 'always',
    person_profiles: 'never',
    // Autocapture keeps click counts but never the text or attributes clicked.
    mask_all_text: true,
    mask_all_element_attributes: true,
  });
  // One PostHog project holds every app, so each event says which one sent it.
  posthog.register({ app: 'resume' });
} else if (process.env.NODE_ENV === 'development') {
  const name = token
    ? 'NEXT_PUBLIC_POSTHOG_HOST'
    : 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN';
  console.error(
    `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`
  );
}
