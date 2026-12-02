import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import './App.css'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
)

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setStatus('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    setLoading(false)

    if (error) {
      setStatus(error.message)
      return
    }

    setStatus('Вход выполнен! Теперь можно вернуться в PingPlay.')
  }

  return (
    <main className="page">
      <header className="navbar">
        <div className="brand"><span>🐧</span> Ping<span>Play</span></div>
        <div className="online"><i /> ИГРОВОЕ СООБЩЕСТВО</div>
      </header>

      <section className="content">
        <div className="welcome">
          <div className="mascot">🐧<small>✦</small></div>
          <div className="tag">WELCOME TO PINGPLAY</div>
          <h1>Твоя игра.<br /><span>Твои друзья.</span></h1>
          <p>Подтверди почту, войди в аккаунт и возвращайся к своим друзьям!</p>
        </div>

        <div className="auth-card">
          <div className="card-icon">✉️</div>
          <h2>Подтверждение аккаунта</h2>
          <p className="description">Войди в подтверждённый аккаунт PingPlay</p>

          <form onSubmit={handleLogin}>
            <label>Электронная почта
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </label>

            <label>Пароль
              <input
                type="password"
                placeholder="Твой пароль"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </label>

            <button disabled={loading}>
              {loading ? 'Проверяем...' : 'Войти в PingPlay →'}
            </button>
          </form>

          {status && <div className="status">{status}</div>}

          <div className="hint">
            🐧 После входа можно вернуться в приложение.
          </div>
        </div>
      </section>

      <footer>© 2026 PINGPLAY <span>MADE FOR GAMERS 🐧</span></footer>
    </main>
  )
}

export default App
