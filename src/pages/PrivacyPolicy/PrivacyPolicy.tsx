import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage, { Complaints, LegalSection, Mail, OperatorDetails, Table } from '../../components/LegalPage/LegalPage'
import { email } from '../../config/legal'

const sections: LegalSection[] = [
  {
    id: 'who',
    title: 'Who is responsible',
    body: (
      <>
        <p>
          The person below runs this site, the sign-in service and the four apps, and decides how your data is used.
          “We” means them. This policy covers all of these services.
        </p>
        <OperatorDetails />
      </>
    ),
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <h3>Your account</h3>
        <ul>
          <li><strong>What you give us:</strong> username, email address and password. The password is stored only as a bcrypt hash.</li>
          <li>
            <strong>If you use Google sign-in:</strong> Google sends your name, email address, Google account number and
            the address of your profile picture. We keep the email, the account number and the picture’s address. Your
            name is used only if we need it to suggest a username.
          </li>
          <li><strong>If you turn on two-step sign-in:</strong> the key shared with your authenticator app, stored encrypted.</li>
          <li><strong>Each sign-in:</strong> when it started, when it was last used, and your browser and device type as the browser reports them.</li>
          <li><strong>Which apps you have:</strong> the plan and status shown on your account page.</li>
        </ul>

        <h3>What you put into each app</h3>
        <ul>
          <li>
            <strong>Expense Tracker:</strong> expenses, income, balances, bills, budgets, goals, notes and receipt
            pictures. If you import a bank statement we read the entries from the PDF. If you choose to save the
            statement’s password, it is stored encrypted.
          </li>
          <li>
            <strong>Password Vault:</strong> passwords, website names, usernames, notes and security questions, encrypted
            in your browser before they reach us. We never receive your master password. Details of entries saved by an
            older version are encrypted the next time you unlock the vault. An activity log records what was done, when,
            and from which IP address and browser.
          </li>
          <li>
            <strong>Cricket Scorer:</strong> teams, players, matches and scores. A player can have a name, picture
            address, playing style and date of birth, if you add them.
          </li>
          <li>
            <strong>Task Reminder:</strong> tasks, notes, reminders, shared lists and your time zone. If you connect Google
            Calendar, we also keep that Google email address and an encrypted access key.
          </li>
        </ul>

        <h3 id="voice">If you speak instead of type</h3>
        <p>
          Expense Tracker and Task Reminder can fill in an entry from what you say. We never receive or store your
          audio, only the text you choose to save. Where your device supports it, speech is turned into text on the
          device. Otherwise your browser’s or phone’s speech service, such as Google’s, Apple’s or Microsoft’s, may
          receive the audio under its own privacy policy. We ask before using that service.
        </p>

        <h3>What arrives by itself</h3>
        <ul>
          <li><strong>Server records:</strong> IP address, time and errors, used to run the service and to slow down password guessing.</li>
          <li>
            <strong>Visit statistics:</strong> Cloudflare Web Analytics counts page views, the page you came from,
            browser type, country and loading speed. It uses no cookies, and Cloudflare says it does not
            fingerprint visitors.
          </li>
          <li><strong>Emails you send us.</strong></li>
        </ul>
        <p>We do not ask for your phone number, address, date of birth, or card details, and we do not buy data about you.</p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'Why we use it',
    body: (
      <>
        <Table
          label="Purposes and legal grounds"
          head={['Purpose', 'Data', 'Ground']}
          rows={[
            ['Create your account and sign you in', 'Account data, sign-in records', 'Your consent, and the contract with you'],
            ['Run the apps you use', 'What you put into them', 'Your consent, and the contract with you'],
            ['Check that your email address is yours, send password resets, and the reminders, reports and alerts you can turn off in the apps', 'Email address and the related entries', 'Your consent, and the contract with you'],
            ['Keep accounts safe and find faults', 'Server records, sign-in records', 'Our legitimate interest in a secure service, and legal duties'],
            ['See which pages are used and how fast they load', 'Visit statistics', 'Our legitimate interest in improving the site'],
            ['Answer you', 'Your message', 'Your request'],
          ]}
        />
        <p>
          We do not sell or rent your data, show adverts, build advertising profiles, or make automated decisions that
          have legal effects for you.
        </p>
      </>
    ),
  },
  {
    id: 'share',
    title: 'Who else receives it',
    body: (
      <>
        <ul>
          <li>
            <strong>Cloudflare</strong> carries traffic between you and our servers, protects them and provides the visit
            statistics. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a>.
          </li>
          <li>
            <strong>Google</strong> handles sign-in and Calendar if you use them, shows the profile picture of people who
            signed in with Google, and delivers the emails we send. See{' '}
            <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.
          </li>
          <li>
            <strong>People you share with:</strong> anyone with a Cricket Scorer live link can see that match and its
            players’ names, and members of a shared task list can see its tasks and your
            name there, which is the first part of your email address if you have no other.
          </li>
          <li><strong>Authorities,</strong> when the law requires it.</li>
        </ul>
        <p>These companies may process data in countries other than yours.</p>
        <h3>Who can see it here</h3>
        <p>
          Only the person who runs Eternivity, named at the top. They can look at account data, server records and what is
          stored in Expense Tracker, Cricket Scorer and Task Reminder, and do so only to find faults, keep the service safe
          or help you. The tool for this needs a second sign-in code, can only read, and records every look. It does not
          show passwords, sign-in keys, receipt pictures or anything you keep in Password Vault.
        </p>
        <h3>Google user data</h3>
        <p>
          Eternivity’s use and transfer of information received from Google APIs follows the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>,
          including the Limited Use requirements. Calendar access covers only the calendar that Task Reminder creates. It
          is used to show your tasks there and for nothing else. You can disconnect it in Task Reminder or in your Google
          account.
        </p>
      </>
    ),
  },
  {
    id: 'keep',
    title: 'How long we keep it',
    body: (
      <ul>
        <li><strong>Account and app data:</strong> until you delete it or delete your account.</li>
        <li>
          <strong>When you delete your account:</strong> it closes at once in every app. For 14 days you can sign in and
          keep it. Then your account and everything in the apps is erased, at the latest 30 days after you asked, and
          from any backup copies within 90 days, unless the law makes us keep something longer.
        </li>
        <li><strong>Items you delete in Cricket Scorer:</strong> hidden at once, and erased with your account or when you ask.</li>
        <li><strong>Sign-in records:</strong> deleted after the sign-in expires, normally 7 days after it was last renewed.</li>
        <li><strong>Sign-ups that are not finished:</strong> kept for up to 30 minutes after we send the code, in the server’s memory only, then dropped.</li>
        <li><strong>Password reset links:</strong> valid for 30 minutes, then deleted by a daily clean-up.</li>
        <li><strong>Server records:</strong> as long as security and the law require.</li>
      </ul>
    ),
  },
  {
    id: 'protect',
    title: 'How we protect it',
    body: (
      <>
        <ul>
          <li>Connections to our sites use HTTPS.</li>
          <li>Sign-in cookies cannot be read by scripts on the page.</li>
          <li>Repeated wrong passwords and codes are blocked for a while.</li>
          <li>Two-step sign-in is available to everyone.</li>
          <li>Password Vault entries are encrypted before they leave your browser.</li>
        </ul>
        <p>
          Data in the other apps is not end-to-end encrypted, so do not use them for passwords or card numbers. No
          service can promise perfect security. If a breach affects your data, we tell you without delay what happened
          and what to do, and report it to the authorities in the time the law sets.
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your choices and rights',
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what we hold about you and give you a copy,</li>
          <li>correct or complete it,</li>
          <li>delete it,</li>
          <li>stop using it, by withdrawing your consent. This is as easy as giving it, and does not affect what was done before,</li>
          <li>record someone who may use these rights for you if you die or cannot act.</li>
        </ul>
        <p>
          To delete your account in every app, sign in, open your <Link to="/profile">account page</Link> and choose
          Delete my account. Shared task lists you own end for everyone, and each task goes to the person it was
          given to or who added it. In lists owned by someone else, your tasks pass to that person.
        </p>
        <p>
          For anything else, or if you cannot sign in, write to <Mail to={email.privacy} /> from the email address on
          your account. It is free, and we answer within
          30 days. Without the data an account needs, we have to close the account.
        </p>
        <p>
          If you live in the EU, the EEA or the UK, you can also object to or restrict our use of your data, receive it
          in a portable form, and complain to your data protection authority. In India, you can complain to the Data
          Protection Board once that part of the law is in force. Other countries may give you further rights, and we
          respect those too.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Eternivity accounts are for people aged 18 or older. We do not knowingly hold an account for anyone younger. If
        you think a child has one, or that a child’s details were added to a match without a parent’s permission, write
        to <Mail to={email.privacy} /> and we will remove them.
      </p>
    ),
  },
  { id: 'cookies', title: 'Cookies', body: <p>We use only the cookies that sign-in needs. The <Link to="/cookies">cookie policy</Link> lists them.</p> },
  { id: 'complaints', title: 'Complaints', body: <Complaints /> },
  {
    id: 'changes',
    title: 'Changes',
    body: (
      <p>
        We change the date at the top when this policy changes. If a change affects how we use data you have already
        given us, we tell you first and ask for your consent where the law requires it.
      </p>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What Eternivity knows about you, why, who else sees it, and how to have it corrected or deleted."
      sections={sections}
    />
  )
}
