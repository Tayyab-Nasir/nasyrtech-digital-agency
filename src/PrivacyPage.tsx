import { studioContact } from '../shared/studio-locations';
import { AnalyticsChoices } from './SiteAnalytics';
import './privacy-page.css';

const topics = [
  ['analytics', 'Analytics choices'],
  ['worksheet', 'Workflow worksheet'],
  ['enquiries', 'Enquiries and meetings'],
  ['assistant', 'Studio assistant'],
  ['site-storage', 'Browser storage and media'],
  ['privacy-contact', 'Privacy questions'],
] as const;

export function PrivacyPage() {
  return (
    <article className="privacy-page" aria-labelledby="privacy-title">
      <header className="privacy-hero">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Privacy</span>
        </nav>
        <h1 id="privacy-title">Your <span>privacy</span></h1>
        <p>Choose whether to share usage counts, and see what happens to your worksheet, chat messages and project enquiries.</p>
      </header>

      <div className="privacy-layout">
        <nav className="privacy-topics" aria-labelledby="privacy-topics-title">
          <h2 id="privacy-topics-title">On this page</h2>
          <ul>{topics.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>

        <div className="privacy-content">
          <section id="analytics" aria-labelledby="privacy-analytics-title">
            <h2 id="privacy-analytics-title">Analytics choices</h2>
            <p>Usage counting is off unless you turn it on. This browser tab remembers only your yes or no choice. You can change it here at any time. Counting stays off when your browser sends Global Privacy Control or Do Not Track.</p>
            <AnalyticsChoices />
            <p>With your permission, our server counts public page opens, excluding this privacy page and error pages. For the workflow worksheet, it also counts when you open it, request a download or choose <strong>Use in my project brief</strong>.</p>
            <p>Counts are grouped by day in UTC, public page path, action and recognised worksheet link source, such as LinkedIn. Other visits are grouped as untagged. These counts exclude IP addresses, visitor IDs, full URLs, referring addresses and worksheet answers. Counting runs without analytics cookies or third-party tracking pixels.</p>
            <p>We use these totals to improve our service pages and worksheet. Google Search Console and Bing Webmaster Tools separately report how often our pages appear in search and how often people click a result. Social platforms also provide reports about activity on our profiles.</p>
            <p>Each time our server accepts a count, it removes daily totals outside the most recent 90 UTC dates. Reports may retain grouped summaries.</p>
          </section>

          <section id="worksheet" aria-labelledby="privacy-worksheet-title">
            <h2 id="privacy-worksheet-title">Workflow worksheet</h2>
            <p>Your edits and calculations stay in this tab. <strong>Download worksheet</strong> creates a text file on your device. <strong>Use in my project brief</strong> lets the enquiry form read a summary from this tab for up to one hour.</p>
            <p>You can edit or erase the summary before submitting. If the form shows a project market or a worksheet link source, you can remove those too. NasyrTech receives your brief when you agree to follow-up and send the form.</p>
          </section>

          <section id="enquiries" aria-labelledby="privacy-enquiries-title">
            <h2 id="privacy-enquiries-title">Enquiries and meetings</h2>
            <p>When you submit an enquiry, we save your name, email, phone number, selected services and project details for the team handling your request. Your brief can include a budget, company, website, package, preferred specialist, meeting time or time zone. We record the permissions you give with it.</p>
            <p>When email notifications are available, the form asks for separate permission to email you an acknowledgement and send your contact and project details to the team. The mail service may use Zoho Mail, sometimes through Supabase, or Gmail.</p>
            <p>A preferred meeting time is a request until confirmed. If calendar booking is available and you agree, your email, selected service and specialist go to Google Calendar to request an invitation.</p>
            <p>Enquiries expire after 90 days. Later form or assistant sessions remove expired records in batches. We may keep unresolved booking or delivery records while we check their status.</p>
            <p>On an assistant receipt, <strong>Download your request</strong> and <strong>Remove this request</strong> are available during the same session. Removal stops pending notices. Emails already being sent and existing calendar events need separate handling.</p>
          </section>

          <section id="assistant" aria-labelledby="privacy-assistant-title">
            <h2 id="privacy-assistant-title">Studio assistant</h2>
            <p>When AI replies are enabled, recent messages and the page or service you are viewing may go to OpenRouter and its model providers, to Groq as a fallback, or to OpenAI if selected. Use the enquiry form for your contact details. Keep passwords and payment information out of chat.</p>
            <p>This tab keeps up to 12 recent messages for 30 minutes after the last message. Choose <strong>New conversation</strong> to clear that history. The enquiry database stores submitted requests without their chat transcripts. A pending booking reference, time and specialist can remain in the tab for up to 30 minutes to help prevent a duplicate booking.</p>
          </section>

          <section id="site-storage" aria-labelledby="privacy-storage-title">
            <h2 id="privacy-storage-title">Browser storage and media</h2>
            <p>Our hosting service processes connection information to deliver the site. The enquiry form and assistant use a separate security cookie that lasts up to eight hours. When an IP address is available, the service temporarily keeps a hash of it to limit abusive requests.</p>
            <p>Your motion preference stays in your browser. This tab also remembers whether you have seen the homepage introduction. Playing an externally hosted project film or opening a live website preview connects your browser to Vimeo or the site you selected. That provider’s privacy policy applies to the connection.</p>
          </section>

          <section id="privacy-contact" aria-labelledby="privacy-contact-title">
            <h2 id="privacy-contact-title">Privacy questions</h2>
            <p>Email NasyrTech with a privacy question or a request about information you submitted. If you have an enquiry reference, include it so the team can find the right record.</p>
            <a className="privacy-email" href={`mailto:${studioContact.email}`}>{studioContact.email}</a>
          </section>
        </div>
      </div>
    </article>
  );
}
