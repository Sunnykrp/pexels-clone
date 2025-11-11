import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function ImageCard({ image }) {
  const [liked, setLiked] = useState(false)
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')

  function handleAddComment(e) {
    e.preventDefault()
    if (!text.trim()) return
    setComments(prev => [{ id: Date.now(), body: text }, ...prev])
    setText('')
  }

  // Use API proxy for reliable download behavior across browsers
  const downloadHref = `/api/download?url=${encodeURIComponent(image.url)}&name=${encodeURIComponent(image.title + '.jpg')}`

  return (
    <div className="card" role="region" aria-labelledby={`title-${image.id}`}>
      <div className="thumb">
        <Image src={image.thumb} alt={image.alt} width={600} height={400} style={{ width: '100%', height: 'auto' }} />

        <div className="actions-overlay" aria-hidden>
          <a href={downloadHref} className="btn download" aria-label={`Download ${image.title}`} download={`${image.title}.jpg`}>Download</a>
          <button type="button" className={`btn like ${liked ? 'active' : ''}`} onClick={() => setLiked(v => !v)} aria-pressed={liked} aria-label={liked ? 'Unlike' : 'Like'}>{liked ? '♥' : '♡'}</button>
        </div>
      </div>

      <div className="card-body">
        <h3 id={`title-${image.id}`} className="card-title">
          <Link href={`/photo/${image.id}`}>{image.title}</Link>
        </h3>
        <p className="prompt">{image.prompt}</p>
        <p className="description">{image.description}</p>

        <details className="comments" open>
          <summary>Comments ({comments.length})</summary>

          <form onSubmit={handleAddComment} className="comment-form" aria-label="Add comment form">
            <label htmlFor={`c-${image.id}`} className="visually-hidden">Add comment</label>
            <input id={`c-${image.id}`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment" />
            <button type="submit" className="btn small">Post</button>
          </form>

          <div className="comment-list" role="list" aria-live="polite">
            {comments.map(c => (
              <div key={c.id} role="listitem" className="comment-item">{c.body}</div>
            ))}
            {comments.length === 0 && <p className="muted">No comments yet.</p>}
          </div>
        </details>
      </div>
    </div>
  )
}
