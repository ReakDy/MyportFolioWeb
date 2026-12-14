import { useState } from 'react'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import AutoScrollMarquee from '../components/AutoScrollMarquee'
import { socials, EMAIL } from '../data/socialLinks'

const init = { name: '', email: '', subject: '', message: '' }
const API_BASE_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '')
const CONTACT_API_URL = API_BASE_URL ? `${API_BASE_URL}/api/contact` : '/api/contact'

export default function Contact() {
  const [v, setV] = useState(init), [err, setErr] = useState({}), [status, setStatus] = useState(''), [sending, setSending] = useState(false)
  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Name is required'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email'
    if (!v.subject.trim()) e.subject = 'Subject is required'
    if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    setErr(e); return !Object.keys(e).length
  }
  const submit = async ev => {
    ev.preventDefault()
    if (sending || !validate()) return
    setSending(true); setStatus('Sending...')
    try {
      if (import.meta.env.PROD && !API_BASE_URL) {
        throw new Error('The contact service is not configured yet. Please email me directly.')
      }
      const r = await fetch(CONTACT_API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) })
      const result = await r.json().catch(() => null)
      if (!r.ok) {
        const error = result?.error || 'Contact service is unavailable. Please try again later or email me directly.'
        throw new Error(error)
      }
      if (!result?.ok) throw new Error('The server returned an unexpected response. Please email me directly.')
      setStatus('Message sent. Thank you!'); setV(init)
    } catch (error) {
      setStatus(error instanceof TypeError
        ? 'Unable to reach the contact service. Please email me directly.'
        : error instanceof Error ? error.message : 'Your message was not sent. Please try again or email me directly.')
    }
    finally { setSending(false) }
  }
  const field = (name, label, area, max) => {
    const P = area ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={name} className="mb-1 block text-sm">{label}</label>
        <P id={name} rows={area ? 5 : undefined} maxLength={max} value={v[name]} onChange={e => setV({ ...v, [name]: e.target.value })} aria-invalid={!!err[name]}
          className="w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 outline-none focus:border-cyan-400 dark:border-white/15" />
        {err[name] && <p role="alert" className="mt-1 text-xs text-red-400">{err[name]}</p>}
      </div>
    )
  }
  return (
    <section id="contact" className="section">
      <Reveal><h2 className="mb-10 text-3xl font-extrabold sm:text-4xl">Get In <span className="grad-text">Touch</span></h2></Reveal>
      <AutoScrollMarquee items={['Email', ...socials.map(({ name }) => name)]} label="Contact channels" className="mb-8" />
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="md:col-span-2"><div className="glass h-full p-6">
          <p className="opacity-80">Have a project in mind? Let's talk.</p>
          <a href={`mailto:${EMAIL}`} className="mt-4 block text-cyan-400">{EMAIL}</a>
          <div className="mt-6 flex gap-4 text-2xl">{socials.map(({ name, url, icon: I }) => <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="hover:text-cyan-400"><I /></a>)}</div>
        </div></Reveal>
        <Reveal className="md:col-span-3" delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
            {field('name', 'Name', false, 100)}{field('email', 'Email', false, 150)}{field('subject', 'Subject', false, 150)}{field('message', 'Message', true, 3000)}
            <Button type="submit">{sending ? 'Sending...' : 'Send Message'}</Button>
            {status && <p role="status" className="text-sm text-cyan-400">{status}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
