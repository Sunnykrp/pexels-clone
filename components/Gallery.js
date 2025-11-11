import React, { useState } from 'react'
import ImageCard from './ImageCard'

// Gallery shows images in a grid and provides a visible "Load more" button by default.
// If you want automatic infinite-loading, pass enableInfinite={true} and implement
// IntersectionObserver externally.
export default function Gallery({ images, pageSize = 6 }) {
  const [visible, setVisible] = useState(pageSize)

  if (!images || images.length === 0) {
    return <p className="empty">No images found.</p>
  }

  const visibleImages = images.slice(0, visible)

  return (
    <>
      <div className="gallery">
        {visibleImages.map(img => (
          <article key={img.id} className="card-article">
            <ImageCard image={img} />
          </article>
        ))}
      </div>

      {visible < images.length && (
        <div style={{ textAlign: 'center', margin: 20 }}>
          <button type="button" className="btn" onClick={() => setVisible(v => Math.min(images.length, v + pageSize))}>Load more</button>
        </div>
      )}
    </>
  )
}
