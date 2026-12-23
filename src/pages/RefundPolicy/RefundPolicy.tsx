import React from 'react'
import LegalPage, { Complaints, LegalSection, Mail } from '../../components/LegalPage/LegalPage'
import { email } from '../../config/legal'

const sections: LegalSection[] = [
  {
    id: 'today',
    title: 'Today everything is free',
    body: (
      <p>
        All four apps are free. We sell nothing, take no payments and never ask for card or bank details to pay us. There
        is therefore nothing to cancel or refund.
      </p>
    ),
  },
  {
    id: 'charged',
    title: 'If you were charged',
    body: (
      <p>
        A charge in Eternivity’s name did not come from us and may be fraud. Tell your bank straight away, then write to{' '}
        <Mail to={email.general} /> with the date, the amount and the name on the statement. Never send us card numbers,
        PINs or one-time codes.
      </p>
    ),
  },
  {
    id: 'later',
    title: 'If we offer something paid later',
    body: (
      <>
        <p>We will replace this page before the first payment is taken. Before you pay, you will see:</p>
        <ul>
          <li>the full price, with taxes, and whether it renews,</li>
          <li>how to cancel, and until when,</li>
          <li>when you get money back, how, and how long it takes.</li>
        </ul>
        <p>A free account will not turn into a paid one unless you choose it.</p>
      </>
    ),
  },
  { id: 'rights', title: 'Your legal rights', body: <p>Nothing here limits the refund and cancellation rights the law gives you as a consumer.</p> },
  { id: 'complaints', title: 'Complaints', body: <Complaints /> },
]

export default function RefundPolicy() {
  return (
    <LegalPage
      title="Refund policy"
      intro="Eternivity is free, so there is nothing to refund today. This page says what happens if that changes."
      sections={sections}
    />
  )
}
