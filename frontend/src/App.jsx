
import { useEffect, useState } from 'react'
import {
  ShieldCheck, LayoutDashboard, Boxes, GitBranch, Rocket,
  ShieldAlert, Activity, Settings, Search, Bell, ChevronDown,
  Server, Container, Menu, X,
  RefreshCw, Plus, Pencil, Trash2, XCircle
} from 'lucide-react'

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getHealth
} from './services/api'

const navigation = [
  { title: 'OVERVIEW', items: [{ name: 'Dashboard', icon: LayoutDashboard }] },
  { title: 'DELIVERY', items: [
    { name: 'Applications', icon: Boxes },
    { name: 'CI/CD Pipelines', icon: GitBranch },
    { name: 'Deployments', icon: Rocket },
  ]},
  { title: 'SECURITY', items: [
    { name: 'Vulnerability Scans', icon: ShieldAlert },
    { name: 'Security Policies', icon: ShieldCheck },
  ]},
  { title: 'INFRASTRUCTURE', items: [
    { name: 'Kubernetes', icon: Server },
    { name: 'Containers', icon: Container },
  ]},
]

const emptyForm = {
  name: '',
  description: '',
  status: 'Active',
}

function Sidebar({ mobileOpen, setMobileOpen, active, setActive }) {
  return (
    <aside className={`${mobileOpen ? 'flex' : 'hidden'} lg:flex fixed lg:static inset-y-0 left-0 z-50 w-64 flex-col border-r border-slate-800 bg-[#0c1322]`}>
      <div className="flex h-[76px] items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
          <ShieldCheck size={25} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-[0.12em] text-white">
            SENTINEL<span className="text-cyan-400">OPS</span>
          </h1>
          <p className="text-[9px] tracking-[0.25em] text-slate-500">
            DEVSECOPS PLATFORM
          </p>
        </div>
        <button onClick={() => setMobileOpen(false)} className="ml-auto text-slate-400 lg:hidden">
          <X size={20}/>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {navigation.map(group => (
          <div key={group.title} className="mb-7">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-600">
              {group.title}
            </p>
            {group.items.map(item => (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name)
                  setMobileOpen(false)
                }}
                className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  active === item.name
                    ? 'bg-cyan-400/10 text-cyan-300'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <item.icon size={17}/>
                {item.name}
                {active === item.name &&
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-400"/>
                }
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center gap-3 rounded-lg p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-cyan-300">
            AD
          </div>
          <div>
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-slate-500">Platform Administrator</p>
          </div>
          <Settings size={17} className="ml-auto text-slate-500"/>
        </div>
      </div>
    </aside>
  )
}

function App() {
  const [active, setActive] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [applications, setApplications] = useState([])
  const [backendOnline, setBackendOnline] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  async function loadData() {
    setLoading(true)
    setError('')

    try {
      const [apps, health] = await Promise.all([
        getApplications(),
        getHealth()
      ])

      setApplications(apps)
      setBackendOnline(health.status === 'UP')
    } catch (err) {
      setError(err.message || 'Unable to load platform data')
      setBackendOnline(false)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    async function initialLoad() {
      try {
        const [apps, health] = await Promise.all([
          getApplications(),
          getHealth()
        ])

        if (!cancelled) {
          setApplications(apps)
          setBackendOnline(health.status === 'UP')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load platform data')
          setBackendOnline(false)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    initialLoad()

    return () => {
      cancelled = true
    }
  }, [])

  function openCreateForm() {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
    setError('')
  }

  function openEditForm(app) {
    setForm({
      name: app.name || '',
      description: app.description || '',
      status: app.status || 'Active',
    })
    setEditingId(app.id)
    setShowForm(true)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim()) {
      setError('Application name is required.')
      return
    }

    setSaving(true)
    setError('')

    try {
      if (editingId !== null) {
        await updateApplication(editingId, form)
      } else {
        await createApplication(form)
      }

      setShowForm(false)
      setForm(emptyForm)
      setEditingId(null)
      await loadData()
    } catch (err) {
      setError(err.message || 'Unable to save application')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return
    }

    setError('')

    try {
      await deleteApplication(id)
      await loadData()
    } catch (err) {
      setError(err.message || 'Unable to delete application')
    }
  }

  const filteredApplications = applications.filter(app =>
    `${app.name} ${app.description || ''} ${app.status || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )



  return (
    <div className="flex min-h-screen bg-[#080d18] text-slate-200">
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        active={active}
        setActive={setActive}
      />

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <main className="min-w-0 flex-1">
        <header className="flex h-[76px] items-center justify-between border-b border-slate-800 bg-[#0c1322]/80 px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="text-slate-400 lg:hidden">
              <Menu/>
            </button>
            <div>
              <p className="text-sm font-semibold text-white">{active}</p>
              <p className="hidden text-xs text-slate-500 sm:block">
                Security and delivery command center
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <button onClick={loadData} className="text-slate-400 hover:text-cyan-300" title="Refresh data">
              <RefreshCw size={18}/>
            </button>
            <Bell size={19} className="text-slate-400"/>
            <div className="hidden h-8 w-px bg-slate-800 sm:block"/>
            <span className="flex items-center gap-2 text-xs text-slate-300">
              <span className={`h-2 w-2 rounded-full ${backendOnline ? 'bg-emerald-400' : 'bg-red-400'}`}/>
              AWS Production
              <ChevronDown size={14}/>
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-5 md:p-8">

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
              <XCircle size={17}/>
              {error}
              <button onClick={() => setError('')} className="ml-auto">Dismiss</button>
            </div>
          )}

          {active === 'Applications' ? (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs text-slate-500">Workspace / Delivery / Applications</p>
                  <h2 className="text-2xl font-bold text-white md:text-3xl">
                    Application Management
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Manage applications stored in your PostgreSQL database.
                  </p>
                </div>

                <button
                  onClick={openCreateForm}
                  className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  <Plus size={17}/> Add Application
                </button>
              </div>

              <div className="mb-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#0c1322] p-5">
                  <p className="text-xs text-slate-500">TOTAL APPLICATIONS</p>
                  <p className="mt-2 text-3xl font-bold text-white">
                    {applications.length}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0c1322] p-5">
                  <p className="text-xs text-slate-500">BACKEND CONNECTION</p>
                  <p className={`mt-2 text-xl font-bold ${backendOnline ? 'text-emerald-400' : 'text-red-400'}`}>
                    {backendOnline ? 'Connected' : 'Disconnected'}
                  </p>
                </div>
              </div>

              {showForm && (
                <form
                  onSubmit={handleSubmit}
                  className="mb-6 rounded-xl border border-cyan-500/30 bg-[#0c1322] p-5"
                >
                  <h3 className="mb-5 font-semibold text-white">
                    {editingId !== null ? 'Edit Application' : 'Register New Application'}
                  </h3>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="text-xs text-slate-400">
                      Application Name *
                      <input
                        required
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        placeholder="e.g. payment-service"
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
                      />
                    </label>

                    <label className="text-xs text-slate-400">
                      Status
                      <select
                        value={form.status}
                        onChange={e => setForm({...form, status: e.target.value})}
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                        <option value="Development">Development</option>
                      </select>
                    </label>

                    <label className="text-xs text-slate-400 md:col-span-2">
                      Description
                      <textarea
                        rows="3"
                        value={form.description}
                        onChange={e => setForm({...form, description: e.target.value})}
                        placeholder="Describe this application..."
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      disabled={saving}
                      className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-50"
                    >
                      {saving ? 'Saving...' : editingId !== null ? 'Update Application' : 'Create Application'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm text-slate-300"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <section className="rounded-xl border border-slate-800 bg-[#0c1322] p-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white">Registered Applications</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Live records retrieved from Spring Boot API
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2">
                    <Search size={15} className="text-slate-500"/>
                    <input
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search applications..."
                      className="w-40 bg-transparent text-xs text-white outline-none"
                    />
                  </div>
                </div>

                {loading ? (
                  <p className="py-12 text-center text-sm text-slate-500">
                    Loading applications...
                  </p>
                ) : filteredApplications.length === 0 ? (
                  <div className="py-12 text-center">
                    <Boxes size={35} className="mx-auto mb-3 text-slate-600"/>
                    <p className="font-medium text-slate-300">
                      {applications.length === 0 ? 'No applications registered yet' : 'No matching applications'}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {applications.length === 0
                        ? 'Create your first application to store it in PostgreSQL.'
                        : 'Try another search term.'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-[10px] tracking-wider text-slate-500">
                          <th className="pb-3">ID</th>
                          <th className="pb-3">APPLICATION</th>
                          <th className="pb-3">DESCRIPTION</th>
                          <th className="pb-3">STATUS</th>
                          <th className="pb-3">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApplications.map(app => (
                          <tr key={app.id} className="border-b border-slate-800/70 last:border-0">
                            <td className="py-4 font-mono text-slate-500">{app.id}</td>
                            <td className="py-4 font-medium text-white">{app.name}</td>
                            <td className="max-w-[230px] py-4 text-slate-400">
                              {app.description || 'No description'}
                            </td>
                            <td className="py-4">
                              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-400">
                                {app.status || 'Unknown'}
                              </span>
                            </td>
                            <td className="py-4">
                              <div className="flex gap-3">
                                <button onClick={() => openEditForm(app)} className="text-cyan-400 hover:text-cyan-300" title="Edit">
                                  <Pencil size={16}/>
                                </button>
                                <button onClick={() => handleDelete(app.id)} className="text-red-400 hover:text-red-300" title="Delete">
                                  <Trash2 size={16}/>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          ) : active === 'Dashboard' ? (
            <>
              <div className="mb-8">
                <p className="mb-2 text-xs text-slate-500">Workspace / Overview</p>
                <h2 className="text-2xl font-bold text-white md:text-3xl">Platform Overview</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monitor your DevSecOps platform.
                </p>
              </div>

              <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0c1322] p-4">
                <Activity className={backendOnline ? 'text-emerald-400' : 'text-red-400'}/>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {backendOnline ? 'Backend operational' : 'Backend connection unavailable'}
                  </p>
                  <p className="text-xs text-slate-500">
                    Live health check from Spring Boot
                  </p>
                </div>
                <span className="ml-auto text-xs text-slate-400">
                  {backendOnline ? 'API ONLINE' : 'API OFFLINE'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {label:'TOTAL APPLICATIONS',value:applications.length,icon:Boxes},
                  {label:'BACKEND STATUS',value:backendOnline?'Online':'Offline',icon:Activity},
                  {label:'DATABASE RECORDS',value:applications.length,icon:Server},
                  {label:'PLATFORM',value:'SENTINEL OPS',icon:ShieldCheck},
                ].map(item => (
                  <div key={item.label} className="rounded-xl border border-slate-800 bg-[#0c1322] p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <p className="text-[10px] font-bold tracking-wider text-slate-500">{item.label}</p>
                      <item.icon size={19} className="text-cyan-400"/>
                    </div>
                    <p className="text-2xl font-bold text-white">{item.value}</p>
                  </div>
                ))}
              </div>

              <section className="mt-6 rounded-xl border border-slate-800 bg-[#0c1322] p-5">
                <h3 className="font-semibold text-white">Application Summary</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Your dashboard now uses live application records from the backend.
                </p>
                <button
                  onClick={() => setActive('Applications')}
                  className="mt-5 rounded-lg bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950"
                >
                  Manage Applications →
                </button>
              </section>
            </>
          ) : (
            <section className="rounded-xl border border-slate-800 bg-[#0c1322] p-8">
              <h2 className="text-2xl font-bold text-white">{active}</h2>
              <p className="mt-3 text-sm text-slate-400">
                This module will be integrated with live platform data in a later stage.
              </p>
            </section>
          )}

          <footer className="mt-10 flex flex-wrap justify-between gap-3 border-t border-slate-800 py-5 text-[10px] text-slate-600">
            <span>© 2026 SENTINEL OPS · DEVSECOPS PLATFORM</span>
            <span className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${backendOnline ? 'bg-emerald-400' : 'bg-red-400'}`}/>
              {backendOnline ? 'Connected to Spring Boot API' : 'Backend disconnected'}
            </span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
