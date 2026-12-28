import type { Metadata } from 'next'
import Link from 'next/link'

import { absoluteUrl, siteConfig } from '@/lib/site'

const description =
  'What this website collects, which services handle it, how cookies and advertising work here, and how to ask for your data to be deleted.'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description,
  alternates: { canonical: absoluteUrl('/privacy') },
  openGraph: {
    title: 'Privacy Policy',
    description,
    url: absoluteUrl('/privacy'),
    type: 'website',
    images: [siteConfig.ogImage]
  }
}

export default function PrivacyPage() {
  return (
    <section className='pb-24 pt-40'>
      <div className='container max-w-3xl'>
        <h1 className='title'>Privacy Policy</h1>
        <p className='mt-3 text-xs text-muted-foreground'>
          Last updated: December 28, 2026
        </p>

        <div className='prose mt-12 dark:prose-invert'>
          <p>
            This is the personal website and blog of {siteConfig.fullName}. You
            can read all of it without an account. This page explains what is
            collected when you visit or contact me, and who handles it.
          </p>

          <h2>What is collected</h2>

          <h3>When you use the contact form</h3>
          <p>
            The form sends me your name, email address and message. I use them
            to reply to you. The form is handled by{' '}
            <a href='https://web3forms.com/privacy'>Web3Forms</a>, which emails
            the message to me and keeps a copy. Web3Forms says it may also store
            your IP address, browser details, the time and the page you came
            from, and that by default it{' '}
            <a href='https://docs.web3forms.com/getting-started/faq'>
              deletes submissions after three years
            </a>
            .
          </p>

          <h3>When you visit a page</h3>
          <p>
            The site is hosted on GitHub Pages. GitHub{' '}
            <a href='https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages'>
              logs visitors&apos; IP addresses for security purposes
            </a>
            . I don&apos;t have access to those logs.
          </p>

          <h3>Newsletter</h3>
          <p>
            Newsletter sign-up is switched off at the moment, so the form under
            each post does not collect anything.
          </p>

          <h2>Cookies and local storage</h2>
          <p>
            This site does not currently set analytics or advertising cookies.
            If you change between the light and dark theme, your choice is saved
            in your browser&apos;s local storage. It stays on your device, and
            you can remove it by clearing your browser data.
          </p>

          <h2>Advertising</h2>
          <p>
            The site does not show ads today. I may add Google AdSense in the
            future. If I do, this is what will apply:
          </p>
          <ul>
            <li>
              Third-party vendors, including Google, use cookies to serve ads
              based on your previous visits to this website or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its
              partners to serve ads to you based on your visits to this site and
              other sites on the internet.
            </li>
            <li>
              You can opt out of personalised advertising in{' '}
              <a href='https://adssettings.google.com'>Google Ads Settings</a>.
              You can also opt out of some other vendors&apos; use of cookies
              for personalised advertising at{' '}
              <a href='https://www.aboutads.info/choices'>aboutads.info</a>.
            </li>
            <li>
              Where the law requires consent for these cookies, you will be
              asked before they are used.
            </li>
          </ul>
          <p>
            Google explains more in{' '}
            <a href='https://policies.google.com/technologies/partner-sites'>
              how Google uses information from sites that use its services
            </a>
            .
          </p>

          <h2>Links to other sites</h2>
          <p>
            Posts and project pages link to other websites. Their own privacy
            policies apply once you leave this site.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask what I hold about you, or ask me to correct or delete
            it. Email{' '}
            <a href='mailto:usamadevio@gmail.com'>usamadevio@gmail.com</a> from
            the address you used, so I can find your message. I don&apos;t sell
            personal information.
          </p>

          <h2>Children</h2>
          <p>
            This site is written for developers and founders. It is not aimed at
            children under 13, and I don&apos;t knowingly collect their
            information.
          </p>

          <h2>Changes</h2>
          <p>
            If this policy changes, I will update this page and the date at the
            top. Questions are welcome through the{' '}
            <Link href='/contact'>contact page</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
