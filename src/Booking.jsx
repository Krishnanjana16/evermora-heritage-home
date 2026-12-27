import { useState } from 'react'
import { supabase } from './lib/supabase'
import './App.css'

function Booking() {
  const [checkInDate, setCheckInDate] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' })

  const today = new Date().toISOString().split('T')[0]

  const getMinCheckOut = () => {
    if (!checkInDate) return today
    const nextDay = new Date(checkInDate)
    nextDay.setDate(nextDay.getDate() + 1)
    return nextDay.toISOString().split('T')[0]
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatusMessage({ type: '', text: '' })

    const form = e.currentTarget
    const formData = new FormData(form)
    const selectedOption = formData.get('stay_option')

    const isEntireHome = selectedOption === 'villa'
    const booking = {
      guest_name: formData.get('guest_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      check_in: formData.get('check_in'),
      check_out: formData.get('check_out'),
      guests: Number(formData.get('guests')),
      stay_type: isEntireHome ? 'villa' : 'room',
      room_id: isEntireHome ? null : Number(selectedOption),
      special_requests: formData.get('special_requests') || null,
      status: 'pending'
    }

    setIsSubmitting(true)

    try {
      const { error } = await supabase.from('bookings').insert([booking])
      if (error) {
        setStatusMessage({
          type: 'error',
          text: 'Could not send enquiry: ' + error.message
        })
        return
      }

      setStatusMessage({
        type: 'success',
        text: 'Enquiry received! We will respond within 24 hours.'
      })
      form.reset()
      setCheckInDate('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="evermora-booking-page">
      {/* Top Cream Navbar */}
      <header className="em-navbar">
        <a href="/" className="em-brand">
          <div className="em-brand-text">
            <span className="em-brand-title">EVERMORA</span>
            <span className="em-brand-subtitle">HERITAGE PROPERTY</span>
          </div>
        </a>

        <nav className="em-nav-links">
          <a href="/">Home</a>
          <a href="/#story">Our Story</a>
          <a href="/#rooms">Rooms</a>
          <a href="/gallery">Gallery</a>
          <a href="/booking" className="em-nav-book-gold">
            Book Your Stay
          </a>
        </nav>
      </header>

      {/* Full-Bleed Background Hero */}
      <main className="em-booking-hero">
        <div className="em-booking-container">
          {/* Left Column: Title & Heritage Highlights */}
          <section className="em-hero-left">
            <p className="em-bk-eyebrow">BOOK YOUR EXPERIENCE</p>
            <h1>
              Make Your Stay
              <br />
              Memorable
            </h1>
            <p className="em-hero-lead">
              Whether you&apos;re planning a peaceful getaway or an authentic
              heritage experience, we&apos;d be delighted to welcome you to
              Poyya, Kerala.
            </p>

            <div className="em-highlights">
              <h3>Heritage Highlights</h3>
              <ul>
                <li>
                  <span>🏛️</span> Traditional Kerala Architecture
                </li>
                <li>
                  <span>🌊</span> Serene Village Setting
                </li>
                <li>
                  <span>🍽️</span> Authentic Local Cuisine
                </li>
              </ul>
            </div>
          </section>

          {/* Right Column: Send an Enquiry Card */}
          <section className="em-booking-card">
            <h2>Send an Enquiry</h2>
            <p className="em-card-subtitle">
              Provide your details to plan your heritage stay
            </p>

            {statusMessage.text && (
              <div className={`em-status-msg ${statusMessage.type}`}>
                {statusMessage.text}
              </div>
            )}

            <form className="em-form" onSubmit={handleSubmit}>
              <div className="em-form-row">
                <div className="em-field">
                  <label>
                    Full Name <span className="required-star">*</span>
                  </label>
                  <input
                    name="guest_name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="em-field">
                  <label>
                    Email Address <span className="required-star">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                </div>
              </div>

              <div className="em-field">
                <label>
                  Phone Number <span className="required-star">*</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  required
                />
              </div>

              <div className="em-form-row">
                <div className="em-field">
                  <label>
                    Check-in Date <span className="required-star">*</span>
                  </label>
                  <input
                    name="check_in"
                    type="date"
                    min={today}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    required
                  />
                </div>
                <div className="em-field">
                  <label>
                    Check-out Date <span className="required-star">*</span>
                  </label>
                  <input
                    name="check_out"
                    type="date"
                    min={getMinCheckOut()}
                    required
                  />
                </div>
              </div>

              <div className="em-form-row em-form-row-guests">
                <div className="em-field">
                  <label>
                    Number of Guests <span className="required-star">*</span>
                  </label>
                  <input
                    name="guests"
                    type="number"
                    min="1"
                    placeholder="Enter number of guests"
                    required
                  />
                </div>
                <div className="em-field">
                  <label>
                    Stay Option / Room Type{' '}
                    <span className="required-star">*</span>
                  </label>
                  <select name="stay_option" defaultValue="" required>
                    <option value="" disabled>
                      Select a Room (or entire heritage home)
                    </option>
                    <option value="villa">Entire Heritage Home (All 6 Rooms)</option>
                    <option value="1">Heritage Room (Ground Floor)</option>
                    <option value="2">Sunlit Room (Ground Floor)</option>
                    <option value="3">Heirloom Room (Ground Floor)</option>
                    <option value="4">Verandah Room (First Floor)</option>
                    <option value="5">Oak Room (First Floor)</option>
                    <option value="6">Willow Room (First Floor)</option>
                  </select>
                </div>
              </div>

              <div className="em-field">
                <label>Any Special Requests?</label>
                <textarea
                  name="special_requests"
                  rows="3"
                  placeholder="Optional message..."
                />
              </div>

              <div className="em-submit-row">
                <button
                  type="submit"
                  className="em-bk-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}
                </button>
                <span className="em-response-note">
                  We will respond within 24 hours.
                </span>
              </div>
            </form>

            <div className="em-card-footer">
              <span>📍</span>
              <span>
                <strong>Location:</strong> Poyya, Kerala, India
              </span>
              <span className="em-divider">·</span>
              <span>
                <strong>Enquiries:</strong> send us your booking details
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Booking