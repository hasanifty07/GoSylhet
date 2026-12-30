import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './context/AuthContext'
import { isSupabaseConfigured } from './lib/supabase'
import App from './App'
import './index.css'

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } })

function ConfigurationRequired() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-4">
      <section className="w-full max-w-lg rounded-xl border border-tea-100 bg-white p-6">
        <h1 className="text-2xl font-extrabold text-tea-900">Supabase setup required</h1>
        <p className="mt-3 text-sm text-tea-700">
          The app cannot start until the Supabase environment variables are configured.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-tea-900">
          <li>Create <code>.env</code> from <code>.env.example</code>.</li>
          <li>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.</li>
          <li>Restart the Vite development server.</li>
        </ol>
      </section>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  isSupabaseConfigured ? (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <AuthProvider><App /></AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  ) : <ConfigurationRequired />
)
