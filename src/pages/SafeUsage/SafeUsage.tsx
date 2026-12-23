import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage, { LegalSection, Mail } from '../../components/LegalPage/LegalPage'
import { email } from '../../config/legal'

const sections: LegalSection[] = [
  {
    id: 'allowed',
    title: 'What you may do',
    body: (
      <ul>
        <li>Keep and organise your own data for lawful purposes.</li>
        <li>Use your account on your own devices.</li>
        <li>Share through the features made for it, such as live match links and shared task lists.</li>
      </ul>
    ),
  },
  {
    id: 'forbidden',
    title: 'What you must not do',
    body: (
      <ul>
        <li>Break the law, for example with fraud, money laundering or tax evasion.</li>
        <li>Enter false data to deceive someone.</li>
        <li>Use another person’s account or data without permission, pretend to be someone else, or let others use your account.</li>
        <li>
          Share anything that is obscene, hateful, defamatory, harmful to children, invades someone’s privacy, infringes
          their rights, spreads information you know to be false, or threatens public order or national security.
        </li>
        <li>Harass, threaten or harm anyone.</li>
        <li>Upload malware, or try to break, overload or get around our security and limits.</li>
        <li>Test our systems for weaknesses without written permission.</li>
        <li>Collect data with bots, or resell the service without a written agreement.</li>
      </ul>
    ),
  },
  {
    id: 'money',
    title: 'Money and other people’s data',
    body: (
      <ul>
        <li>You are responsible for the figures you enter. The apps are not financial, tax or legal advice.</li>
        <li>Do not store another person’s bank details or other personal data unless they agreed.</li>
        <li>If you use an app for business, following the rules for that business is up to you.</li>
      </ul>
    ),
  },
  {
    id: 'safe',
    title: 'Keeping your account safe',
    body: (
      <ul>
        <li><strong>Turn on two-step sign-in</strong> on your account page. It works with any authenticator app.</li>
        <li><strong>Use a long password</strong> that you use nowhere else.</li>
        <li><strong>Never share your password or codes.</strong> We will not ask for them.</li>
        <li><strong>Sign out on shared devices.</strong></li>
        <li><strong>Use an email address you can still open,</strong> because password resets go there.</li>
      </ul>
    ),
  },
  {
    id: 'action',
    title: 'If someone breaks these rules',
    body: (
      <p>
        Depending on how serious it is, we may warn them, remove what they shared, or suspend or close the account, as the{' '}
        <Link to="/terms">terms and conditions</Link> describe. We report crimes to the authorities when the law requires it.
      </p>
    ),
  },
  {
    id: 'report',
    title: 'Reporting a problem',
    body: (
      <ul>
        <li>Security problems: <Mail to={email.security} /></li>
        <li>Abuse, or something that should be taken down: <Mail to={email.abuse} /></li>
        <li>Anything else: <Mail to={email.general} /></li>
      </ul>
    ),
  },
]

export default function SafeUsage() {
  return (
    <LegalPage
      title="Safe usage policy"
      intro="What is and is not allowed on Eternivity, and how to keep your account safe. It is part of the terms and conditions."
      sections={sections}
    />
  )
}
