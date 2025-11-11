import React from 'react'

export default function Hero({ query, setQuery }) {
  return (
    <section className="hero" role="banner">
      <div className="hero-inner">
        <h1 className="hero-title">Discover free photos</h1>
        <p className="hero-sub">Explore high-quality images — minimal demo.</p>

        <form className="search-form" onSubmit={(e) => e.preventDefault()} role="search" aria-label="Search photos">
          <label htmlFor="search" className="visually-hidden">Search</label>
          <input
            id="search"
            type="search"
            placeholder="Search for photos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search photos by title or prompt"
          />
        </form>
      </div>
    </section>
  )
}
