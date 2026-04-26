import { useState, useEffect } from 'react'
import { HiPhone, HiShieldCheck, HiClock, HiStar, HiLocationMarker, HiMail, HiMenuAlt3, HiX, HiCheckCircle } from 'react-icons/hi'
import { BsWhatsapp, BsDropletFill, BsTools, BsLightningChargeFill, BsShieldFill } from 'react-icons/bs'
import { FaBath, FaSink, FaNetworkWired, FaTools, FaUserTie, FaAward, FaWhatsapp, FaYoutube, FaInstagram } from 'react-icons/fa'
import './index.css'

const COMPANY_INFO = {
  name: 'Tapan Plumbing Services',
  phone: '+919237419800',
  whatsapp: '+918018663375',
  experience: '20+',
  location: 'Bonth, Odisha',
  youtube: 'https://youtube.com/@tapanplumberbhadrak',
  instagram: 'https://www.instagram.com/tapan_plumbing_services',
}

const services = [
  { icon: BsDropletFill, title: 'Leak Repair', desc: 'Fast leak detection and leak fixing services' },
  { icon: FaNetworkWired, title: 'Pipe Installation', desc: 'Professional pipe fitting & installation' },
  { icon: FaBath, title: 'Bathroom Fitting', desc: 'Complete bathroom plumbing solutions' },
  { icon: BsTools, title: 'Drain Cleaning', desc: 'Professional drain cleaning services' },
  { icon: FaSink, title: 'Tap & Mixer Repair', desc: 'All types of tap and mixer repairs' },
  { icon: BsDropletFill, title: 'Water Tank Cleaning', desc: 'Tank cleaning & maintenance' },
  { icon: BsLightningChargeFill, title: 'Emergency Service', desc: 'Quick emergency plumbing service' },
  { icon: FaTools, title: 'Kitchen Plumbing', desc: 'Kitchen sink & appliance installation' },
]

const features = [
  { icon: BsShieldFill, title: 'Affordable Price', desc: 'Transparent and competitive rates' },
  { icon: HiClock, title: 'On-Time Service', desc: 'We value your time' },
  { icon: FaUserTie, title: 'Expert Team', desc: 'Certified professional plumbers' },
  { icon: HiLocationMarker, title: 'Local Trusted', desc: 'Serving Bhadrak community' },
  { icon: BsLightningChargeFill, title: 'Quick Response', desc: 'Fast arrival and service' },
  { icon: HiShieldCheck, title: 'Guaranteed Work', desc: 'Quality service guaranteed' },
]

const reviews = [
  { name: 'Rajesh Kumar', text: 'Excellent service! The team arrived on time and fixed my leak within an hour. Very professional.', stars: 5 },
  { name: 'Priya Sharma', text: 'Great experience. They did a perfect bathroom fitting. Highly recommend Tapan Plumbing!', stars: 5 },
  { name: 'Amit Patel', text: 'Very reliable and affordable. They fixed our drain issue quickly. Will call again.', stars: 5 },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = `Name: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-md'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <a href="#home" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <BsTools className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold text-navy">Tapan<span className="text-orange-500"> Plumbing</span></span>
            </a>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-500 font-medium transition">Home</a>
              <a href="#services" className="text-gray-700 hover:text-orange-500 font-medium transition">Services</a>
              <a href="#about" className="text-gray-700 hover:text-orange-500 font-medium transition">About</a>
              <a href="#reviews" className="text-gray-700 hover:text-orange-500 font-medium transition">Reviews</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-500 font-medium transition">Contact</a>
              <a href={`tel:${COMPANY_INFO.phone}`} className="bg-orange-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center gap-2">
                <HiPhone className="w-4 h-4" /> Call Now
              </a>
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenuAlt3 className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block py-2 text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#services" className="block py-2 text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#about" className="block py-2 text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#reviews" className="block py-2 text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href="#contact" className="block py-2 text-gray-700 font-medium" onClick={() => setIsMenuOpen(false)}>Contact</a>
              <a href={`tel:${COMPANY_INFO.phone}`} className="block bg-orange-500 text-white px-5 py-3 rounded-lg font-semibold text-center">
                <HiPhone className="w-4 h-4 inline mr-2" /> Call Now
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-br from-orange-50 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full mb-4">
                <FaAward className="w-5 h-5 text-orange-500" />
                <span className="text-orange-600 font-semibold">{COMPANY_INFO.experience} Years Experienced</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-tight">
                Professional <span className="text-orange-500">Plumbing</span> Services in Bhadrak
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Expert plumbing solutions for homes & businesses. Leak repair, bathroom fittings, pipe work & drain cleaning.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition text-center">
                  Get Free Quote
                </a>
                <a href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`} className="bg-green-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-600 transition flex items-center justify-center gap-2">
                  <FaWhatsapp className="w-5 h-5" /> WhatsApp Now
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="bg-orange-100 p-2 rounded-full"><FaAward className="w-5 h-5 text-orange-500" /></div>
                  <span className="font-semibold text-navy">{COMPANY_INFO.experience}+</span>
                  <span className="text-gray-500">Years</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-orange-100 p-2 rounded-full"><HiClock className="w-5 h-5 text-orange-500" /></div>
                  <span className="font-semibold text-navy">On-Time</span>
                  <span className="text-gray-500">Service</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-orange-100 p-2 rounded-full"><HiShieldCheck className="w-5 h-5 text-orange-500" /></div>
                  <span className="font-semibold text-navy">100%</span>
                  <span className="text-gray-500">Satisfaction</span>
                </div>
              </div>
            </div>
            <div className="reveal float-animation hidden md:block">
              <div className="relative">
                <div className="w-full h-96 md:h-[500px] bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl flex items-center justify-center">
                  <FaUserTie className="w-48 h-48 text-white/80" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-3 rounded-full"><BsTools className="w-6 h-6 text-green-600" /></div>
                    <div>
                      <p className="font-bold text-navy">Expert Plumbers</p>
                      <p className="text-sm text-gray-500">{COMPANY_INFO.experience}+ Years Exp.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-navy">Our Services</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Professional plumbing solutions for all your needs</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="service-card bg-white p-6 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 reveal">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-gray-500 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Why Choose Us</h2>
            <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Experience the difference with our professional service</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl reveal">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                  <p className="mt-1 text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <div className="w-full h-80 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl flex items-center justify-center">
                <FaUserTie className="w-32 h-32 text-white/80" />
              </div>
            </div>
            <div className="reveal">
              <h2 className="text-3xl md:text-4xl font-bold text-navy">About Tapan Plumbing Services</h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                {COMPANY_INFO.name} provides trusted plumbing solutions for homes, apartments, offices, and shops in Bhadrak. We deliver fast, affordable, and expert service with customer satisfaction.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our team of certified professionals is dedicated to providing the highest quality plumbing services. With over {COMPANY_INFO.experience} years of experience, we've built a reputation for reliability, honesty, and excellent craftsmanship.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-white px-6 py-4 rounded-xl shadow-md">
                  <p className="text-3xl font-bold text-orange-500">500+</p>
                  <p className="text-gray-500">Happy Clients</p>
                </div>
                <div className="bg-white px-6 py-4 rounded-xl shadow-md">
                  <p className="text-3xl font-bold text-orange-500">{COMPANY_INFO.experience}+</p>
                  <p className="text-gray-500">Years Experience</p>
                </div>
                <div className="bg-white px-6 py-4 rounded-xl shadow-md">
                  <p className="text-3xl font-bold text-orange-500">100%</p>
                  <p className="text-gray-500">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-navy">What Our Clients Say</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Don't just take our word for it</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-2xl reveal">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.stars)].map((_, i) => (
                    <HiStar key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 italic">"{review.text}"</p>
                <p className="mt-4 font-bold text-navy">- {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-orange-400 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Need Plumbing Help?</h2>
          <p className="mt-4 text-white/80 max-w-xl mx-auto">We're here to help! Contact us now for fast and reliable service.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY_INFO.phone}`} className="bg-white text-orange-500 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition">
              Call Now
            </a>
            <a href="#contact" className="bg-navy text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-navy-dark transition">
              Book Service
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-navy">Contact Us</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Get in touch for a free quote</p>
          </div>
          <div className="mt-12 grid lg:grid-cols-2 gap-12">
            <div className="reveal">
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-md">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition" placeholder="Enter your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition" placeholder="Enter phone number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                    <select required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })}>
                      <option value="">Select service</option>
                      {services.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition" placeholder="Describe your issue..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                  </div>
                  <button type="submit" className="w-full bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition">
                    Send via WhatsApp
                  </button>
                </div>
              </form>
            </div>
            <div className="reveal">
              <div className="bg-white p-8 rounded-2xl shadow-md">
                <h3 className="text-xl font-bold text-navy mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0"><HiPhone className="w-6 h-6 text-orange-500" /></div>
                    <div>
                      <p className="font-semibold text-navy">Phone</p>
                      <a href={`tel:${COMPANY_INFO.phone}`} className="text-gray-600 hover:text-orange-500">{COMPANY_INFO.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0"><FaWhatsapp className="w-6 h-6 text-green-600" /></div>
                    <div>
                      <p className="font-semibold text-navy">WhatsApp</p>
                      <a href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`} className="text-gray-600 hover:text-green-600">{COMPANY_INFO.whatsapp}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0"><HiLocationMarker className="w-6 h-6 text-orange-500" /></div>
                    <div>
                      <p className="font-semibold text-navy">Address</p>
                      <p className="text-gray-600">{COMPANY_INFO.location}, Odisha</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex gap-4">
                  <a href={COMPANY_INFO.youtube} target="_blank" rel="noopener noreferrer" className="flex-1 bg-red-500 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-600 transition">
                    <FaYoutube className="w-5 h-5" /> YouTube
                  </a>
                  <a href={COMPANY_INFO.instagram} target="_blank" rel="noopener noreferrer" className="flex-1 bg-pink-500 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-pink-600 transition">
                    <FaInstagram className="w-5 h-5" /> Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <a href="#home" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                  <BsTools className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Tapan Plumbing</span>
              </a>
              <p className="mt-4 text-gray-400 text-sm">Your trusted local plumbing service provider in Bhadrak. Fast, reliable, and affordable.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-orange-500 transition">Home</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-orange-500 transition">Services</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-orange-500 transition">About</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-orange-500 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                {services.slice(0, 5).map((s, i) => (
                  <li key={i} className="text-gray-400 hover:text-orange-500 transition cursor-pointer">{s.title}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Connect</h4>
              <div className="flex gap-3">
                <a href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`} className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center hover:bg-green-600 transition">
                  <FaWhatsapp className="w-5 h-5 text-white" />
                </a>
                <a href={`tel:${COMPANY_INFO.phone}`} className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center hover:bg-orange-600 transition">
                  <HiPhone className="w-5 h-5 text-white" />
                </a>
                <a href={COMPANY_INFO.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center hover:bg-red-600 transition">
                  <FaYoutube className="w-5 h-5 text-white" />
                </a>
                <a href={COMPANY_INFO.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center hover:bg-pink-600 transition">
                  <FaInstagram className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-700 text-center">
            <p className="text-gray-400 text-sm">&copy; 2024 {COMPANY_INFO.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`} className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 transition transform hover:scale-110 z-50">
        <FaWhatsapp className="w-7 h-7 text-white" />
      </a>
    </div>
  )
}

export default App