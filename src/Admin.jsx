
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './Admin.css'

function Admin() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [bookings, setBookings] = useState([])
  const [rooms, setRooms] = useState([])
  const [maintenance, setMaintenance] = useState([])
  const [maintenanceRoom, setMaintenanceRoom] = useState('')
  const [maintenanceReason, setMaintenanceReason] = useState('')
  const [maintenanceStart, setMaintenanceStart] = useState('')
  const [maintenanceEnd, setMaintenanceEnd] = useState('')
  const [error, setError] = useState('')
  const [availabilityDate, setAvailabilityDate] = useState(
  new Date().toLocaleDateString('en-CA')
)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const getCalendarDays = () => {
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  return [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ]
}

const changeMonth = (amount) => {
  setCurrentMonth(prev =>
    new Date(prev.getFullYear(), prev.getMonth() + amount, 1)
  )
}

const getBookingsForDate = (day) => {
  const date = [
    currentMonth.getFullYear(),
    String(currentMonth.getMonth() + 1).padStart(2, '0'),
    String(day).padStart(2, '0')
  ].join('-')

  return bookings.filter(booking =>
    booking.status !== 'cancelled' &&
    booking.check_in <= date &&
    booking.check_out > date
  )
}

const getRoomStatus = (roomId) => {
  const underMaintenance = maintenance.some(item =>
    item.status === 'scheduled' &&
    Number(item.room_id) === roomId &&
    item.start_date <= availabilityDate &&
    item.end_date >= availabilityDate
  )

  if (underMaintenance) return 'Under Maintenance'

  const occupied = bookings.some(booking =>
    ['pending', 'confirmed'].includes(booking.status) &&
    booking.check_in <= availabilityDate &&
    booking.check_out > availabilityDate &&
    (
      booking.stay_type === 'property' ||
      Number(booking.room_id) === roomId
    )
  )

  if (occupied) return 'Occupied'

  return 'Available'
}


  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session) {
      checkAdmin(session.user.id)
    } else {
      setAuthorized(false)
      setBookings([])
    }
  }, [session])

  const checkAdmin = async (userId) => {
  setLoading(true)
  setError('')

  const { data, error } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle()

  if (error || !data) {
    setAuthorized(false)
    setError('You are not authorized to access this dashboard.')
    setLoading(false)
    return
  }

  setAuthorized(true)

  await fetchBookings()
  await fetchRooms()
  await fetchMaintenance()

  setLoading(false)
}

  const fetchBookings = async () => {
    const { data, error } = await supabase
      .from('bookings')
      .select('*, rooms(name)')
      .order('created_at', { ascending: false })

    if (error) {
  console.error('Maintenance error:', error)
  alert('Error: ' + error.message)
  return
}

    setBookings(data || [])
  }
  const fetchRooms = async () => {
  const { data, error } = await supabase
    .from('room_management_status')
    .select('*')
    .order('id')

  if (error) {
    setError(error.message)
    return
  }

  setRooms(data || [])
}
const fetchMaintenance = async () => {
  const { data, error } = await supabase
    .from('room_maintenance')
    .select('*')
    .order('start_date', { ascending: true })

  console.log('Maintenance records:', data)
  console.log('Maintenance fetch error:', error)

  if (error) {
    setError(error.message)
    return
  }

  setMaintenance(data || [])
}

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) setError(error.message)
  }

  const updateStatus = async (id, status) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', id)

    if (error) {
      setError(error.message)
      return
    }

    fetchBookings()
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  if (loading) return <div className="admin-page">Loading...</div>

  if (!session || !authorized) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin}>
          <h1>EVERMORA</h1>
          <p>Administrator Login</p>

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {error && <p className="admin-error">{error}</p>}
        </form>
      </div>
    )
  }

  const pending = bookings.filter(b => b.status === 'pending').length
  const confirmed = bookings.filter(b => b.status === 'confirmed').length

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>EVERMORA</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="admin-main">
        <h2>Admin Dashboard</h2>
        <p>Manage your guest enquiries and bookings.</p>

        <div className="admin-stats">
          <div className="admin-stat">
            <h3>{bookings.length}</h3>
            <p>Total Bookings</p>
          </div>

          <div className="admin-stat">
            <h3>{pending}</h3>
            <p>Pending Enquiries</p>
          </div>

          <div className="admin-stat">
            <h3>{confirmed}</h3>
            <p>Confirmed Bookings</p>
          </div>
        </div>

<section className="booking-calendar">
  <div className="calendar-header">
    <h2>
      {currentMonth.toLocaleString('default', {
        month: 'long',
        year: 'numeric'
      })}
    </h2>

    <div>
      <button onClick={() => changeMonth(-1)}>‹</button>
      <button onClick={() => changeMonth(1)}>›</button>
    </div>
  </div>

  <div className="calendar-grid">
    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
      <div className="calendar-weekday" key={day}>{day}</div>
    ))}

    {getCalendarDays().map((day, index) => {
      const dayBookings = day ? getBookingsForDate(day) : []

      return (
        <div className="calendar-day" key={index}>
          {day && (
            <>
              <span>{day}</span>

              <div className="calendar-indicators">
                {dayBookings.map(booking => (
                  <button
                    key={booking.id}
                    type="button"
                    className={`calendar-dot ${booking.status}`}
                    title={`${booking.guest_name} - ${booking.status}`}
                    onClick={() => {
                      document.getElementById(
                        `booking-${booking.id}`
                      )?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )
    })}
  </div>

  <div className="calendar-legend">
    <span><i className="calendar-dot pending" /> Pending</span>
    <span><i className="calendar-dot confirmed" /> Confirmed</span>
  </div>
</section>

<section className="room-availability">
  <h2>Room-wise Availability</h2>
  <p>Check room status for your selected date.</p>

  <label>Select Date</label>
  <input
    type="date"
    value={availabilityDate}
    onChange={(e) => setAvailabilityDate(e.target.value)}
  />

  <div className="room-availability-grid">
  {[
    { id: 1, name: 'Heritage Room' },
    { id: 2, name: 'Sunlit Room' },
    { id: 3, name: 'Heirloom Room' },
    { id: 4, name: 'Verandah Room' },
    { id: 5, name: 'Oak Room' },
    { id: 6, name: 'Willow Room' }
  ].map(room => {
    const status = getRoomStatus(room.id)

    return (
      <div className="room-availability-card" key={room.id}>
        <h3>{room.name}</h3>

        <span className={status.toLowerCase().replaceAll(' ', '-')}>
          {status}
        </span>
      </div>
    )
  })}
</div>
</section>


<section className="room-management">
  <h2>Room Management</h2>
  <p>Manage room availability and maintenance.</p>

  <div className="room-management-grid">
    {rooms.map(room => {
      const isActive = room.manual_is_active
      const isUnderMaintenance =
        !room.effective_is_active && isActive

      return (
        <div className="room-management-card" key={room.id}>
          <h3>{room.name}</h3>

          <span className={
            !isActive
              ? 'occupied'
              : isUnderMaintenance
                ? 'under-maintenance'
                : 'available'
          }>
            {!isActive
              ? 'Inactive'
              : isUnderMaintenance
                ? 'Under Maintenance'
                : 'Active'}
          </span>

          <button
            onClick={async () => {
              const { error } = await supabase
                .from('rooms')
                .update({ is_active: !isActive })
                .eq('id', room.id)

              if (error) {
                setError(error.message)
                return
              }

              await fetchRooms()
            }}
          >
            {isActive ? 'Deactivate Room' : 'Activate Room'}
          </button>
        </div>
      )
    })}
  </div>
</section>

<section className="room-maintenance">
  <h2>Schedule Room Maintenance</h2>
  <p>Schedule repairs, cleaning, or renovation for individual rooms.</p>

  <form
    onSubmit={async (e) => {
      e.preventDefault()

      const { error } = await supabase
        .from('room_maintenance')
        .insert({
          room_id: Number(maintenanceRoom),
          reason: maintenanceReason,
          start_date: maintenanceStart,
          end_date: maintenanceEnd
        })

      if (error) {
        setError(error.message)
        return
      }

      setMaintenanceRoom('')
      setMaintenanceReason('')
      setMaintenanceStart('')
      setMaintenanceEnd('')

      await fetchMaintenance()
      alert('Maintenance scheduled successfully!')
    }}
  >
    <select
      value={maintenanceRoom}
      onChange={(e) => setMaintenanceRoom(e.target.value)}
      required
    >
      <option value="">Select Room</option>
      {rooms.map(room => (
        <option key={room.id} value={room.id}>
          {room.name}
        </option>
      ))}
    </select>

    <input
      type="text"
      placeholder="Maintenance reason"
      value={maintenanceReason}
      onChange={(e) => setMaintenanceReason(e.target.value)}
      required
    />

    <label>Start Date</label>
    <input
      type="date"
      value={maintenanceStart}
      onChange={(e) => setMaintenanceStart(e.target.value)}
      required
    />

    <label>End Date</label>
    <input
      type="date"
      min={maintenanceStart}
      value={maintenanceEnd}
      onChange={(e) => setMaintenanceEnd(e.target.value)}
      required
    />

    <button type="submit">Schedule Maintenance</button>
  </form>
</section>

<section className="maintenance-list">
  <h2>Scheduled Maintenance</h2>

  {maintenance.length === 0 ? (
    <p>No maintenance scheduled yet.</p>
  ) : (
    <div className="maintenance-grid">
      {maintenance.map(item => (
        <div className="maintenance-card" key={item.id}>
          <h3>{item.rooms?.name || 'Room'}</h3>
          <p>{item.reason}</p>
          <p>{item.start_date} – {item.end_date}</p>

          <span className={`maintenance-status ${item.status}`}>
            {item.status}
          </span>

          {item.status === 'scheduled' && (
            <button
              onClick={async () => {
                const { error } = await supabase
                  .from('room_maintenance')
                  .update({ status: 'completed' })
                  .eq('id', item.id)

                if (error) {
                  setError(error.message)
                  return
                }

                await fetchMaintenance()
                await fetchRooms()
              }}
            >
              Mark Completed
            </button>
          )}
        </div>
      ))}
    </div>
  )}
</section>

        <h2>Booking Management</h2>
        

        <button onClick={fetchBookings}>Refresh Bookings</button>

        <div className="booking-list">
          {bookings.map(booking => (
            <div
  className="admin-booking"
  key={booking.id}
  id={`booking-${booking.id}`}
>
              <h3>{booking.guest_name}</h3>
              <p>Email: {booking.email}</p>
              <p>Phone: {booking.phone}</p>
              <p>Check-in: {booking.check_in}</p>
              <p>Check-out: {booking.check_out}</p>
              <p>Guests: {booking.guests}</p>
              <p>Room: {booking.rooms?.name || 'Entire Property'}</p>
              <p>Status: <strong>{booking.status}</strong></p>

              <select
                value={booking.status}
                onChange={(e) => updateStatus(booking.id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          ))}

          {bookings.length === 0 && <p>No bookings found.</p>}
        </div>
      </main>
    </div>
  )
}

export default Admin
