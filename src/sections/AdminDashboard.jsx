import { useEffect, useState } from 'react'

const emptyProject = {
  title: '',
  description: '',
  category: 'Web',
  tags: '',
  image: '',
  live: '',
  github: '',
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'The request failed.')
  return data
}

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [projects, setProjects] = useState([])
  const [draft, setDraft] = useState(emptyProject)
  const [editingId, setEditingId] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    request('/api/admin/session')
      .then(() => { if (active) setAuthenticated(true) })
      .catch(err => {
        if (active && !err.message.includes('login required')) setError(err.message)
      })
      .finally(() => { if (active) setCheckingSession(false) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!authenticated) return
    let active = true
    request('/api/admin/projects')
      .then(data => { if (active) setProjects(data) })
      .catch(err => {
        if (active) {
          setError(err.message)
          if (err.message.includes('login required')) setAuthenticated(false)
        }
      })
    return () => { active = false }
  }, [authenticated])

  async function login(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await request('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      })
      setCredentials({ username: '', password: '' })
      setAuthenticated(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    setBusy(true)
    setError('')
    try {
      await request('/api/admin/logout', { method: 'POST' })
      setAuthenticated(false)
      setProjects([])
      setDraft(emptyProject)
      setEditingId(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function saveProject(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const project = {
      ...draft,
      tags: draft.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    }
    try {
      await request(
        editingId ? `/api/admin/projects/${editingId}` : '/api/admin/projects',
        {
          method: editingId ? 'PUT' : 'POST',
          body: JSON.stringify(project),
        }
      )
      const updated = await request('/api/admin/projects')
      setProjects(updated)
      setDraft(emptyProject)
      setEditingId(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function deleteProject(project) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return
    setBusy(true)
    setError('')
    try {
      await request(`/api/admin/projects/${project.id}`, { method: 'DELETE' })
      setProjects(current => current.filter(item => item.id !== project.id))
      if (editingId === project.id) {
        setDraft(emptyProject)
        setEditingId(null)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function editProject(project) {
    setEditingId(project.id)
    setDraft({
      title: project.title,
      description: project.desc || '',
      category: project.category || 'Web',
      tags: project.tags.join(', '),
      image: project.image || '',
      live: project.live || '',
      github: project.github || '',
    })
    setError('')
  }

  const inputClass = 'mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400'
  const labelClass = 'block text-sm font-medium text-slate-300'

  if (checkingSession) {
    return <main className="flex min-h-screen items-center justify-center bg-[#070b18] text-slate-100">Checking admin session...</main>
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070b18] px-5 text-slate-100">
        <form onSubmit={login} className="w-full max-w-md space-y-5 rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl">
          <div>
            <a href="/" className="text-sm text-cyan-300 hover:text-cyan-200">← Back to portfolio</a>
            <h1 className="mt-5 text-3xl font-bold">Admin login</h1>
            <p className="mt-2 text-sm text-slate-400">Sign in to manage portfolio projects.</p>
          </div>
          {error && <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
          <label className={labelClass}>
            Username
            <input
              autoComplete="username"
              required
              className={inputClass}
              value={credentials.username}
              onChange={event => setCredentials({ ...credentials, username: event.target.value })}
            />
          </label>
          <label className={labelClass}>
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              className={inputClass}
              value={credentials.password}
              onChange={event => setCredentials({ ...credentials, password: event.target.value })}
            />
          </label>
          <button disabled={busy} className="w-full rounded-lg bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60">
            {busy ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#070b18] px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <a href="/" className="text-sm text-cyan-300 hover:text-cyan-200">← View portfolio</a>
            <h1 className="mt-2 text-3xl font-bold">Project dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">Create, edit, and remove portfolio projects.</p>
          </div>
          <button onClick={logout} disabled={busy} className="rounded-lg border border-white/15 px-4 py-2 text-sm hover:bg-white/10 disabled:opacity-60">
            Sign out
          </button>
        </header>

        {error && <p role="alert" className="mb-6 rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]">
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Projects ({projects.length})</h2>
            {projects.length === 0 ? (
              <p className="rounded-xl border border-white/10 p-6 text-sm text-slate-400">No projects yet. Add one using the form.</p>
            ) : projects.map(project => (
              <article key={project.id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="min-w-0">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{project.category} · {project.tags.join(', ') || 'No tags'}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-300">{project.desc}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => editProject(project)} disabled={busy} className="rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-60">Edit</button>
                  <button onClick={() => deleteProject(project)} disabled={busy} className="rounded-lg border border-red-400/30 px-3 py-2 text-sm text-red-300 hover:bg-red-400/10 disabled:opacity-60">Delete</button>
                </div>
              </article>
            ))}
          </section>

          <form onSubmit={saveProject} className="h-fit space-y-4 rounded-xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-xl font-semibold">{editingId ? 'Edit project' : 'Add project'}</h2>
            <label className={labelClass}>Title
              <input required maxLength={120} className={inputClass} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} />
            </label>
            <label className={labelClass}>Description
              <textarea rows={4} maxLength={10000} className={inputClass} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} />
            </label>
            <label className={labelClass}>Category
              <input maxLength={40} className={inputClass} value={draft.category} onChange={event => setDraft({ ...draft, category: event.target.value })} />
            </label>
            <label className={labelClass}>Tags (comma-separated)
              <input className={inputClass} value={draft.tags} onChange={event => setDraft({ ...draft, tags: event.target.value })} />
            </label>
            <label className={labelClass}>Image URL
              <input maxLength={255} className={inputClass} value={draft.image} onChange={event => setDraft({ ...draft, image: event.target.value })} />
            </label>
            <label className={labelClass}>Live project URL
              <input maxLength={255} className={inputClass} value={draft.live} onChange={event => setDraft({ ...draft, live: event.target.value })} />
            </label>
            <label className={labelClass}>GitHub URL
              <input maxLength={255} className={inputClass} value={draft.github} onChange={event => setDraft({ ...draft, github: event.target.value })} />
            </label>
            <div className="flex gap-3">
              <button disabled={busy} className="rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60">
                {busy ? 'Saving...' : editingId ? 'Save changes' : 'Add project'}
              </button>
              {editingId && <button type="button" disabled={busy} onClick={() => { setDraft(emptyProject); setEditingId(null) }} className="rounded-lg border border-white/15 px-4 py-2.5 hover:bg-white/10">Cancel</button>}
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
