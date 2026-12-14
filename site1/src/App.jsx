import { useState } from 'react'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)

  // Переменные для хранения введенных данных
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Функция отправки формы на сервер в базу SQL
  const handleSubmit = async (e) => {
    e.preventDefault()

    const url = isLogin 
      ? 'http://localhost:3001/api/login' 
      : 'http://localhost:3001/api/register'

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, password })
      })

      const data = await response.json()
      alert(data.message) // Показываем ответ от базы данных
    } catch (error) {
      alert('Ошибка соединения с сервером! Убедитесь, что запущен node server.js')
    }
  }

  return (
    <>
      <div className="page-container">
        <div className="left-banner">
          <div className="photo-credit">Photo by Alexandr Podvalny</div>
        </div>

        <div className="right-panel">
          <div className="form-wrapper">
            <div className="logo">
              <div className="logo-icon">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L9 7h6l-3-5zm-2 6v12h4V8h-4zm-3 13v2h10v-2H7z"/>
                </svg>
              </div>
              <span className="logo-text">Lighthouse</span>
            </div>

            <h1 className="form-title">
              {isLogin ? 'Nice to see you again' : 'Create your account'}
            </h1>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="input-group">
                  <label>Full name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your full name" 
                    className="input-field"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="input-group">
                <label>{isLogin ? 'Login' : 'Email'}</label>
                <input
                  type="text"
                  placeholder={isLogin ? 'Email or phone number' : 'Enter your email address'}
                  className="input-field"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isLogin ? 'Enter password' : 'Create a password'}
                    className="input-field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="eye-btn"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="input-group">
                  <label>Confirm password</label>
                  <input type="password" placeholder="Re-enter password" className="input-field" />
                  <p className="hint-text">Min 8 characters required</p>
                </div>
              )}

              {isLogin ? (
                <div className="options-row">
                  <label className="checkbox-label">
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#" className="link">Forgot password?</a>
                </div>
              ) : (
                <div className="options-row">
                  <label className="checkbox-label">
                    <input type="checkbox" />
                    <span>
                      I agree to the <a href="#" className="link">Terms of Service</a> and <a href="#" className="link">Privacy Policy</a>
                    </span>
                  </label>
                </div>
              )}

              <button type="submit" className="btn-primary">
                {isLogin ? 'Sign in' : 'Create account'}
              </button>
            </form>

            <div className="divider"></div>

            <button type="button" className="btn-google">
              <b>G</b> {isLogin ? 'Or sign in with Google' : 'Or sign up with Google'}
            </button>

            {isLogin && (
              <button type="button" onClick={() => setIsLogin(false)} className="btn-primary">
                Sign up
              </button>
            )}

            <p className="switch-text">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button type="button" onClick={() => setIsLogin(!isLogin)} className="switch-btn">
                {isLogin ? 'Sign up now' : 'Sign in'}
              </button>
            </p>
          </div>

          <div className="footer-copyright">© Perfect Login 2021</div>
        </div>
      </div>
    </>
  )
}

export default App
