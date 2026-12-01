// Privacy policy DRAFT. Everything in <mark>[brackets]</mark> still needs you to fill in or confirm,
// and the finished policy should be checked by a legal professional before it goes live.
// Set `draft` to false to hide the notice at the top of the page.
import { contactPanel } from "./about";

const todo = (text: string) => `<mark>[${text}]</mark>`;

export const privacy = {
  draft: true,
  updated: todo("Add the date"),
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      html: `<p>Go Camp Adventures Ltd is a family-run safari company based in Arusha, Tanzania. This policy explains what personal information we collect through this website and how we use it.</p>
<p>${todo("Add: registered company details, and any data protection registration or representative")}</p>
<p>You can reach us at <a href="mailto:${contactPanel.email}">${contactPanel.email}</a>.</p>`,
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      html: `<p><strong>When you send an enquiry.</strong> Your name, email address and message. If you choose to add them: your travel dates, number of travellers, travel style, interests, phone or WhatsApp number and the language you would like us to reply in. If you come from a trip page, we also receive which trip you asked about.</p>
<p><strong>When you contact us by email or phone.</strong> Whatever you send or tell us.</p>
<p><strong>When you sign up for our newsletter.</strong> Your email address. ${todo("Confirm: which newsletter provider you use, and whether you collect anything else")}</p>
<p><strong>When you visit the website.</strong> ${todo("Add: what your hosting provider logs, such as IP address and browser details, and for how long")}</p>`,
    },
    {
      id: "how-we-use-it",
      title: "How and why we use it",
      html: `<ul>
<li>To reply to your enquiry, plan and quote your trip, and arrange your booking.</li>
<li>To send our newsletter, only if you asked for it.</li>
<li>To run, secure and improve this website.</li>
</ul>
<p>${todo("Add: the legal basis for each use. This depends on the laws that apply to you, for example Tanzania's data protection law and, for visitors in the EU, the GDPR. Please check with a legal professional")}</p>`,
    },
    {
      id: "who-we-share-it-with",
      title: "Who we share it with",
      html: `<p>${todo("Confirm: We do not sell your personal information")}</p>
<p>We share it only with people who need it to give you what you asked for:</p>
<ul>
<li>the service that delivers our contact form messages ${todo("name it")}</li>
<li>our email, newsletter and website hosting providers ${todo("name them")}</li>
<li>the camps, lodges, guides and other suppliers involved in your trip, once you decide to book</li>
</ul>
<p>${todo("Confirm which of these apply and add any others")}</p>`,
    },
    {
      id: "where-it-is-stored",
      title: "Where your information is stored",
      html: `<p>${todo("Add: where your data is stored and processed. Go Camp Adventures is based in Tanzania and works with team members in Germany, so enquiries may be handled in both countries")}</p>`,
    },
    {
      id: "how-long-we-keep-it",
      title: "How long we keep it",
      html: `<p>${todo("Add: how long you keep enquiry, booking and newsletter information")}</p>`,
    },
    {
      id: "cookies",
      title: "Cookies and similar tools",
      html: `<p>${todo("Confirm: This website does not use advertising or tracking cookies, and does not currently use analytics. Fonts are served from our own site rather than a third party")}</p>
<p>${todo("Add: details here if you add analytics, maps, embedded videos or social media widgets later")}</p>`,
    },
    {
      id: "your-rights",
      title: "Your rights",
      html: `<p>Depending on the laws that apply, you may have the right to ask to see the personal information we hold about you, correct it, delete it, object to or restrict how we use it, withdraw your consent, and complain to a data protection authority.</p>
<p>To use any of these rights, email us at <a href="mailto:${contactPanel.email}">${contactPanel.email}</a>. ${todo("Add: how you check requests and how quickly you reply")}</p>`,
    },
    {
      id: "other-websites",
      title: "Links to other websites",
      html: `<p>Our website links to other sites, such as Instagram. We are not responsible for their privacy practices, so please read their policies.</p>`,
    },
    {
      id: "changes",
      title: "Changes to this policy",
      html: `<p>We may update this policy from time to time. The date at the top of the page shows when it was last changed.</p>`,
    },
    {
      id: "contact",
      title: "Contact",
      html: `<p>Questions about this policy? Email <a href="mailto:${contactPanel.email}">${contactPanel.email}</a>, call <a href="tel:${contactPanel.phone}">${contactPanel.phone}</a>, or write to Go Camp Adventures Ltd, ${contactPanel.location}.</p>`,
    },
  ],
};
