import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage, { Complaints, LegalSection, Mail, OperatorDetails } from '../../components/LegalPage/LegalPage'
import { email, operator } from '../../config/legal'

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'The agreement',
    body: (
      <>
        <p>
          These terms are a contract between you and the person below, called “we” here. They cover this site, your account and the apps:
          Expense Tracker, Password Vault, Cricket Scorer and Task Reminder. The{' '}
          <Link to="/safe-usage">safe usage policy</Link> is part of them. The <Link to="/privacy">privacy policy</Link>{' '}
          explains how we use personal data.
        </p>
        <OperatorDetails />
      </>
    ),
  },
  {
    id: 'account',
    title: 'Your account',
    body: (
      <ul>
        <li>You must be 18 or older and able to enter into a contract.</li>
        <li>Give an email address that is yours. We check it with a code and use it to reset your password.</li>
        <li>Keep your password and codes to yourself, and tell us at <Mail to={email.security} /> if someone else may have used your account.</li>
        <li>One account opens every app. You can stop at any time and delete it on your <Link to="/profile">account page</Link>.</li>
      </ul>
    ),
  },
  {
    id: 'price',
    title: 'Price',
    body: (
      <p>
        Eternivity is free today. We take no payments and ask for no card. If we ever offer something paid, you will see
        the full price and terms first, and nothing is charged unless you agree. See the{' '}
        <Link to="/refunds">refund policy</Link>.
      </p>
    ),
  },
  {
    id: 'content',
    title: 'What you put in',
    body: (
      <>
        <p>
          Your entries stay yours. You allow us to store, process and show them only as far as needed to run the apps for
          you and for the people you share with.
        </p>
        <p>
          You are responsible for having the right to add them. Before you add another person’s details, such as a
          player’s name, picture or date of birth, or share a public match link, get their permission. For a child, get a
          parent’s.
        </p>
      </>
    ),
  },
  {
    id: 'apps',
    title: 'What to know about each app',
    body: (
      <ul>
        <li><strong>Expense Tracker</strong> is a record-keeping tool. It is not financial, tax or legal advice. Check imported statements and totals against your bank’s own records.</li>
        <li><strong>Password Vault</strong> cannot be opened without your master password. If you forget it, neither you nor we can recover what is inside. Keep another copy of anything you cannot afford to lose.</li>
        <li><strong>Cricket Scorer</strong> shows what the scorer enters. Its results are not official unless your league says so.</li>
        <li><strong>Task Reminder</strong> can be late or fail, for example when you are offline or an email is delayed. Do not rely on it alone for medicine, safety or legal deadlines.</li>
      </ul>
    ),
  },
  {
    id: 'rules',
    title: 'What is not allowed',
    body: (
      <p>
        Do not break the law, harm or impersonate others, share content you have no right to share, get into other
        people’s accounts, or disrupt the service. The <Link to="/safe-usage">safe usage policy</Link> has the full list.
      </p>
    ),
  },
  {
    id: 'ownership',
    title: 'Ownership and other brands',
    body: (
      <>
        <p>
          As far as the law protects them, the Eternivity name, logos, design and software belong to us or to those who
          license them to us. You may use the apps, but not copy or resell them.
        </p>
        <p>
          Google, HDFC Bank, GitHub and other names mentioned on the site belong to their owners. We mention them only to
          say what the apps work with or as examples. They do not sponsor or endorse Eternivity.
        </p>
        <p>
          The site also uses open-source software and fonts under <a href="/third-party-licenses.txt">their own licences</a>.
        </p>
        <p>If you think something on Eternivity infringes your rights, write to <Mail to={email.general} />.</p>
      </>
    ),
  },
  {
    id: 'ending',
    title: 'Changes, breaks and closing accounts',
    body: (
      <>
        <p>
          When you delete your account it closes at once, and after 14 days it is erased with everything in the apps.
          Until then you can sign in and keep it.
        </p>
        <p>
          We may change, pause or end an app. If we end one, we give reasonable notice so you can take your data out,
          unless the law or a security problem prevents it.
        </p>
        <p>
          We may suspend or close an account that breaks these terms. We tell you why and how to object, before we act if
          we can, or soon after if the matter is urgent.
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    title: 'Responsibility',
    body: (
      <>
        <p>
          We provide Eternivity with reasonable care, but as it is and as available. We do not promise that it will
          always be available, free of errors, or right for a particular purpose.
        </p>
        <p>
          As far as the law allows, we are not liable for indirect losses, for lost profit or data, or for losses you
          could have avoided by following these terms, and our total liability is limited to what you paid us in the 12
          months before the claim.
        </p>
        <p>
          <strong>These limits do not apply where the law forbids them,</strong> for example for fraud or for harm we cause
          on purpose, and they do not take away your rights as a consumer or over your personal data.
        </p>
      </>
    ),
  },
  { id: 'complaints', title: 'Complaints', body: <Complaints /> },
  {
    id: 'law',
    title: 'Law and disputes',
    body: (
      <p>
        Write to us first, so we can try to settle it. The law of India applies
        {operator.courts ? `, and the courts of ${operator.courts} have jurisdiction` : ''}. If you are a consumer, you keep
        the protection of the law where you live and may go to the courts or consumer bodies there.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We change the date at the top when these terms change. If a change matters to you, we tell you before it applies.
        If you do not agree, you can close your account.
      </p>
    ),
  },
]

export default function Terms() {
  return (
    <LegalPage
      title="Terms and conditions"
      intro="The rules for using Eternivity, what you can expect from us, and what we expect from you."
      sections={sections}
    />
  )
}
