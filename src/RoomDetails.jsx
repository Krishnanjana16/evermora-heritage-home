import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { roomsData } from './roomsData'
import { STAYVISTA_URL } from './config'
import './App.css'

function RoomDetails() {
  const { slug } = useParams()
  const foundIndex = roomsData.findIndex((r) => r.slug === slug)
  const roomIndex = foundIndex !== -1 ? foundIndex : 0
  const room = roomsData[roomIndex]

  const prevRoom = roomsData[(roomIndex - 1 + roomsData.length) % roomsData.length]
  const nextRoom = roomsData[(roomIndex + 1) % roomsData.length]

  const [activeImage, setActiveImage] = useState(room.image)

  useEffect(() => {
    setActiveImage(room.image)
    window.scrollTo(0, 0)
  }, [slug, room.image])

  return (
    <div className="em-room-detail-page">
      

      <main className="em-rd-v2-main">
        <div className="em-rd-breadcrumb">
          <a href="/#rooms">← BACK TO ROOMS & SUITES</a>
          <span>›</span>
          <span>Rooms &amp; Suites / {room.name}</span>
        </div>

        <section className="em-rd-v2-hero">
          <div className="em-rd-v2-intro">
            <p className="em-rd-wing">{room.wing}</p>
            <h1
              className="em-rd-v2-title"
              style={{ color: '#2f2a22', opacity: 1, visibility: 'visible' }}
            >
              {room.name}
            </h1>
            <p className="em-rd-v2-tagline">
              {room.tagline ||
                'An authentic sanctuary of carved timber, terracotta, and traditional Kerala hospitality.'}
            </p>

            <div className="em-rd-pills">
              {room.pills.map((pill) => (
                <span key={pill} className="em-rd-pill-soft">
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="em-rd-v2-gallery">
            <div className="em-rd-v2-hero-img">
  <img key={activeImage} src={activeImage} alt={room.name} />
</div>

            <div className="em-rd-v2-thumbs">
              {room.gallery.slice(0, 5).map((img, i) => (
                <button
                  key={i}
                  type="button"
                  className={`em-rd-thumb ${activeImage === img ? 'active' : ''}`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt={`${room.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="em-rd-v2-details">
          <div className="em-rd-v2-col">
            <p className="em-rd-section-label">THE STORY &amp; CHARACTER</p>
            <p className="em-rd-v2-story">{room.description}</p>
          </div>

          <div className="em-rd-v2-col">
            <p className="em-rd-section-label">AMENITIES &amp; COMFORT</p>
            <div className="em-rd-v2-amenities">
              {room.highlights.map((item) => (
                <div key={item.title} className="em-rd-highlight-item">
                  <span className="em-rd-hl-icon">{item.icon}</span>
                  <div>
                    <h4 style={{ color: '#2f2a22' }}>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="em-rd-v2-col">
            <div className="em-rd-spec-card">
              <p className="em-rd-section-label">ROOM SPECIFICATIONS &amp; EXPERIENCE</p>
              <p>
                <strong>Check-in:</strong> 2:00 PM &nbsp;·&nbsp;{' '}
                <strong>Check-out:</strong> 11:00 AM
              </p>
              <p>
                <strong>Occupancy:</strong> {room.occupancy || 'Ideal for 2 adults (max 3)'}
              </p>
              <p>
                <strong>View:</strong> {room.view || 'Inner courtyard gardens & coconut palms'}
              </p>
            </div>
          </div>
        </section>

        <div className="em-rd-v2-nav">
          <Link to={`/rooms/${prevRoom.slug}`} className="em-rd-nav-link">
            ← Previous Room: {prevRoom.name}
          </Link>
          <span>·</span>
          <Link to={`/rooms/${nextRoom.slug}`} className="em-rd-nav-link">
            Next Room: {nextRoom.name} →
          </Link>
        </div>
      </main>
    </div>
  )
}

export default RoomDetails