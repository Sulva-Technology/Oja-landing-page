import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/legal-page';

export const metadata: Metadata = { title: 'Terms of Service — Oja', description: 'The rules for using Oja as a buyer or a worker, including escrow, fees and disputes.' };

const sections: LegalSection[] = [
  {
    id: 'what',
    title: 'What Oja is (and is not)',
    body: (
      <>
        <p>Oja is an online marketplace. We help Buyers find and book independent Workers and we hold the Buyer’s payment in escrow until the job is confirmed.</p>
        <p>
          Oja is not the employer of any Worker and does not perform the services. The contract for a job is between the Buyer and the Worker. We are
          responsible for running the Platform and the escrow service described below.
        </p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Accounts',
    body: (
      <ul>
        <li>You must be 18 or older and give accurate information. One person, one account.</li>
        <li>You must confirm your email address before you can pay (Buyers) or add a bank account and upload an ID (Workers).</li>
        <li>Keep your password and any two-factor device safe. You are responsible for activity on your account until you tell us it is compromised.</li>
        <li>We may suspend or close accounts that break these terms, are used for fraud, or put others at risk.</li>
      </ul>
    ),
  },
  {
    id: 'verification',
    title: 'Worker verification',
    body: (
      <p>
        A Worker shown as verified has uploaded an identity document that an Oja reviewer checked against the Worker’s profile. This is not a background or
        criminal-record check, and it is not a guarantee of skill, licence, insurance or quality. Buyers should still read reviews and use judgement.
      </p>
    ),
  },
  {
    id: 'booking',
    title: 'Bookings and escrow',
    body: (
      <ul>
        <li>A Buyer requests a booking at the Worker’s price. The Worker accepts or declines. Payment can only be made after the Worker accepts.</li>
        <li>The Buyer’s payment is taken by our payment provider and held in escrow. Neither Oja nor the Worker may use it until it is released or refunded.</li>
        <li>When the Worker marks the job delivered, the Buyer has 72 hours to confirm or open a dispute. If the Buyer does neither, the payment is released to the Worker automatically.</li>
        <li>On release, Oja deducts its fee and pays the rest to the Worker’s verified bank account. Payout timing depends on the payment provider and the bank.</li>
        <li>Before payment, either side can cancel a booking. After payment, a Worker can cancel and the Buyer is refunded in full; a Buyer who needs a refund opens a dispute (see below) so our team can review it.</li>
      </ul>
    ),
  },
  {
    id: 'fees',
    title: 'Fees',
    body: (
      <p>
        Buyers pay no platform fee on top of the job price. Oja charges Workers a fee that is a percentage of the job price (10% by default; the rate for
        a service category is shown before the Worker accepts a booking). Payment-provider charges, if any, are shown before you confirm. We will tell you
        before changing fees, and a change never applies to a booking already accepted.
      </p>
    ),
  },
  {
    id: 'disputes',
    title: 'Disputes',
    body: (
      <>
        <p>
          If something goes wrong, either side can open a dispute while the booking is paid and not yet completed. Funds stay in escrow while Oja’s team reviews what both sides
          provide (including messages sent on the Platform) and decides to either release the payment to the Worker or refund it to the Buyer. We record the decision and our reasons, and both sides are told the outcome.
        </p>
        <p>This process does not take away any rights you have under Nigerian law or your ability to go to a court or other competent authority.</p>
      </>
    ),
  },
  {
    id: 'conduct',
    title: 'Rules of conduct',
    body: (
      <ul>
        <li>Do not take payment for a Platform-introduced job outside the Platform to avoid fees or escrow, or ask others to.</li>
        <li>Do not share another person’s contact details in chat to move a deal off the Platform, harass or discriminate against anyone, or post false or misleading information, fake reviews or counterfeit documents.</li>
        <li>Do not offer or request illegal services, or try to break, probe or overload the Platform.</li>
        <li>Workers must hold any licence or permit the job legally needs and are responsible for their own taxes, tools, safety and insurance.</li>
      </ul>
    ),
  },
  {
    id: 'content',
    title: 'Your content',
    body: <p>You keep ownership of what you post (profile text, messages, reviews). You give Oja a limited licence to store and display it on the Platform so the service works. Reviews must reflect a real booking and be honest.</p>,
  },
  {
    id: 'liability',
    title: 'Our responsibility',
    body: (
      <>
        <p>We work to keep the Platform available and secure, but it is provided “as is” and may occasionally be unavailable. Oja is not liable for the quality, safety or legality of the work a Worker does, or for losses caused by a Buyer or Worker’s conduct.</p>
        <p>To the extent the law allows, Oja’s total liability to you for any claim related to the Platform is limited to the fees Oja received from the booking the claim relates to. Nothing here limits liability that cannot be limited by law.</p>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: <p>These terms are governed by the laws of the Federal Republic of Nigeria, and Nigerian courts have jurisdiction, subject to any mandatory consumer protections that apply to you.</p>,
  },
  {
    id: 'changes',
    title: 'Changes and contact',
    body: <p>We may update these terms. If a change matters, we will notify you in the app or by email before it applies; continuing to use the Platform after that means you accept it. Questions about these terms can be sent to us using the contact details on the site.</p>,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 2026 (draft)"
      intro={<p>These terms are the agreement between you and Oja when you use the Platform as a Buyer or a Worker. Please read them, especially the sections on escrow, fees and disputes.</p>}
      sections={sections}
    />
  );
}
