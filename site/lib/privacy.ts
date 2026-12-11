// /privacy: the policy Google's OAuth review needs for the YouTube pipeline.
import { layout, NAV } from "./layout";

const BODY = `<body><main><div class="wrap priv">
  ${NAV}
  <h1>Marketing Engineering Pipeline: privacy policy</h1>
  <p class="mono">Last updated: 11 December 2026</p>
  <p>Marketing Engineering Pipeline is an internal tool run by Proxy Intelligence to publish and analyse videos on our own YouTube channel, Marketing Engineering. It is not offered to the public.</p>
  <h2>What it accesses</h2>
  <p>With the permission of our own channel's owner, the tool uses the YouTube Data API and YouTube Analytics API to upload and schedule our videos, update their titles, descriptions and thumbnails, and read our channel's statistics.</p>
  <h2>What it does not do</h2>
  <p>It does not access other people's YouTube accounts, does not collect data about viewers beyond the aggregated statistics YouTube provides to channel owners, and does not sell or share any data.</p>
  <h2>Storage</h2>
  <p>Access tokens are stored as encrypted secrets in our own infrastructure. Channel statistics are stored in our private repository for our own analysis.</p>
  <h2>Revoking access</h2>
  <p>Access can be removed at any time at <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.</p>
  <p>The tool's use of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
  <h2>Contact</h2>
  <p><a href="mailto:hello@useproxy.dev">hello@useproxy.dev</a></p>
</div></main></body></html>`;

export function renderPrivacyPage(): string {
  return layout(
    `<title>Privacy policy · Marketing Engineering</title><meta name="description" content="Privacy policy for the Marketing Engineering Pipeline, our internal YouTube publishing tool.">`,
    `<style>.priv { max-width: 760px } .priv h1 { margin: 32px 0 8px; font: 800 clamp(1.8rem, 4vw, 2.6rem)/1.05 var(--display) } .priv h2 { margin: 28px 0 6px; font: 700 1.05rem var(--display) } .priv p { margin: 0 0 12px }</style>`,
    BODY,
  );
}
