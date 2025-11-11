import Head from 'next/head'
import images from '../data/images'
import Hero from '../components/Hero'
import Gallery from '../components/Gallery'
import React, { useState } from 'react'
import Link from 'next/link'

export default function Home({ initialImages, origin }) {
  const [query, setQuery] = useState('')

  const filtered = initialImages.filter(i => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      i.title.toLowerCase().includes(q) ||
      i.prompt.toLowerCase().includes(q)
    )
  })

  return (
    <div>
      <Head>
        <title>Pexels — Minimal Clone</title>
        <meta name="description" content="A simplified Pexels-like homepage gallery built with Next.js" />
        <meta property="og:title" content="Pexels — Minimal Clone" />
        <meta property="og:description" content="A simplified Pexels-like homepage gallery built with Next.js" />
        <meta property="og:image" content={initialImages[0]?.thumb} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={`${origin || 'http://localhost:3000'}/`} />
        <meta name="robots" content="index, follow" />
      </Head>

      <a href="#main" className="skip-link">Skip to content</a>
      <header>
        <Hero query={query} setQuery={setQuery} />
      </header>

      <main id="main" role="main">
        <section aria-label="Image gallery">
          <Gallery images={filtered} />
        </section>
      </main>

      <footer className="site-footer">
        <p>Built with Next.js — demo project.</p>
      </footer>
    </div>
  )
}

export async function getServerSideProps({ req }) {
  // SSR: provide images list and origin for canonical/meta
  const protocol = req.headers['x-forwarded-proto'] || (req.connection && req.connection.encrypted ? 'https' : 'http') || 'http'
  const host = req.headers.host || 'localhost:3000'
  const origin = `${protocol}://${host}`

  return {
    props: {
      initialImages: images,
      origin
    }
  }
}
