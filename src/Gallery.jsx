import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { STAYVISTA_URL } from './config'
import './App.css'

const galleryItems = [
  {
    id: 1,
    category: 'Outdoor & Grounds',
    label: 'OUTDOOR',
    title: 'Traditional Verandah & Grounds',
    src: '/images/outdoors/evermora-heritage-home-91a10b.jpg',
    layout: 'tall',
    photos: [
      '/images/outdoors/evermora-heritage-home-91a10b.jpg',
      '/images/outdoors/Gemini_Generated_Image_aaac5bd22ca6195f (2).png',
      '/images/outdoors/evermora-heritage-home-ab200a.jpg',
      '/images/interiors/evermora-heritage-home-19e689.webp',
      '/images/outdoors/evermora-heritage-home-021487.webp',
      '/images/outdoors/evermora-heritage-home-7b7460.jpg',
      '/images/outdoors/evermora-heritage-home-d23254.webp',
      '/images/outdoors/WhatsApp Image 2026-12-22 at 5.27.49 PM.jpeg',
      '/images/outdoors/evermora-heritage-home-e7f91a.webp'
    ]
  },
  {
    id: 2,
    category: 'Rooms & Suites',
    label: 'ROOMS & SUITES',
    title: 'Heritage Rooms & Sanctuaries',
    src: '/images/rooms/heritage-room/evermora-heritage-home-3f80e0.jpg',
    layout: 'wide',
    photos: [
      '/images/rooms/heritage-room/evermora-heritage-home-3f80e0.jpg',
      '/images/rooms/heirloom-room/Gemini_Generated_Image_b6b8b81413164e10.png',
      '/images/rooms/heritage-room/evermora-heritage-home-f88c3d.jpg',
      '/images/rooms/oak-room/evermora-heritage-home-7e40d4.jpg',
      '/images/rooms/sunlit-room/evermora-heritage-home-67a24e.jpg',
      '/images/rooms/verandah-room/evermora-heritage-home-73ca7d.webp',
      '/images/rooms/oak-room/evermora-heritage-home-70d69d.webp',
      '/images/rooms/willow-room/evermora-heritage-home-6629c2.webp',
      '/images/rooms/verandah-room/evermora-heritage-home-b6f608.jpg',
      '/images/rooms/oak-room/Gemini_Generated_Image_b6b8b81413164e10 (5).png',
      '/images/rooms/verandah-room/evermora-heritage-home-d39f68.jpg',
      '/images/rooms/willow-room/evermora-heritage-home-a8b8ef.webp',
      '/images/rooms/verandah-room/evermora-heritage-home-e5c81e.jpg',
      '/images/rooms/willow-room/evermora-heritage-home-e5fd7c.jpg',
      '/images/rooms/willow-room/Gemini_Generated_Image_b6b8b81413164e10 (2).png',
      '/images/rooms/evermora-heritage-home-bbfd45.jpg',
      '/images/rooms/evermora-heritage-home-40c80b.webp',
      '/images/rooms/evermora-heritage-home-6e1dea.jpg'
    ]
  },
  {
    id: 3,
    category: 'Interior & Living',
    label: 'INTERIORS',
    title: 'Interior Living Space',
    src: '/images/interiors/evermora-heritage-home-19e689.webp',
    layout: 'normal',
    photos: [
      '/images/interiors/evermora-heritage-home-19e689.webp',
      '/images/interiors/evermora-heritage-home-1a148f.jpg',
      '/images/interiors/evermora-heritage-home-2e9687.webp',
      '/images/interiors/evermora-heritage-home-53d58f.webp',
      '/images/interiors/evermora-heritage-home-97bd45.webp',
      '/images/interiors/evermora-heritage-home-0877fd.webp',
      '/images/interiors/evermora-heritage-home-a54a8f.webp',
      '/images/interiors/evermora-heritage-home-c1ad99.jpg'
    ]
  },
  {
    id: 4,
    category: 'Kitchen & Dining',
    label: 'DINING',
    title: 'Traditional Kitchen & Dining',
    src: '/images/interiors/evermora-heritage-home-056566.jpg',
    layout: 'normal',
    photos: [
      '/images/interiors/evermora-heritage-home-056566.jpg',
      '/images/interiors/evermora-heritage-home-c38370.webp',
      '/images/interiors/evermora-heritage-home-d42459 (1).webp',
      '/images/interiors/Gemini_Generated_Image_cf8a7429393a1583.png'
    ]
  },
  {
    id: 5,
    category: 'Rooms & Suites',
    label: 'ARCHITECTURE',
    title: 'Architectural Details',
    src: '/images/interiors/evermora-heritage-home-2e9687.webp',
    layout: 'normal',
    photos: [
      '/images/interiors/evermora-heritage-home-19e689.webp',
      '/images/interiors/evermora-heritage-home-1a148f.jpg',
      '/images/interiors/evermora-heritage-home-2e9687.webp',
      '/images/interiors/evermora-heritage-home-53d58f.webp',
      '/images/interiors/evermora-heritage-home-056566.jpg',
      '/images/interiors/evermora-heritage-home-d42459 (1).webp',
      '/images/interiors/Gemini_Generated_Image_cf8a7429393a1583.png',
      '/images/interiors/evermora-heritage-home-97bd45.webp',
      '/images/interiors/evermora-heritage-home-0877fd.webp',
      '/images/interiors/evermora-heritage-home-a54a8f.webp',
      '/images/interiors/evermora-heritage-home-c1ad99.jpg'
    ]
  },
  {
    id: 6,
    category: 'Rooms & Suites',
    label: 'ROOMS',
    title: 'Bedroom Interiors',
    src: '/images/rooms/heritage-room/evermora-heritage-home-f88c3d.jpg',
    layout: 'normal',
    photos: [
      '/images/rooms/heritage-room/evermora-heritage-home-3f80e0.jpg',
      '/images/rooms/heirloom-room/Gemini_Generated_Image_b6b8b81413164e10.png',
      '/images/rooms/heritage-room/evermora-heritage-home-f88c3d.jpg',
      '/images/rooms/oak-room/evermora-heritage-home-7e40d4.jpg',
      '/images/rooms/sunlit-room/evermora-heritage-home-67a24e.jpg',
      '/images/rooms/verandah-room/evermora-heritage-home-73ca7d.webp',
      '/images/rooms/oak-room/evermora-heritage-home-70d69d.webp',
      '/images/rooms/willow-room/evermora-heritage-home-6629c2.webp',
      '/images/rooms/verandah-room/evermora-heritage-home-b6f608.jpg',
      '/images/rooms/oak-room/Gemini_Generated_Image_b6b8b81413164e10 (5).png',
      '/images/rooms/verandah-room/evermora-heritage-home-d39f68.jpg',
      '/images/rooms/willow-room/evermora-heritage-home-a8b8ef.webp',
      '/images/rooms/verandah-room/evermora-heritage-home-e5c81e.jpg',
      '/images/rooms/willow-room/evermora-heritage-home-e5fd7c.jpg',
      '/images/rooms/willow-room/Gemini_Generated_Image_b6b8b81413164e10 (2).png'
    ]
  }
]

const categories = [
  'All Property',
  'Rooms & Suites',
  'Interior & Living',
  'Outdoor & Grounds',
  'Kitchen & Dining'
]

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All Property')
  const [lightboxItem, setLightboxItem] = useState(null)
  const [photoIndex, setPhotoIndex] = useState(0)

  // Combine all unique photos across categories for "All Property"
  const allUniquePhotos = useMemo(() => {
    const seen = new Set()
    const list = []
    galleryItems.forEach((item) => {
      item.photos.forEach((src) => {
        if (!seen.has(src)) {
          seen.add(src)
          list.push(src)
        }
      })
    })
    return list
  }, [])

  const filteredItems =
    activeCategory === 'All Property'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  const getCount = (cat) =>
    cat === 'All Property'
      ? allUniquePhotos.length
      : galleryItems.filter((item) => item.category === cat).length

  const openLightbox = (item, startIdx = 0) => {
    setLightboxItem(item)
    setPhotoIndex(startIdx)
  }

  const openAllPhotosLightbox = (startIdx = 0) => {
    setLightboxItem({
      label: 'ALL PROPERTY',
      title: 'Evermora Heritage Home',
      photos: allUniquePhotos
    })
    setPhotoIndex(startIdx)
  }

  const closeLightbox = () => {
    setLightboxItem(null)
    setPhotoIndex(0)
  }

  const photos = lightboxItem ? lightboxItem.photos || [lightboxItem.src] : []

  const showPrev = (e) => {
    e?.stopPropagation()
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  const showNext = (e) => {
    e?.stopPropagation()
    setPhotoIndex((prev) => (prev + 1) % photos.length)
  }

  useEffect(() => {
    if (!lightboxItem) return
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxItem, photos.length])

  const remainingCount = Math.max(0, allUniquePhotos.length - 5)

  return (
    <div className="em-g2-page">
      {/* Top Navbar */}
      <header className="em-front-navbar">
        <Link to="/" className="em-front-brand">
          <img
            src="/images/evermora-logo/Meshy_AI_ (4).png"
            alt="Evermora Heritage Home"
            className="em-front-brand-logo"
          />
          <img
    src="/images/evermora-logo/Meshy_AI_ (3) (1).png"
    alt="Evermora Heritage Home"
    className="em-front-brand-text-img"
  />
        </Link>

        <nav className="em-front-nav-links">
          <Link to="/#home">Home</Link>
          <Link to="/#story">Our Story</Link>
          <Link to="/#rooms">Rooms &amp; Suites</Link>
          <Link to="/#amenities">Amenities</Link>
          <Link to="/#explore">Explore</Link>
          <Link to="/gallery" className="active">
            Gallery
          </Link>
        </nav>

        <a
          href={STAYVISTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="em-front-book-btn"
        >
          BOOK YOUR STAY
        </a>
      </header>

      {/* Main Content */}
      <main className="em-g2-main">
        <div className="em-g2-breadcrumb">
          <Link to="/">← BACK TO HOME</Link>
          <span className="em-g2-bc-dot">·</span>
          <span className="em-g2-bc-current">Gallery</span>
        </div>

        <div className="em-g2-header">
          <p className="em-g2-eyebrow">
            <span className="em-g2-flourish">~</span>
            A VISUAL JOURNEY · OUR HERITAGE ESTATE
            <span className="em-g2-flourish">~</span>
          </p>
          <h1 className="em-g2-title">The Gallery</h1>
          <p className="em-g2-subtitle">
            Explore Evermora through our lens—from the warmth of our ancestral rooms and
            living spaces to our lush tropical grounds and traditional culinary corners.
          </p>
        </div>

        <div className="em-g2-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`em-g2-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat} ({getCount(cat)})
            </button>
          ))}
        </div>

        {/* ALL PROPERTY — 5-Photo Mosaic Grid */}
        {activeCategory === 'All Property' ? (
          <div className="em-mosaic-grid">
            <button
              type="button"
              className="em-mosaic-item em-mosaic-main"
              onClick={() => openAllPhotosLightbox(0)}
            >
              <img src={allUniquePhotos[0]} alt="Evermora Heritage Home" />
              <span className="em-mosaic-view-btn">
                <span aria-hidden="true">🖼</span> View Photos
              </span>
            </button>

            {allUniquePhotos.slice(1, 5).map((src, idx) => {
              const actualIndex = idx + 1
              const isLast = idx === 3

              return (
                <button
                  key={src}
                  type="button"
                  className="em-mosaic-item"
                  onClick={() => openAllPhotosLightbox(actualIndex)}
                >
                  <img src={src} alt={`Evermora view ${actualIndex + 1}`} />
                  {isLast && remainingCount > 0 && (
                    <span className="em-mosaic-more-overlay">
                      +{remainingCount} More
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        ) : (
          /* Other Category Tabs — Existing Cards */
          <div className="em-g2-grid filtered">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="em-g2-card"
                onClick={() => openLightbox(item, 0)}
              >
                <img src={item.src} alt={item.title} />
                <div className="em-g2-card-overlay">
                  <div className="em-g2-card-text">
                    <span className="em-g2-card-label">{item.label}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <span className="em-g2-plus-box">+</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      <footer className="em-g2-cta-strip">
        <span>Want to experience Evermora in person?</span>
        <a
          href={STAYVISTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="em-g2-reserve-btn"
        >
          Reserve Your Stay →
        </a>
      </footer>

      {/* Multi-Photo Lightbox with Previous & Next Buttons */}
      {lightboxItem && (
        <div className="em-g2-lightbox" onClick={closeLightbox}>
          <button
            type="button"
            className="em-g2-lb-close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            ×
          </button>

          {photos.length > 1 && (
            <button
              type="button"
              className="em-g2-lb-nav prev"
              onClick={showPrev}
              aria-label="Previous photo"
            >
              ‹
            </button>
          )}

          <div className="em-g2-lb-content" onClick={(e) => e.stopPropagation()}>
            <img src={photos[photoIndex]} alt={`${lightboxItem.title} ${photoIndex + 1}`} />
            <div className="em-g2-lb-caption">
              <span>
                {lightboxItem.label} · {photoIndex + 1} / {photos.length}
              </span>
              <h3>{lightboxItem.title}</h3>
            </div>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              className="em-g2-lb-nav next"
              onClick={showNext}
              aria-label="Next photo"
            >
              ›
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Gallery