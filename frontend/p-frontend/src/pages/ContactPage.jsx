import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { contactService } from '../services/portfolio';
import { FiSend, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';

const CONTACT_INFO = [
  { icon: FiMail, label: 'Email', value: 'Kunalmengoliya5@gmail.com', href: 'mailto:Kunalmengoliya5@gmail.com' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/kunalmengoliya', href: 'https://github.com/kunalmengoliya' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/kunalmengoliya', href: 'https://linkedin.com/in/kunalmengoliya' },
  { icon: FiMapPin, label: 'Location', value: 'India', href: null },
];

const INIT = { name: '', email: '', subject: '', message: '' };

export default function ContactPage() {
  const [form, setForm] = useState(INIT);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await contactService.send(form);
      setStatus('success');
      setForm(INIT);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.response?.data?.message || 'Failed to send message. Please try again.');
    }
  };

  const inputCls = 'w-full px-4 py-3 text-sm bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/60 focus:bg-white/8 transition-all duration-200';

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-6">
      <SectionHeader
        badge="Contact"
        title="Get in Touch"
        subtitle="Have a project in mind or just want to say hello? I'd love to hear from you."
      />

      <div className="grid md:grid-cols-5 gap-10">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 space-y-4"
        >
          {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="glass rounded-xl p-4 flex items-center gap-4 hover:bg-white/[0.07] transition-all duration-200">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 flex-shrink-0">
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-white hover:text-blue-400 transition-colors truncate block">
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-white truncate">{value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="glass rounded-xl p-5 mt-4">
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Response Time</p>
            <p className="text-sm text-slate-300">I typically respond within <span className="text-green-400 font-medium">24-48 hours</span>.</p>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3"
        >
          <div className="glass rounded-2xl p-6 md:p-8">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-500/15 text-green-400 text-2xl">
                  ✓
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400 text-sm mb-6">Thanks for reaching out. I'll get back to you soon.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2.5 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-all duration-200"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5">Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Kunal Mengoliya" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5">Email *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className={inputCls} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1.5">Subject *</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} required placeholder="Project Inquiry" className={inputCls} />
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1.5">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Hi Kunal, I'd like to discuss..." className={`${inputCls} resize-none`} />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 font-medium text-white bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl transition-all duration-200 active:scale-[0.98]"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
