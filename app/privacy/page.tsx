import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/legal-page';

export const metadata: Metadata = { title: 'Privacy Policy — Oja', description: 'What personal data Oja collects, why, who sees it, and your rights.' };

const sections: LegalSection[] = [
  {
    id: 'who',
    title: 'Who we are',
    body: (
      <p>
        Oja operates an online marketplace (the “Platform”) that connects people who need local services (“Buyers”) with independent professionals
        (“Workers”) in Nigeria, and holds payment in escrow until the job is confirmed. Oja is the controller of the personal data described here.
      </p>
    ),
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <p><strong>Everyone:</strong></p>
        <ul>
          <li>Name, email address, optional phone number, and a password (stored only as a one-way hash; we cannot read it).</li>
          <li>Account security data: sign-in times, browser/device information tied to your sessions, and whether two-factor authentication is on (its secret is stored encrypted).</li>
          <li>Messages you send to other users in the in-app chat, and your booking and job history (service, date, address you give for the job, price, status).</li>
          <li>Notification preferences, and referral codes you generate or use.</li>
        </ul>
        <p><strong>Workers, additionally:</strong></p>
        <ul>
          <li>Profile details: skills, bio, location, service area, rates and service categories. These are shown on your public profile.</li>
          <li>An identity document (JPEG, PNG or PDF, up to 3 MB) that you upload for verification. It is kept in our database and is visible only to Oja staff who review verifications; it is never shown to Buyers.</li>
          <li>Payout details: bank, account number and the account name returned by our payment provider when we verify the account.</li>
        </ul>
        <p>
          <strong>Payments:</strong> card and bank-transfer details you enter to pay are collected by our payment provider (Paystack), not by Oja. We receive
          a payment reference, the amount and the outcome.
        </p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul>
        <li>To create and secure your account, and to verify your email address.</li>
        <li>To run bookings: showing Workers to Buyers, relaying messages, holding and releasing escrow, and paying Workers.</li>
        <li>To check Worker identity documents and keep the Platform safe: preventing fraud and abuse, investigating disputes, and keeping an audit log of privileged staff actions.</li>
        <li>To send service emails (confirmations, receipts, payout notices, password resets). We do not send marketing email without a separate opt-in.</li>
        <li>To meet legal, tax and accounting obligations.</li>
      </ul>
    ),
  },
  {
    id: 'basis',
    title: 'Why we are allowed to (legal bases)',
    body: (
      <p>
        Under the Nigeria Data Protection Act 2023 we rely on: performing our contract with you (running your account and bookings); our legitimate
        interests in security, fraud prevention and improving the Platform; compliance with legal obligations; and your consent where we ask for it
        (for example, optional notifications). You can withdraw consent at any time in Settings.
      </p>
    ),
  },
  {
    id: 'share',
    title: 'Who sees your data',
    body: (
      <>
        <ul>
          <li><strong>Other users:</strong> Buyers see a Worker’s public profile (name, skills, bio, general location, rating). A Worker sees what a Buyer provides for a booking, including the job address once a booking is accepted. Phone numbers and email addresses are not shown to the other party through the Platform.</li>
          <li><strong>Payment provider (Paystack):</strong> processes payments and payouts and verifies bank accounts.</li>
          <li><strong>Email provider (Resend):</strong> delivers our service emails.</li>
          <li><strong>Hosting and database providers</strong> that run the Platform on our behalf under contract.</li>
          <li><strong>Authorities</strong> where the law requires it.</li>
        </ul>
        <p>We do not sell your personal data and we do not use advertising trackers on the Platform.</p>
      </>
    ),
  },
  {
    id: 'transfer',
    title: 'International transfers',
    body: <p>Some of our providers process data outside Nigeria. Where they do, we require appropriate safeguards as the Nigeria Data Protection Act requires.</p>,
  },
  {
    id: 'storage',
    title: 'Cookies and local storage',
    body: <p>We use your browser’s local storage to keep you signed in and to remember your theme and onboarding progress. We do not use advertising or cross-site tracking cookies.</p>,
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <ul>
        <li>Account data: while your account is open.</li>
        <li>Sign-in sessions, password-reset and email-verification tokens: until they expire or are used, then deleted routinely.</li>
        <li>Booking and payment records: kept for the period Nigerian law requires for financial records, even after you delete your account. After deletion they are linked to an anonymised placeholder, not to you.</li>
        <li>Worker identity documents: deleted when the Worker account is deleted.</li>
      </ul>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <p>You can ask us to give you a copy of your data, correct it, restrict or object to some uses, and delete it. You can edit your details and change your password in the app, and delete your account in Settings.</p>
        <p>
          Deleting your account erases your name, email, phone, profile and identity document, signs you out everywhere, and replaces your messages with
          “[deleted]”. We can’t delete an account while a booking or payout is in progress, and we keep the financial records described above.
        </p>
        <p>You may also complain to the Nigeria Data Protection Commission.</p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: <p>We use encrypted connections, hashed passwords, encrypted two-factor secrets, short-lived sign-in tokens, rate limiting and role-based access for staff. No system is perfectly secure; if a breach affects you we will notify you and the regulator as the law requires.</p>,
  },
  {
    id: 'children',
    title: 'Children',
    body: <p>The Platform is for people aged 18 and over. We do not knowingly collect data from children.</p>,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: <p>If we change this policy in a way that matters, we will tell you in the app or by email before the change takes effect.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026 (draft)"
      intro={<p>This policy explains what personal data Oja collects, why, who sees it and what control you have. It is written to be read, not skimmed past.</p>}
      sections={sections}
    />
  );
}
