import { useState, useEffect } from 'react'
import "./App.css";
import { supabase } from './lib/supabase'
import { STAYVISTA_URL } from './config'
import { Link } from 'react-router-dom'


const roomsData = [
  {
    id: 1,
    name: 'Heritage Room',
    slug: 'heritage-room',
    floor: 'ground',
    meta: 'GROUND FLOOR · SHARED BATHROOM',
    features: 'King Bed · Traditional Wood Ceiling · Courtyard View · AC · Wi-Fi',
    image:
      '/images/rooms/heritage-room/Gemini_Generated_Image_b6b8b81413164e10 (1).png'
  },
  {
    id: 2,
    name: 'Sunlit Room',
    slug: 'sunlit-room',
    floor: 'ground',
    meta: 'GROUND FLOOR · SHARED BATHROOM',
    features: 'Queen Bed · Airy Windows · Garden & Courtyard Views · AC · Wi-Fi',
    image:
      '/images/rooms/sunlit-room/evermora-heritage-home-67a24e.jpg'
  },
  {
    id: 3,
    name: 'Heirloom Room',
    slug: 'heirloom-room',
    floor: 'ground',
    meta: 'GROUND FLOOR · ATTACHED BATHROOM',
    features: 'King Bed · Attached En-Suite Bath · Heritage Furnishings · AC · Wi-Fi',
    image:
      '/images/rooms/heirloom-room/Gemini_Generated_Image_b6b8b81413164e10.png'
  },
  {
    id: 4,
    name: 'Verandah Room',
    slug: 'verandah-room',
    floor: 'first',
    meta: 'FIRST FLOOR · PRIVATE BALCONY',
    features: 'King Bed · Private Balcony Access · High Timber Ceiling · AC · Wi-Fi',
    image:
      '/images/rooms/verandah-room/evermora-heritage-home-73ca7d.webp'
  },
  {
    id: 5,
    name: 'Oak Room',
    slug: 'oak-room',
    floor: 'first',
    meta: 'FIRST FLOOR · SHARED BATHROOM',
    features: 'Queen Bed · Work Desk · Garden Breeze · AC · Wi-Fi',
    image:
      '/images/rooms/oak-room/Gemini_Generated_Image_b6b8b81413164e10 (5).png'
  },
  {
    id: 6,
    name: 'Willow Room',
    slug: 'willow-room',
    floor: 'first',
    meta: 'FIRST FLOOR · PRIVATE BALCONY',
    features: 'Queen Bed · Private Balcony Access · Traditional Woodwork · AC · Wi-Fi',
    image:
      '/images/rooms/willow-room/Gemini_Generated_Image_b6b8b81413164e10 (2).png'
  }
]

const amenitiesData = [
  {
    id: 'room-comforts',
    title: 'Room Comforts',
    description: 'Air conditioning . Complimentary Wi-Fi · Television · Wardrobes · Extra mattresses · Iron and ironing facilities · Housekeeping  ',
    image: '/images/rooms/heirloom-room/Gemini_Generated_Image_b6b8b81413164e10.png',
    thumbnails: [
      {
        src: '/images/rooms/heirloom-room/Gemini_Generated_Image_b6b8b81413164e10.png',
        alt: 'Heirloom Room Interiors'
      },
      {
        src: '/images/rooms/heritage-room/Gemini_Generated_Image_b6b8b81413164e10 (1).png',
        alt: 'Heritage Room Interiors'
      },
      {
        src: '/images/rooms/oak-room/Gemini_Generated_Image_b6b8b81413164e10 (5).png',
        alt: 'Oak Room Interiors'
      }
    ]
  },
  {
    id: 'dining-kitchen',
    title: 'Dining & Kitchen',
    description: 'Complimentary breakfast · Dining area · Kitchen access · Refrigerator · Water purifier · Kitchen accessories ',
    image: '/images/interiors/evermora-heritage-home-d42459 (1).webp',
    thumbnails: [
      {
        src: '/images/interiors/evermora-heritage-home-d42459 (1).webp',
        alt: 'Dining Area'
      },
      {
        src: '/images/interiors/evermora-heritage-home-c38370.webp',
        alt: 'Traditional Kitchen'
      },
      {
        src: '/images/interiors/Gemini_Generated_Image_cf8a7429393a1583.png',
        alt: 'Garden Breakfast View'
      }
    ]
  },
  {
    id: 'bathroom-essentials',
    title: 'Bathroom Essentials',
    description: 'Geysers · Hair dryers · Toiletries · Fresh towels · Bathroom accessories',
    image: '/images/rooms/evermora-heritage-home-bbfd45.jpg',
    thumbnails: [
      {
        src: '/images/rooms/evermora-heritage-home-bbfd45.jpg',
        alt: 'En-suite Room'
      },
      {
        src: '/images/rooms/evermora-heritage-home-40c80b.webp',
        alt: 'Heritage Wing'
      },
      {
        src: '/images/rooms/evermora-heritage-home-b6c326.jpg',
        alt: 'First Floor Room'
      }
    ]
  },
  {
    id: 'family-friendly',
    title: 'Family Friendly',
    description: 'Baby cradle · Crib · Baby changing station · Board games · Extra sleeping arrangements',
    image: '/images/interiors/evermora-heritage-home-7bbce7.webp',
    thumbnails: [
      {
        src: '/images/interiors/evermora-heritage-home-7bbce7.webp',
        alt: 'Family Room'
      },
      {
        src: '/images/interiors/evermora-heritage-home-1a148f.jpg',
        alt: 'Living Room'
      },
      {
        src: '/images/interiors/evermora-heritage-home-955157.jpg',
        alt: 'Lawn & Grounds'
      }
    ]
  },
  {
    id: 'outdoor-living',
    title: 'Outdoor Living',
    description: 'Outdoor spaces · Balcony and terrace areas · Barbecue facilities',
    image: '/images/outdoors/Gemini_Generated_Image_aaac5bd22ca6195f (2).png',
    thumbnails: [
      {
        src: '/images/outdoors/Gemini_Generated_Image_aaac5bd22ca6195f (2).png',
        alt: 'Garden & Exterior'
      },
      {
        src: '/images/outdoors/evermora-heritage-home-021487.webp',
        alt: 'Verandah View'
      },
      {
        src: '/images/outdoors/evermora-heritage-home-97ecb2.jpg',
        alt: 'Balcony Wing'
      }
    ]
  },
  {
    id: 'extra-convenience',
    title: 'Extra Convenience',
    description: 'On-site parking · EV charging station · Staff accommodation · Driver accommodation . Pet-friendly',
    image: '/images/interiors/evermora-heritage-home-1a148f.jpg',
    thumbnails: [
      {
        src: '/images/interiors/evermora-heritage-home-1a148f.jpg',
        alt: 'Verandah Seating'
      },
      {
        src: '/images/outdoors/Gemini_Generated_Image_f05fa4f631f21c83.png',
        alt: 'Work Desk Corner'
      },
      {
        src: '/images/outdoors/evermora-heritage-home-d23254.webp',
        alt: 'Common Lounge'
      }
    ]
  }
]

function App() {



  const [scrollPercent, setScrollPercent] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  
  const [roomFilter, setRoomFilter] = useState('all')

const filteredRooms =
  roomFilter === 'all'
    ? roomsData
    : roomsData.filter((room) => room.floor === roomFilter)
    
  const [activeAmenityImage, setActiveAmenityImage] = useState(amenitiesData[0].image)
const [activeAmenity, setActiveAmenity] = useState(0)
const [activeSection, setActiveSection] = useState('home')
// When switching amenity tabs, update the main image too:
const handleSelectAmenity = (item) => {
  setActiveAmenity(item)
  setActiveAmenityImage(item.image)
}
  const handleBookingSubmit = async (e) => {
  e.preventDefault()

  const form = e.currentTarget
  const formData = new FormData(form)
  if (formData.get('stay_type') === 'room' && !formData.get('room_id')) {
  alert('Please select a room.')
  return
}

  const booking = {
    room_id: formData.get('stay_type') === 'room'
  ? Number(formData.get('room_id'))
  : null,
    guest_name: formData.get('guest_name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    check_in: formData.get('check_in'),
    check_out: formData.get('check_out'),
    guests: Number(formData.get('guests')),
    stay_type: formData.get('stay_type'),
    special_requests: formData.get('special_requests') || null,
    status: 'pending'
    
  }

  const { error } = await supabase
    .from('bookings')
    .insert([booking])

  if (error) {
    alert('Booking enquiry failed: ' + error.message)
    return
  }

  alert('Your enquiry has been submitted successfully!')
  form.reset()
}

useEffect(() => {
    const sections = [
      { id: 'home', selector: '.em-front-page' },
      { id: 'story', selector: '#story' },
      { id: 'rooms', selector: '#rooms' },
      { id: 'amenities', selector: '#amenities' },
      { id: 'explore', selector: '#explore' },
      { id: 'footer', selector: '#footer' }
    ]

    // 1. Track active section for navbar highlight + URL hash
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find((s) =>
              entry.target.matches(s.selector)
            )
            if (!match) return

            setActiveSection(match.id)

            const newHash = match.id === 'home' ? window.location.pathname : `#${match.id}`
            if (
              window.location.hash !== `#${match.id}` &&
              !(match.id === 'home' && !window.location.hash)
            ) {
              window.history.replaceState(null, '', newHash)
            }
          }
        })
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    )

    sections.forEach(({ selector }) => {
      const el = document.querySelector(selector)
      if (el) navObserver.observe(el)
    })

    // 2. Smooth fade-up reveal when elements enter the viewport
    // 2. Smooth fade-up reveal (replays every time you scroll back)
    const revealEls = document.querySelectorAll('.em-reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('em-reveal-visible')
          } else {
            entry.target.classList.remove('em-reveal-visible')
          }
        })
      },
      {
        threshold: 0.05
      }
    )

    revealEls.forEach((el) => revealObserver.observe(el))

    return () => {
      navObserver.disconnect()
      revealObserver.disconnect()
    }
  }, [])

useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [])


  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        setScrollPercent((window.scrollY / totalHeight) * 100)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="website">


      


      <div className="em-front-page">
  {/* Top Cream Navbar */}
  <header className="em-front-navbar">
  <a href="/" className="em-front-brand">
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
  </a>

  <nav className={`em-front-nav-links ${mobileMenuOpen ? 'open' : ''}`}>
    <a
      href="#home"
      className={activeSection === 'home' ? 'active' : ''}
      onClick={() => setMobileMenuOpen(false)}
    >
      Home
    </a>
    <a
      href="#story"
      className={activeSection === 'story' ? 'active' : ''}
      onClick={() => setMobileMenuOpen(false)}
    >
      Our Story
    </a>
    <a
      href="#rooms"
      className={activeSection === 'rooms' ? 'active' : ''}
      onClick={() => setMobileMenuOpen(false)}
    >
      Rooms &amp; Suites
    </a>
    <a
      href="#amenities"
      className={activeSection === 'amenities' ? 'active' : ''}
      onClick={() => setMobileMenuOpen(false)}
    >
      Amenities
    </a>
    <a
      href="#explore"
      className={activeSection === 'explore' ? 'active' : ''}
      onClick={() => setMobileMenuOpen(false)}
    >
      Explore
    </a>
    <Link to="/gallery" onClick={() => setMobileMenuOpen(false)}>
      Gallery
    </Link>
  </nav>

  <div className="em-front-nav-actions">
    <button
      type="button"
      className="em-mobile-menu-btn"
      onClick={() => setMobileMenuOpen((prev) => !prev)}
      aria-label="Toggle navigation menu"
      aria-expanded={mobileMenuOpen}
    >
      {mobileMenuOpen ? '✕' : '☰'}
    </button>

    <a
      href={STAYVISTA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="em-front-book-btn"
    >
      BOOK YOUR STAY
    </a>
  </div>

  <div
    className="em-scroll-progress"
    style={{ width: `${scrollPercent}%` }}
  />
</header>
  {/* Hero with Full-Bleed Interior Image + Left Frosted Panel */}
  <section id="home" className="em-front-hero">
    <div className="em-front-overlay-panel">
      <div className="em-front-panel-inner">
        <p className="em-front-eyebrow">A 75-YEAR-OLD ANCESTRAL HOME</p>
        <div className="em-front-gold-line"></div>

        <h1 className="em-front-hero-title">
          Where History
          <span>Feels Like Home.</span>
        </h1>

        <p className="em-front-hero-desc">
          Experience the warmth of a 75-year-old ancestral home, where
          timeless heritage meets thoughtful hospitality.
        </p>

        <a href="#story" className="em-front-discover-btn">
          DISCOVER EVERMORA &nbsp;→
        </a>

        <div className="em-front-meta-row">
          <span>ESTD. 1950</span>
          <span>·</span>
          <span>FOUR GENERATIONS</span>
          <span>·</span>
          <span>POYYA, KERALA</span>
        </div>

        <a href="#story" className="em-front-scroll-link">
          SCROLL TO EXPLORE &nbsp;↓
        </a>
      </div>
    </div>
  </section>

  
</div>
      
<section id="story" className="em-story-section em-reveal">
  <div className="em-story-container">
    {/* Top Split: Text Left + Collage Right */}
    <div className="em-story-grid">
      {/* Left Column */}
      <div className="em-story-left">
        <p className="em-story-eyebrow">OUR STORY &nbsp;·&nbsp; ESTABLISHED 1950</p>

        <h2 className="em-story-title">
          A Legacy of
          <span>Love &amp; Heritage.</span>
        </h2>

        <p className="em-story-text">
          Built by our grandparents and cherished by four generations, Evermora is more
          than a place to stay. It is a home filled with stories, warmth, and timeless character.
        </p>

        <p className="em-story-text">
          Nestled in the historic land of Muziris, our ancestral home welcomes you to
          experience the beauty of Kerala&apos;s heritage and the comfort of heartfelt hospitality.
        </p>

        <a href="/gallery" className="em-story-link">
          DISCOVER OUR HOME &nbsp;→
        </a>

        <div className="em-story-stat">
          <span className="em-story-stat-num">75</span>
          <div className="em-story-stat-text">
            <span>YEARS OF CHERISHED MEMORIES &nbsp;·</span>
            <span>FOUR GENERATIONS</span>
          </div>
        </div>
      </div>

      {/* Right Column: Overlapping 3-Image Collage */}
      <div className="em-story-collage">
        <div className="em-story-img-main">
          <img
            src="/images/interiors/evermora-heritage-home-91a10b.jpg"
            alt="Evermora Heritage Home Exterior"
          />
        </div>

        <div className="em-story-img-inset-left">
          <img
            src="/images/interiors/evermora-heritage-home-19e689.webp"
            alt="Evermora Heritage Bedroom"
          />
        </div>

        <div className="em-story-img-inset-right">
          <img
            src="/images/outdoors/Gemini_Generated_Image_aaac5bd22ca6195f (2).png"
            alt="Evermora Traditional Verandah"
          />
        </div>
      </div>
    </div>
  </div>

  {/* Bottom 3-Column Strip */}
  <div className="em-story-bottom-strip">
    <div className="em-story-bottom-inner">
      <div className="em-story-pillar">
        <h4>The Muziris Heritage</h4>
        <p>
          Set in the ancient trading heart of Kerala, Poyya, rich with cultural legacy.
        </p>
      </div>

      <div className="em-story-pillar">
        <h4>Four Generations</h4>
        <p>
          Preserving the warmth, hospitality, and ancestral character of our grandparents.
        </p>
      </div>

      <div className="em-story-pillar">
        <h4>Sustainable Living</h4>
        <p>
          Encircled by organic gardens, tropical groves, and authentic regional craftsmanship.
        </p>
      </div>
    </div>
  </div>
</section>


      
<section id="rooms" className="em-rooms-section em-reveal">
  <div className="em-rooms-container">
    {/* Header */}
    <div className="em-rooms-header">
      <p className="em-rooms-eyebrow">STAY WITH US · OUR SANCTUARIES</p>
      <h2>Our Rooms &amp; Suites</h2>
      <p className="em-rooms-subtitle">
        Six thoughtfully arranged bedrooms, each offering a comfortable place to relax and feel at home.
        Experience the timeless warmth of traditional Kerala architecture, hand-carved woodwork, and heritage hospitality.
      </p>

      
    </div>

    {/* 3x2 Room Cards Grid */}
    <div className="em-rooms-grid">
      {filteredRooms.map((room) => (
        <article key={room.id} className="em-room-card">
          <div className="em-room-img-wrap">
            <img src={room.image} alt={room.name} />
          </div>

          <div className="em-room-body">
            <p className="em-room-meta">{room.meta}</p>
            <h3>{room.name}</h3>
            <p className="em-room-features">{room.features}</p>

            <div className="em-room-footer">
              <a href={`/rooms/${room.slug}`} className="em-room-details-link">
  View Details →
</a>
              
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

<section id="amenities" className="em-amenities-section em-reveal">
  <div className="em-amenities-container">
    <div className="em-amenities-left">
      <p className="em-amenities-eyebrow">THOUGHTFUL COMFORTS</p>
      <h2 className="em-amenities-title">
        Everything You Need,<br />
        A Little More to Enjoy.
      </h2>
      <p className="em-amenities-subtitle">
        Experience the comfort of home with thoughtful facilities for every guest.
      </p>

      <div className="em-accordion">
        {amenitiesData.map((item, index) => {
          const isOpen = activeAmenity === index
          return (
            <div
              key={item.id}
              className={`em-accordion-item ${isOpen ? 'open' : ''}`}
            >
              <button
                type="button"
                className="em-accordion-header"
                onClick={() => {
                  setActiveAmenity(index)
                  setActiveAmenityImage(item.image)
                }}
                aria-expanded={isOpen}
              >
                <div className="em-accordion-label">
                  <span className="em-accordion-num">{item.id}</span>
                  {item.icon && (
                    <span className="em-accordion-icon">{item.icon}</span>
                  )}
                  <span className="em-accordion-title">{item.title}</span>
                </div>
                <span className="em-accordion-arrow">⌄</span>
              </button>

              <div className={`em-accordion-panel ${isOpen ? 'open' : ''}`}>
                <div className="em-accordion-body">
                  <p>{item.description}</p>
                  <div className="em-pills">
                    {(item.pills || []).map((pill) => (
                      <span key={pill} className="em-pill">
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>

    <div className="em-amenities-right">
      <div className="em-arch-frame">
  <img
    key={activeAmenityImage}
    src={activeAmenityImage}
    alt={amenitiesData[activeAmenity]?.alt || 'Evermora Amenities'}
    className="em-arch-img"
  />
</div>

      <div className="em-am-thumbs">
  {(amenitiesData[activeAmenity]?.thumbnails || []).map((thumb, idx) => (
    <button
      key={`${amenitiesData[activeAmenity]?.id}-${idx}`}
      type="button"
      className={`em-am-thumb ${activeAmenityImage === thumb.src ? 'active' : ''}`}
      onClick={() => setActiveAmenityImage(thumb.src)}
    >
      <img src={thumb.src} alt={thumb.alt} />
    </button>
  ))}
</div>
    </div>
  </div>
</section>


<section id="explore" className="em-explore-section em-reveal">
  <div className="em-explore-container">
    {/* Centered Header */}
    <div className="em-explore-header-center">
      <p className="em-explore-eyebrow">NEARBY DESTINATIONS &amp; HERITAGE</p>
      <h2>Explore Beyond Evermora</h2>
      <p className="em-explore-subtitle">
        Discover centuries of history, cultural landmarks, and natural wonders within
        easy reach of our heritage estate.
      </p>
    </div>

    {/* TOP 3-COLUMN MASONRY GRID */}
    <div className="em-exp-top-grid">
      {/* Column 1 */}
      <div className="em-exp-col">
        <article className="em-exp-card em-exp-h-medtall">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/cheraman jum masjid.jpeg"
              alt="Cheraman Juma Masjid"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">INDIA&apos;S OLDEST MOSQUE · 6 KM FROM EVERMORA</p>
            <h3>Cheraman Juma Masjid</h3>
            <p className="em-exp-submeta">629 AD · KODUNGALLUR</p>
            <p className="em-exp-desc">
              Built in 629 AD by Malik ibn Dinar, Cheraman Juma Masjid is India&apos;s very
              first mosque and one of the oldest in the world. It beautifully harmonizes
              ancient Islamic heritage with traditional Kerala craftsmanship.
            </p>
            <a
              href="https://www.google.com/search?q=Cheraman+Juma+Masjid+Kodungallur+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Juma Masjid →
            </a>
          </div>
        </article>

        <article className="em-exp-card em-exp-h-med">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/paliam palace.jpeg"
              alt="Paliyam Palace"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">ROYAL RESIDENCE · 6 KM FROM EVERMORA</p>
            <h3>Paliyam Palace</h3>
            <p className="em-exp-desc">
              The ancestral residence of the Prime Ministers to the Kings of Cochin,
              filled with royal artifacts and traditional wooden architecture.
            </p>
            <a
              href="https://www.google.com/search?q=Paliyam+Palace+Chendamangalam+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Palace →
            </a>
          </div>
        </article>
      </div>

      {/* Column 2 */}
      <div className="em-exp-col">
        <article className="em-exp-card em-exp-h-short">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/Kottappuram-Fort.jpg"
              alt="Kottappuram Fort"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">1523 PORTUGUESE RUINS · 6 KM FROM EVERMORA</p>
            <h3>Kottappuram Fort</h3>
            <p className="em-exp-desc">
              A 16th-century fortress guarding the Periyar river, rich with Portuguese,
              Dutch, and Travancore military legacy.
            </p>
            <a
              href="https://www.google.com/search?q=Kottappuram+Fort+Kodungallur+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Fort →
            </a>
          </div>
        </article>

        <article className="em-exp-card em-exp-h-tall">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/Cherai-Beach.jpg"
              alt="Cherai Beach"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">COASTAL BEACH · 17 KM FROM EVERMORA</p>
            <h3>Cherai Beach</h3>
            <p className="em-exp-desc">
              A pristine golden sand beach known for peaceful waters, dolphin sightings,
              and serene coastal sunset views.
            </p>
            <a
              href="https://www.google.com/search?q=Cherai+Beach+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Beach →
            </a>
          </div>
        </article>
      </div>

      {/* Column 3 */}
      <div className="em-exp-col">
        <article className="em-exp-card em-exp-h-tall">
  <div className="em-exp-img-wrap">
    <img
      src="/images/explores/Athirappilly_Waterfalls_1.jpg"
      alt="Athirappilly Waterfalls"
    />
  </div>
  <div className="em-exp-body">
    <p className="em-exp-meta">NATURAL WONDER · 50 KM FROM EVERMORA</p>
    <h3>Athirappilly Waterfalls</h3>
    <p className="em-exp-desc">
      Kerala&apos;s largest waterfall, dropping 80 feet amidst dense Sholayar
      rainforest and lush biodiversity.
    </p>
    <a
      href="https://www.google.com/search?q=Athirappilly+Waterfalls+Kerala"
      target="_blank"
      rel="noopener noreferrer"
      className="em-exp-link"
    >
      Explore Waterfall →
    </a>
  </div>
</article>
        <article className="em-exp-card em-exp-h-short">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/Gemini_Generated_Image_4c51c4fe108003e7.png"
              alt="Chendamangalam Kaithari"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">HANDLOOM HERITAGE · 10 KM FROM EVERMORA</p>
            <h3>Chendamangalam Kaithari</h3>
            <p className="em-exp-desc">
              Historic handloom weaving village famous for traditional Kerala kasavu
              garments and artisanal weaving patterns.
            </p>
            <a
              href="https://www.google.com/search?q=Chendamangalam+Kaithari+Handloom+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Kaithari →
            </a>
          </div>
        </article>
      </div>
    </div>

    {/* BOTTOM 4-COLUMN ASYMMETRIC GRID */}
    <div className="em-exp-bottom-grid">
      {/* Left Wide Stack (2 columns wide) */}
      <div className="em-exp-wide-stack">
        <article className="em-exp-card em-exp-h-wide">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/images.jpeg"
              alt="Fort Kochi"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">HERITAGE PORT TOWN · 37 KM FROM EVERMORA</p>
            <h3>Fort Kochi</h3>
            <p className="em-exp-desc">
              A coastal enclave blending Dutch, Portuguese, and British colonial history,
              art galleries, spice markets, and iconic Chinese fishing nets.
            </p>
            <a
              href="https://www.google.com/search?q=Fort+Kochi+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Fort Kochi →
            </a>
          </div>
        </article>

        <article className="em-exp-card em-exp-h-wide">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/Cochin_International_Airport_Limited.jpg"
              alt="Nedumbassery Airport"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">INTERNATIONAL GATEWAY · 25 KM FROM EVERMORA</p>
            <h3>Nedumbassery Airport</h3>
            <p className="em-exp-desc">
              The world&apos;s first fully solar-powered airport, featuring traditional
              Kerala architectural design.
            </p>
            <a
              href="https://www.google.com/search?q=Cochin+International+Airport+Nedumbassery"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Airport →
            </a>
          </div>
        </article>
      </div>

      {/* Middle Full-Height Vertical Card (Athirappilly) */}
      <article className="em-exp-card em-exp-h-full">
  <div className="em-exp-img-wrap">
    <img
      src="/images/explores/north-paravur-synagogue-ernakulam-1727441041_14e29bdd69cf79b76f68.webp"
      alt="Paravur Synagogue"
    />
  </div>
  <div className="em-exp-body">
    <p className="em-exp-meta">JEWISH HERITAGE · 10 KM FROM EVERMORA</p>
    <h3>Paravur Synagogue</h3>
    <p className="em-exp-desc">
      One of Kerala&apos;s oldest preserved synagogues, showcasing a remarkable
      blend of local craftsmanship and ancient multicultural history.
    </p>
    <a
      href="https://www.google.com/search?q=Paravur+Synagogue+North+Paravur+Kerala"
      target="_blank"
      rel="noopener noreferrer"
      className="em-exp-link"
    >
      Explore Synagogue →
    </a>
  </div>
</article>

      {/* Right Stacked Column */}
      <div className="em-exp-side-stack">
        <article className="em-exp-card em-exp-h-side">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/images (1).jpeg"
              alt="LuLu Mall, Kochi"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">SHOPPING &amp; ENTERTAINMENT · 28 KM FROM EVERMORA</p>
            <h3>LuLu Mall, Kochi</h3>
            <p className="em-exp-desc">
              One of India&apos;s largest shopping destinations, featuring international
              brands, dining, and leisure facilities.
            </p>
            <a
              href="https://www.google.com/search?q=LuLu+Mall+Kochi"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore LuLu Mall →
            </a>
          </div>
        </article>

        <article className="em-exp-card em-exp-h-side">
          <div className="em-exp-img-wrap">
            <img
              src="/images/explores/images (2).jpeg"
              alt="Kottappuram Kids Unit"
            />
          </div>
          <div className="em-exp-body">
            <p className="em-exp-meta">FAMILY &amp; LEISURE PARK · 5 KM FROM EVERMORA</p>
            <h3>Muziris Lakeshore Park</h3>
            <p className="em-exp-desc">
              A scenic riverside park and play area along the Kottappuram waterfront,
              offering family recreation, boating, and walking paths.
            </p>
            <a
              href="https://www.google.com/search?q=Kottappuram+Waterfront+Park+Kodungallur"
              target="_blank"
              rel="noopener noreferrer"
              className="em-exp-link"
            >
              Explore Park →
            </a>
          </div>
        </article>
      </div>
    </div>

    
  </div>
</section>


<footer className="em-heritage-footer" id="footer">
  {/* Top Textured Crest Section */}
  <div className="em-hf-top">
    {/* 4 Gold Corner Brackets */}
    <span className="em-hf-corner tl" aria-hidden="true" />
    <span className="em-hf-corner tr" aria-hidden="true" />
    <span className="em-hf-corner bl" aria-hidden="true" />
    <span className="em-hf-corner br" aria-hidden="true" />

    <div className="em-hf-crest-wrap">
      <img
        src="/images/evermora-logo/Gemini_Generated_Image_0f45cac051bfbe80 (1).png"
        alt="Evermora Heritage Home"
        className="em-hf-logo"
      />
      
      <p className="em-hf-location">• &nbsp;Poyya, Kerala, India&nbsp; •</p>
    </div>
  </div>

  {/* Bottom Navigation & Copyright Section */}
  <div className="em-hf-bottom">
    <div className="em-hf-divider-wrap" aria-hidden="true">
      <span className="em-hf-line" />
    </div>

    <nav className="em-hf-nav">
      <a href="#home">Home</a>
      <span className="em-hf-star">✦</span>
      <a href="#story">Our Story</a>
      <span className="em-hf-star">✦</span>
      <a href="#rooms">Rooms</a>
      <span className="em-hf-star">✦</span>
      <Link to="/gallery">Gallery</Link>
      <span className="em-hf-star">✦</span>
      <a href="#explore">Explore Muziris</a>
    </nav>

    <div className="em-hf-meta-line" aria-hidden="true" />

    <div className="em-hf-meta">
      <span className="em-hf-copy">
        © 2026 Evermora Heritage Home. All rights reserved.
      </span>
      <span className="em-hf-circuit">
        Poyya, Kerala, India &nbsp;•&nbsp; Muziris Heritage Circuit
      </span>
      <span className="em-hf-meta-spacer" aria-hidden="true" />
    </div>
  </div>
</footer>
</div>
  );
}

export default App;
