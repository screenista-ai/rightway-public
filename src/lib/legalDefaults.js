/** Fallback copy when /public/site-settings is unreachable — mirrors backend DEFAULT_PAGES. */

export const DEFAULT_PAGES = {
  privacy: {
    badge: 'GDPR privacy notice',
    title: 'GDPR & Privacy Notice',
    versionLine: 'Version 2026-11-02 · RightWay',
    sections: [
      {
        heading: '1. Data Controller & Scope',
        body: 'RightWay acts as the data controller for personal information collected when you register, check visa eligibility, or build a CV profile. We process your data under Article 6(1)(b) GDPR for contract performance and Article 6(1)(a) for explicit consent.',
      },
      {
        heading: '2. Fact Verification & No Hallucination',
        body: 'RightWay does not invent claims. Information taken from diplomas, work certificates, and language scores stays scoped to documents you upload. Empty fields stay empty until you provide documentation.',
      },
      {
        heading: '3. Mailbox Access & Personal Dispatch',
        body: 'When connecting your Gmail or Outlook account via OAuth, RightWay only utilizes permissions required to draft and send applications that you explicitly approve. We never read incoming personal correspondence unrelated to recruitment responses, and we never sell candidate email addresses to third-party data brokers.',
      },
      {
        heading: '4. Your GDPR Rights',
        body: 'Under Articles 15–22 of the GDPR, you have the right to access your personal data, rectify inaccurate records, request erasure ("Right to be Forgotten"), and export your profile in a machine-readable JSON format. You can execute these rights directly from your Account Settings or by emailing privacy@rightway.ai.',
      },
      {
        heading: '5. Cookies',
        body: 'Essential cookies and similar storage keep sessions, security, and basic site function working. Optional analytics cookies load only after you choose Accept all on the consent banner. Advertising cookies are not used. You can change your mind by clearing site data for rightway.ai and revisiting the site to see the banner again.',
      },
    ],
  },
  terms: {
    badge: 'Platform Terms',
    title: 'Terms of Service',
    versionLine: 'Effective Date: November 2, 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing or using RightWay services, candidate portals, or employer recruiting software, you agree to these Terms of Service. If you enter this agreement on behalf of a company or other legal entity, you confirm you have authority to bind that entity.',
      },
      {
        heading: '2. Ethical Job Application Usage',
        body: 'Mass spam, forged credentials, and deceptive messages are prohibited. RightWay caps applications at 15 per user per day to protect deliverability.',
      },
      {
        heading: '3. Immigration & Legal Disclaimers',
        body: 'RightWay checks statutory thresholds such as the German EU Blue Card salary floor. These tools are not formal immigration advice. Visa decisions rest with embassies, consulates, and immigration authorities (Ausländerbehörde, IND, Migrationsverket).',
      },
      {
        heading: '4. Subscriptions & Cancellations',
        body: 'Candidate and employer subscription fees are billed in advance on a recurring monthly or annual basis. You may cancel your subscription at any time with immediate effect for future billing periods. Candidate Pro plans are backed by a 14-day money-back guarantee.',
      },
    ],
  },
  security: {
    badge: 'Defense-in-Depth Architecture',
    title: 'Security & Data Protection',
    versionLine: 'Published November 2026',
    featureCards: [
      {
        title: 'Argon2id Hashing',
        body: 'OWASP-recommended memory-hard key derivation prevents brute-force credential attacks.',
      },
      {
        title: 'Short-Lived JWTs',
        body: '15-minute access tokens with HttpOnly secure sliding refresh cookies.',
      },
      {
        title: 'AES-256 Envelope',
        body: 'Per-file envelope encryption ensures sensitive identity documents remain encrypted at rest.',
      },
    ],
    sections: [
      {
        heading: '1. Data Storage & Encryption at Rest',
        body: 'All sensitive documents, passport identity scans, and degrees are stored in private S3/local-isolated object stores protected by AES-256 envelope encryption. Decryption keys are rotated continuously and stored separately from encrypted assets.',
      },
      {
        heading: '2. Transport Security & Session Isolation',
        body: 'All traffic is strictly encrypted in transit using TLS 1.3. Refresh tokens are scoped to single devices with active session IDs (`sid`). New logins invalidate prior sessions to prevent session hijacking.',
      },
      {
        heading: '3. Continuous Audit Logging',
        body: 'Administrative actions, role privilege escalations, and GDPR data requests generate immutable records in the system `AuditLog` collection, tracking actor ID, action type, IP address, and timestamp.',
      },
    ],
  },
  why: {
    eyebrow: 'Why RightWay',
    title: 'Proof beats polish.',
    subtitle:
      'Fake claims get blacklisted. Volume burns trust. Here: confirmed facts, visa checks, you press send.',
    featureCards: [
      {
        title: 'No invented claims',
        body: 'Diploma, skill, or date missing? It stays off the CV until you confirm it.',
      },
      {
        title: 'You press send',
        body: 'Mail leaves Gmail or Outlook from your account. Cap: 15 tailored sends a day.',
      },
      {
        title: 'Visa gate first',
        body: 'Germany Blue Card floors (€50,700 general / €45,934 shortage, 2026) and sponsor checks before you spend a send.',
      },
    ],
    compareHeading: 'Side by side',
    compareSubtitle: 'Auto-apply bots vs agencies vs RightWay.',
    compareRows: [
      {
        criterion: 'CV accuracy',
        bots: 'Invent skills and years to pass filters.',
        agencies: 'Junior edits. Quality swings hard.',
        rightway: 'Only facts you confirmed from documents.',
      },
      {
        criterion: 'Visa gate',
        bots: 'Blasts roles that cannot sponsor.',
        agencies: 'Ad-hoc advice. Big retainers.',
        rightway: 'Salary floors and sponsor checks before you send.',
      },
      {
        criterion: 'How mail leaves',
        bots: 'Scraper IPs. Looks like spam.',
        agencies: 'Agency forwards with commission markup.',
        rightway: 'Your Google or Microsoft mailbox. Cap 15/day.',
      },
      {
        criterion: 'Control',
        bots: 'Auto-applies without your say.',
        agencies: 'Slow. Little visibility.',
        rightway: 'You approve every draft before it goes.',
      },
      {
        criterion: 'Recruiter view',
        bots: 'Read as low-effort spam.',
        agencies: 'Fees make teams cautious.',
        rightway: 'Direct, high-intent, visa-checked.',
      },
    ],
    stepsHeading: 'Four steps',
    stepsSubtitle: 'From first upload to a contract — you stay in control.',
    steps: [
      {
        title: 'Confirm your facts',
        body: 'Upload degrees, certs, and work history. Lock each claim once.',
      },
      {
        title: 'Clear the visa floor',
        body: 'Stack, salary thresholds, and sponsorship checked before you draft.',
      },
      {
        title: 'Review and approve',
        body: 'Cover note and CV stay in your hands until you say go.',
      },
      {
        title: 'Send from your inbox',
        body: 'Replies land in your mailbox. No middleman.',
      },
    ],
  },
};
