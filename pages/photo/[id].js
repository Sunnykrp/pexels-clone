import Head from 'next/head'
import images from '../../data/images'
import Image from 'next/image'

export default function Photo({ image, origin }) {
  if (!image) return <p>Not found</p>

  return (
    <div>
      <Head>
        <title>{image.title} — Pexels Clone</title>
        <meta name="description" content={image.description} />
        <meta property="og:title" content={image.title} />
        <meta property="og:description" content={image.description} />
        <meta property="og:image" content={image.thumb} />
        <link rel="canonical" href={`${origin || 'http://localhost:3000'}/photo/${image.id}`} />
        <meta name="robots" content="index, follow" />

        {/* JSON-LD for ImageObject */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ImageObject",
          "contentUrl": image.url,
          "thumbnailUrl": image.thumb,
          "name": image.title,
          "description": image.description
        }) }} />
      </Head>

      <main>
        <article>
          <h1>{image.title}</h1>
          <p className="prompt">{image.prompt}</p>
          <div style={{ maxWidth: '900px' }}>
            <Image src={image.url} alt={image.alt} width={1200} height={800} style={{ width: '100%', height: 'auto' }} />
          </div>
          <p>{image.description}</p>
        </article>
      </main>
    </div>
  )
}

export async function getServerSideProps({ params, req }) {
  const image = images.find(i => i.id === params.id) || null
  const protocol = req.headers['x-forwarded-proto'] || (req.connection && req.connection.encrypted ? 'https' : 'http') || 'http'
  const host = req.headers.host || 'localhost:3000'
  const origin = `${protocol}://${host}`
  return { props: { image, origin } }
}
