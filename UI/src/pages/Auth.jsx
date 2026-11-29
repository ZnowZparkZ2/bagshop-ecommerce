
import { useState } from 'react';
import { Link } from 'react-router';
import authCover from '../assets/fogue-auth-cover.jpg';
import './Auth.css';

function Auth({ mode }) {

  const isRegister = mode === 'register';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setMessage('');

    if (isRegister && fullName.trim() === '') {
      setError('Please enter your full name.');
      return;
    }

    if (isRegister && password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setMessage(
      isRegister
        ? 'Registration form validated. Account creation is not connected yet.'
        : 'Login form validated. Authentication is not connected yet.'
    );
  }

  return (
    <section className="auth-page">

      <div className="auth-image">
        <img src={authCover} alt="FOGUE fashion collection" />
      </div>

      <div className="auth-content">

        <Link to="/" className="auth-back">
          ← Back to home
        </Link>

        <div className="auth-card">

          <h1>
            {isRegister ? 'Welcome User!' : 'Welcome Back!'}
          </h1>

          <p className="auth-subtitle">
            {isRegister
              ? 'Create your account to join the list'
              : 'Log in to your FOGUE account'}
          </p>

          <form onSubmit={handleSubmit}>

            {isRegister && (
              <div className="auth-field">

                <label htmlFor="fullName">FULL NAME</label>

                <input
                  type="text"
                  id="fullName"
                  value={fullName}
                  onChange={event => setFullName(event.target.value)}
                  autoComplete="name"
                  required
                />

              </div>
            )}

            <div className="auth-field">

              <label htmlFor="email">EMAIL</label>

              <input
                type="email"
                id="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                autoComplete="email"
                required
              />

            </div>

            <div className="auth-field">

              <label htmlFor="password">PASSWORD</label>

              <div className="password-field">

                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  autoComplete={
                    isRegister ? 'new-password' : 'current-password'
                  }
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-pressed={showPassword}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>

              </div>

            </div>

            {isRegister && (
              <div className="auth-field">

                <label htmlFor="confirmPassword">
                  CONFIRM PASSWORD
                </label>

                <input
                  type={showPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={event =>
                    setConfirmPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  required
                />

              </div>
            )}

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <button type="submit" className="auth-submit">

              {isRegister ? 'Create account' : 'Log in'}

            </button>

          </form>

          <p className="auth-switch">

            {isRegister
              ? 'Already have an account? '
              : "Don't have an account? "}

            <Link to={isRegister ? '/login' : '/register'}>

              {isRegister ? 'Log in' : 'Sign up'}

            </Link>

          </p>

        </div>

      </div>

    </section>
  );
}

export default Auth;
