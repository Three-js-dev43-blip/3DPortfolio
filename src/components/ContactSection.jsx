import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import Globe3D from './Globe3D'
import Tilt3D from './Tilt3D'

const ContactSection = () => {
  const [result, setResult] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setResult('Sending...')

    const form = new FormData()
    form.append('name', formData.name)
    form.append('email', formData.email)
    form.append('message', formData.message)

    form.append('access_key', 'baf60a04-502e-4800-8238-a84d4c5c12ce')

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: form,
    })

    const data = await res.json()

    if (data.success) {
      setResult('Message Sent Successfully!')
      setFormData({ name: '', email: '', message: '' })
    } else {
      setResult(data.message)
    }
  }

  return (
    <section className="w-full bg-[#0a0f1a]/90 text-white px-4 py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[180px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl pointer-events-none sm:text-4xl md:text-5xl font-extrabold text-cyan-400 mb-4">
            Get in <span className="text-white">Touch</span>
          </h2>
          <p className="text-cyan-200 pointer-events-none text-base sm:text-lg max-w-2xl mx-auto">
            I’d love to connect — feel free to reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: 3D Globe & Contact Links */}
          <div className="flex flex-col items-center justify-center">
            <Globe3D />
            
            <div className="flex flex-wrap justify-center gap-3 mt-8 w-full max-w-md">
              <a
                href="mailto:sohaibmaqsoodsohaibmaqsood@gmail.com"
                className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/20 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm flex-1 min-w-[120px]"
              >
                <FiMail /> Email
              </a>
              <a
                href="tel:+923191057875"
                className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/20 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm flex-1 min-w-[120px]"
              >
                <FiPhone /> Call
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-sohaib-maqsood-72b785244"
                target="_blank"
                className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/20 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm flex-1 min-w-[120px]"
                rel="noreferrer"
              >
                <FiLinkedin /> LinkedIn
              </a>
              <a
                href="https://github.com/Sohaib432002"
                target="_blank"
                className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/20 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm flex-1 min-w-[120px]"
                rel="noreferrer"
              >
                <FiGithub /> GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form wrapped in Tilt3D */}
          <div className="w-full">
            <Tilt3D>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-gray-900/80 border border-gray-700/60 p-6 sm:p-8 rounded-2xl backdrop-blur-md shadow-2xl">
                <h3 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-2">Send a Message</h3>
                
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="p-3.5 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200 w-full"
                />
                
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="p-3.5 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200 w-full"
                />
                
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="p-3.5 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200 w-full resize-none"
                />

                <button
                  type="submit"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3.5 rounded-xl font-semibold w-full hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] mt-2"
                >
                  Send Message
                </button>
                
                <p className="text-cyan-300 text-center font-medium mt-2">{result}</p>
              </form>
            </Tilt3D>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
