import React from 'react'
import { Link } from 'react-router-dom'
import LegalPage, { LegalSection, Mail, Table } from '../../components/LegalPage/LegalPage'
import { email } from '../../config/legal'

const sections: LegalSection[] = [
  {
    id: 'ours',
    title: 'Our cookies',
    body: (
      <>
        <p>They are set only when you sign in, and removed when you sign out. Sign-in does not work without them.</p>
        <Table
          label="Cookies set by Eternivity"
          head={['Name', 'What it does', 'Lasts']}
          rows={[
            [<code>access_token</code>, 'Shows Eternivity’s sites that you are signed in', 'About 15 minutes, then renewed while you use a site'],
            [<code>refresh_token</code>, 'Renews your sign-in. Only the sign-in service receives it', '7 days'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'others',
    title: 'Cookies from others',
    body: (
      <>
        <Table
          label="Cookies set by other companies"
          head={['Who', 'When', 'What for']}
          rows={[
            [<>Cloudflare: <code>__cf_bm</code>, <code>cf_clearance</code></>, 'Only if its protection needs to check a visitor', 'Tells people from bots. The first lasts 30 minutes'],
            [<>Google: <code>g_state</code> and cookies on google.com</>, 'Only after you choose Google sign-in', 'Runs Google sign-in, under Google’s own policy'],
          ]}
        />
        <p>This site does not contact Google for sign-in until you press the Google sign-in button.</p>
      </>
    ),
  },
  {
    id: 'storage',
    title: 'Storage in your browser',
    body: (
      <>
        <p>This site keeps nothing in your browser’s storage. The apps, on their own addresses, keep what they need to work:</p>
        <ul>
          <li>your settings, such as theme, text size and whether the menu is folded,</li>
          <li>your user ID, username and email address, so the app can show who is signed in,</li>
          <li>in Expense Tracker, your last balance and order of categories, and demo entries until you close the tab,</li>
          <li>in Cricket Scorer, matches you score as a guest or without signal, and a copy of the app so it opens offline.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'statistics',
    title: 'Visit statistics',
    body: (
      <p>
        We use Cloudflare Web Analytics to see which pages are visited and how fast they load. It sets no cookies and
        stores nothing in your browser. A content blocker stops it without affecting the site.
      </p>
    ),
  },
  {
    id: 'consent',
    title: 'Why there is no cookie banner',
    body: (
      <p>
        We set no advertising, tracking or statistics cookies, so there is nothing optional to accept or refuse. If that
        ever changes, we will ask first, and the optional cookies will stay off unless you say yes.
      </p>
    ),
  },
  {
    id: 'control',
    title: 'Removing cookies',
    body: (
      <p>
        Sign out, or clear the data for eternivity.com in your browser’s settings. Clearing Cricket Scorer’s data also
        removes guest matches kept on that device. For questions, write to <Mail to={email.privacy} />, or read the{' '}
        <Link to="/privacy">privacy policy</Link>.
      </p>
    ),
  },
]

export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie policy"
      intro="Eternivity uses cookies to keep you signed in, and for nothing else."
      sections={sections}
    />
  )
}
