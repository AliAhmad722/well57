"use client"

import { useState, useEffect } from "react"

export default function AutoChangingPage() {
  const [page, setPage] = useState(0)

  // Page auto switch logic
  useEffect(() => {
    const interval = setInterval(() => {
      setPage((prev) => (prev + 1) % 3) // 3 pages -> loop
    }, 5000) // 5 seconds
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-blue-600 to-indigo-800 text-white transition-all duration-1000">
      {page === 0 && (
        <section className="text-center animate-fade-in">
          <h1 className="text-6xl font-bold mb-4">⚡ Welcome to Ali Ahmad</h1>
          <p className="text-lg opacity-80">Ye pehla page hai jo khud se dusre page me change hoga.</p>
        </section>
      )}

      {page === 1 && (
        <section className="text-center animate-fade-in">
          <h1 className="text-6xl font-bold mb-4">🌌 Magic Page</h1>
          <p className="text-lg opacity-80">Ye doosra page hai, automatically aaya.</p>
        </section>
      )}

      {page === 2 && (
        <section className="text-center animate-fade-in">
          <h1 className="text-6xl font-bold mb-4">🚀 Over Power UI</h1>
          <p className="text-lg opacity-80">Ye teesra page hai, ab ye cycle phir repeat hoga.</p>
        </section>
      )}
    </main>
  )
}
