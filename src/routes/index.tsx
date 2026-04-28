import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: OLBCHome,
})

function OLBCHome() {
  function donate() {
    alert(
      'Thank you for your generosity!\n\nBank Transfer:\nBank: First Bank\nAccount Name: Overcomer Life Bible Church\nAccount Number: 1234567890\n\nOr pay via Paystack at our office.'
    )
  }

  function submitPrayer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    alert('Your prayer request has been submitted. We will pray with you!')
    ;(e.target as HTMLFormElement).reset()
  }

  function registerMember(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    alert('Registration successful! Welcome to the OLBC family!')
    ;(e.target as HTMLFormElement).reset()
  }

  function openFB() {
    window.open('https://www.facebook.com', '_blank')
  }

  function openYT() {
    window.open('https://www.youtube.com', '_blank')
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#0b0b0b', color: '#fff', margin: 0 }}>
      {/* Header */}
      <header style={{ backgroundColor: '#FFD700', color: '#000', textAlign: 'center', padding: '20px' }}>
        <img src="/logo.png" alt="OLBC Logo" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }} />
        <h1 style={{ margin: '10px 0 4px', fontSize: '1.8rem' }}>Overcomer Life Bible Church</h1>
        <p style={{ margin: 0, fontWeight: 'bold' }}>AKA: OLBC</p>
      </header>

      {/* Navigation */}
      <nav style={{ backgroundColor: '#000', textAlign: 'center', padding: '12px', position: 'sticky', top: 0, zIndex: 100 }}>
        {['about', 'services', 'donate', 'prayer', 'register', 'sermons', 'gallery', 'contact'].map((id) => (
          <a
            key={id}
            href={`#${id}`}
            style={{ color: '#FFD700', margin: '0 10px', textDecoration: 'none', fontWeight: 'bold', textTransform: 'capitalize' }}
          >
            {id === 'about' ? 'About' :
             id === 'services' ? 'Services' :
             id === 'donate' ? 'Donate' :
             id === 'prayer' ? 'Prayer' :
             id === 'register' ? 'Register' :
             id === 'sermons' ? 'Sermons' :
             id === 'gallery' ? 'Gallery' : 'Contact'}
          </a>
        ))}
      </nav>

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}>

        {/* About */}
        <section id="about" style={{ padding: '60px 0 40px' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>About Us</h2>
          <p><strong style={{ color: '#FFD700' }}>Address:</strong> No 5, Overcomer Avenue, Graceland Hanwa Zaria</p>
          <p><strong style={{ color: '#FFD700' }}>Founded:</strong> 28th March, 1993</p>
          <p>
            Overcomer Life Bible Church is a Spirit-filled, Bible-believing ministry committed to the message of
            Salvation and Deliverance. We exist to bring men and women into a transformative encounter with Jesus
            Christ — the Way, the Truth, and the Life — and to raise overcomers who walk in freedom, faith, and the
            fullness of God's purpose.
          </p>
        </section>

        {/* Service Times */}
        <section id="services" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Service Times</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '20px' }}>
            {[
              { day: 'Tuesday', name: 'Prove the Scriptures', time: '5:00 PM' },
              { day: 'Thursday', name: 'Overcomer Hour', time: '5:00 PM' },
              { day: 'Sunday', name: 'Pastoral Service', time: '8:00 AM' },
              { day: 'First Day of Month', name: 'Encounter Service', time: '6:00 AM' },
              { day: 'Last Friday of Month', name: 'All Night Service', time: '10:00 PM' },
            ].map((svc) => (
              <div key={svc.day} style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #FFD700',
                borderRadius: '10px',
                padding: '20px',
                flex: '1 1 160px',
                textAlign: 'center'
              }}>
                <div style={{ color: '#FFD700', fontWeight: 'bold', fontSize: '1rem', marginBottom: '6px' }}>{svc.day}</div>
                <div style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{svc.name}</div>
                <div style={{ color: '#FFD700', fontWeight: 'bold' }}>{svc.time}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Donation */}
        <section id="donate" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Donate</h2>
          <p>Support the work of God through your tithes, offerings, and seeds of faith.</p>
          <button
            onClick={donate}
            style={{
              backgroundColor: '#FFD700',
              color: '#000',
              border: 'none',
              padding: '12px 30px',
              fontSize: '1rem',
              fontWeight: 'bold',
              borderRadius: '6px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Give / Donate
          </button>
        </section>

        {/* Prayer Request */}
        <section id="prayer" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Prayer Request</h2>
          <p>Share your prayer needs with us. We believe in the power of corporate prayer.</p>
          <form onSubmit={submitPrayer} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '500px' }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #FFD700', backgroundColor: '#1a1a1a', color: '#fff', fontSize: '1rem' }}
            />
            <textarea
              name="request"
              placeholder="Your prayer request..."
              rows={5}
              required
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #FFD700', backgroundColor: '#1a1a1a', color: '#fff', fontSize: '1rem', resize: 'vertical' }}
            />
            <button
              type="submit"
              style={{ backgroundColor: '#FFD700', color: '#000', border: 'none', padding: '12px', fontSize: '1rem', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer' }}
            >
              Submit Prayer Request
            </button>
          </form>
        </section>

        {/* Member Registration */}
        <section id="register" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Member Registration</h2>
          <p>Join the OLBC family today. Register as a member below.</p>
          <form onSubmit={registerMember} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '500px' }}>
            {[
              { name: 'fullName', placeholder: 'Full Name', type: 'text' },
              { name: 'email', placeholder: 'Email Address', type: 'email' },
              { name: 'phone', placeholder: 'Phone Number', type: 'tel' },
            ].map((field) => (
              <input
                key={field.name}
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                required
                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #FFD700', backgroundColor: '#1a1a1a', color: '#fff', fontSize: '1rem' }}
              />
            ))}
            <button
              type="submit"
              style={{ backgroundColor: '#FFD700', color: '#000', border: 'none', padding: '12px', fontSize: '1rem', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer' }}
            >
              Register
            </button>
          </form>
        </section>

        {/* Sermons / eBooks */}
        <section id="sermons" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Sermons &amp; eBooks</h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
            {[
              { title: 'Walking in Victory', desc: 'A powerful message on overcoming life\'s challenges through faith.' },
              { title: 'The Power of Deliverance', desc: 'Understanding your authority in Christ Jesus over every bondage.' },
            ].map((sermon) => (
              <div key={sermon.title} style={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #FFD700',
                borderRadius: '10px',
                padding: '24px',
                flex: '1 1 200px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📖</div>
                <h3 style={{ color: '#FFD700', marginBottom: '8px' }}>{sermon.title}</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '14px' }}>{sermon.desc}</p>
                <button
                  style={{ backgroundColor: '#FFD700', color: '#000', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                  onClick={() => alert('Sermon download coming soon!')}
                >
                  Download
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Gallery</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '20px' }}>
            <img src="/logo.png" alt="Church Gallery 1" style={{ width: '280px', height: '200px', objectFit: 'cover', borderRadius: '10px', border: '2px solid #FFD700' }} />
            <img src="/placeholder.png" alt="Church Gallery 2" style={{ width: '280px', height: '200px', objectFit: 'cover', borderRadius: '10px', border: '2px solid #FFD700' }} />
          </div>
        </section>

        {/* Live Streaming */}
        <section id="live" style={{ padding: '40px 0' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Live Streaming</h2>
          <p>Join us online for our services. Watch live on Facebook or YouTube.</p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '14px' }}>
            <button
              onClick={openFB}
              style={{ backgroundColor: '#1877F2', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
            >
              📘 Watch on Facebook
            </button>
            <button
              onClick={openYT}
              style={{ backgroundColor: '#FF0000', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
            >
              ▶ Watch on YouTube
            </button>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" style={{ padding: '40px 0 60px' }}>
          <h2 style={{ color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '8px' }}>Contact Us</h2>
          <p><strong style={{ color: '#FFD700' }}>Phone:</strong> <a href="tel:08036146596" style={{ color: '#fff' }}>08036146596</a></p>
          <p><strong style={{ color: '#FFD700' }}>Email:</strong> <a href="mailto:overcomerlifebiblechurch@yahoo.com" style={{ color: '#fff' }}>overcomerlifebiblechurch@yahoo.com</a></p>
          <p><strong style={{ color: '#FFD700' }}>Address:</strong> No 5, Overcomer Avenue, Graceland Hanwa Zaria</p>
        </section>

      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: '#111', color: '#aaa', textAlign: 'center', padding: '20px', borderTop: '2px solid #FFD700' }}>
        <p style={{ margin: 0 }}>© 2026 Overcomer Life Bible Church. All rights reserved.</p>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/2348036146596"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          backgroundColor: '#25D366',
          color: '#fff',
          borderRadius: '50%',
          width: '56px',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.6rem',
          textDecoration: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          zIndex: 1000
        }}
        title="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  )
}
