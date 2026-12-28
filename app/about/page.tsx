import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import authorImage from '@/public/images/authors/usamaweb.jpeg'
import { absoluteUrl, siteConfig } from '@/lib/site'

const description =
  'Usama Bin Qamar is a full-stack and AI engineer working with Next.js, Node.js, Supabase and LLM systems. What I build and what this blog covers.'

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: absoluteUrl('/about') },
  openGraph: {
    title: 'About',
    description,
    url: absoluteUrl('/about'),
    type: 'profile',
    images: [siteConfig.ogImage]
  }
}

export default function AboutPage() {
  return (
    <section className='pb-24 pt-40'>
      <div className='container max-w-3xl'>
        <h1 className='title'>About</h1>

        <Image
          src={authorImage}
          alt={siteConfig.fullName}
          width={140}
          height={140}
          className='mt-12 rounded-2xl border border-border object-cover'
          priority
        />

        <div className='prose mt-8 dark:prose-invert'>
          <p>
            I&apos;m {siteConfig.fullName}, a full-stack and AI engineer. Over
            the past 5+ years I have built web apps with Next.js, React, Node.js
            and MongoDB, and more recently AI features such as document search
            and tool-calling agents.
          </p>

          <h2>What I work on</h2>
          <ul>
            <li>
              <strong>Full-stack web apps:</strong> booking, e-commerce and
              property sites, including{' '}
              <Link href='/projects/easybook-usama007'>EasyBook</Link> and{' '}
              <Link href='/projects/e-vendor-market'>E-Vendor-Market</Link>.
            </li>
            <li>
              <strong>AI features:</strong> retrieval (RAG), agents with
              LangChain and LangGraph, and smaller tools such as{' '}
              <Link href='/projects/pro-texter-usama007'>Text Transformer</Link>
              .
            </li>
            <li>
              <strong>Lovable and Supabase apps:</strong> payments, sign-in and
              data access rules.
            </li>
          </ul>
          <p>
            You can see more on the <Link href='/projects'>projects page</Link>.
          </p>

          <h2>What this blog covers</h2>
          <p>
            I write about problems that show up when an app meets real users:
            payments that don&apos;t unlock an account, data one customer
            shouldn&apos;t see, sign-in emails that lead to the wrong place.
            Good places to start:
          </p>
          <ul>
            <li>
              <Link href='/posts/lovable-app-production-checklist'>
                Lovable app production checklist
              </Link>
            </li>
            <li>
              <Link href='/posts/stripe-webhook-not-updating-supabase'>
                Stripe webhook not updating Supabase
              </Link>
            </li>
            <li>
              <Link href='/posts/supabase-rls-not-working'>
                Supabase RLS not working
              </Link>
            </li>
          </ul>
          <p>
            Tools change quickly, so check the date on a post, and follow its
            links to the official documentation. If you find a mistake, please
            tell me and I will correct it.
          </p>

          <h2>Get in touch</h2>
          <p>
            For project work, questions or corrections, use the{' '}
            <Link href='/contact'>contact form</Link> or find me on{' '}
            <a href={siteConfig.links.github}>GitHub</a> and{' '}
            <a href={siteConfig.links.linkedin}>LinkedIn</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
