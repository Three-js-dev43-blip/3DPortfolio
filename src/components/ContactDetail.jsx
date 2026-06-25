import { useState } from 'react'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import Globe3D from './Globe3D'
import Tilt3D from './Tilt3D'

const ContactDetails = () => {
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
    <section className="relative w-full py-20 px-6 sm:px-10 md:px-16 bg-gradient-to-br from-[#0a0f2a] via-[#101c3a] to-[#0a0f2a] text-white overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 blur-[200px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-center pointer-events-none text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 md:mb-10 tracking-tight">
          <span className="text-white/90">Get</span>{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent drop-shadow-md">
            In Touch
          </span>
        </h2>

        <p className="text-center pointer-events-none text-sm sm:text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Have a question or want to work together? Reach out to me via the contact details below or
          send me a message directly through the form.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Contact Info & Globe3D */}
          <div className="space-y-8 flex flex-col items-center lg:items-start">
            <div className="w-full text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-6">Contact Info</h3>

              <div className="space-y-6 max-w-md mx-auto lg:mx-0">
                <div className="flex items-start gap-4 text-left">
                  <FiMail className="text-cyan-400 text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold break-all">
                      sohaibmaqsoodsohaibmaqsood@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-left">
                  <FiPhone className="text-cyan-400 text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white font-semibold">+92 319 1057875</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-left">
                  <FiMapPin className="text-cyan-400 text-2xl mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-semibold">
                      Near PAF Colony, Talagang Road, Mianwali, Pakistan
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full flex justify-center mt-6">
              <Globe3D />
            </div>
          </div>

          {/* Right Column: Send Message Form wrapped in Tilt3D */}
          <div className="w-full">
            <Tilt3D>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-6">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 text-sm sm:text-base"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 text-sm sm:text-base"
                  />
                  <textarea
                    rows="5"
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 resize-none text-sm sm:text-base"
                  ></textarea>

                  <button
                    type="submit"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3.5 rounded-xl font-semibold w-full hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] mt-2"
                  >
                    Send Message
                  </button>
                </form>

                <p className="text-cyan-300 text-center font-medium mt-4">{result}</p>
              </div>
            </Tilt3D>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactDetails
