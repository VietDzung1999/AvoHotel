import React, { useState } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  Building2,
  Bell,
  Anchor,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import './LoginPage.css';

interface LoginPageProps {
  onLoginSuccess: (user: string) => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    if (!trimmedUser || !trimmedPass) {
      setError('Vui lòng nhập tài khoản và mật khẩu.');
      return;
    }

    setIsLoading(true);

    // Hardcoded auth credentials
    setTimeout(() => {
      if (trimmedUser === 'sml' && trimmedPass === 'ssa') {
        onLoginSuccess(trimmedUser);
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không chính xác (gợi ý: sml / ssa)');
        setIsLoading(false);
      }
    }, 400);
  };

  const isUserValid = username.trim().length > 0;

  return (
    <div className="avo-login-shell">
      <div className="avo-login-container">
        {/* LEFT PANEL: Brand, Scenery & Heritage Accents */}
        <div className="avo-left-panel">
          {/* Background Visual Overlay */}
          <div className="avo-left-bg" />
          <div className="avo-left-overlay-b" />
          <div className="avo-left-overlay-r" />
          <div className="avo-glow-spot" />

          {/* TOP BAR: Brand Badge & Hotel Info */}
          <div className="avo-brand-bar" id="info-store-logo-name">
            <div className="avo-logo-badge">
              <img src="/Images/Logo/avo.jpg" alt="AVO Emblem" />
            </div>
            <div className="avo-brand-titles">
              <div className="avo-brand-name-row">
                <span className="hotel-name">NHAN TRI (Demo)</span>
                <span className="avo-dot-glow" />
              </div>
              <span className="avo-brand-sub">AUTONOMOUS ESTATE & ENTERPRISE INTELLIGENCE</span>
            </div>
          </div>

          {/* CENTER: Hero Block */}
          <div className="avo-hero-block">
            <h1 className="avo-hero-title">
              Living & Intelligence built for
              <span className="avo-hero-title-highlight">your next chapter.</span>
            </h1>
            <p className="avo-hero-desc">
              Autonomous property operations, wealth preservation ecosystems, and 24/7 bespoke AI concierge services.
            </p>

            {/* Metric Pills */}
            <div className="avo-metrics-row">
              <div className="avo-metric-item">
                <p className="avo-metric-val">$4.8B+</p>
                <p className="avo-metric-lbl">ASSETS OPTIMIZED</p>
              </div>
              <div className="avo-metric-divider" />
              <div className="avo-metric-item">
                <p className="avo-metric-val white">99.99%</p>
                <p className="avo-metric-lbl">SYSTEM FIDELITY</p>
              </div>
              <div className="avo-metric-divider" />
              <div className="avo-metric-item">
                <p className="avo-metric-val">24/7</p>
                <p className="avo-metric-lbl">REAL-TIME CONCIERGE</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Login Form & Features */}
        <div className="avo-right-panel">
          <div className="avo-ambient-light" />

          {/* TOP ACCESS BAR */}
          <div className="avo-top-bar">
            <div className="avo-mobile-brand">
              <div className="avo-mobile-logo-badge">
                <img src="/Images/Logo/avo.jpg" className="avo-mobile-logo" alt="AVO Emblem" />
              </div>
              <span className="hotel-name">NHAN TRI (Demo)</span>
            </div>
          </div>

          {/* CENTRAL INTERACTIVE LOGIN SUITE */}
          <div className="avo-login-suite">
            {/* Logo & Welcome */}
            <div className="avo-welcome-block">
              <div className="avo-avatar-halo">
                <div className="avo-halo-glow" />
                <img src="/Images/Logo/avobg.png" alt="AVO Monogram" className="avo-welcome-logo" />
              </div>
              <h2 className="avo-welcome-title">Welcome back</h2>
              <p className="avo-welcome-sub">
                Sign in to access your autonomous estate intelligence and concierge portal.
              </p>
            </div>

            {/* Authentication Form */}
            <form className="avo-auth-form" onSubmit={handleSubmit}>
              {error && (
                <div className="avo-error-alert" role="alert">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              {/* Email / Username */}
              <div className="avo-field-group">
                <label className="avo-field-label" htmlFor="login-username">
                  <User className="avo-label-icon" size={14} />
                  <span>Email or username</span>
                </label>
                <div className="avo-input-wrapper">
                  <User className="avo-input-icon" size={16} />
                  <input
                    id="login-username"
                    type="text"
                    className="avo-input"
                    placeholder="Email or username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError(null);
                    }}
                    autoComplete="username"
                    autoFocus
                  />
                  <CheckCircle2
                    className={`avo-check-icon ${isUserValid ? 'active' : ''}`}
                    size={16}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="avo-field-group">
                <div className="avo-label-header-row">
                  <label className="avo-field-label" htmlFor="login-password">
                    <Lock className="avo-label-icon" size={14} />
                    <span>Security Password</span>
                  </label>
                </div>
                <div className="avo-input-wrapper">
                  <Lock className="avo-input-icon" size={16} />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="avo-input"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="avo-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <div className="avo-submit-wrap">
                <button
                  type="submit"
                  className="avo-submit-btn"
                  disabled={isLoading}
                >
                  <span>{isLoading ? 'Signing in...' : 'Login'}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>

          {/* BOTTOM ECOSYSTEM: 4 Luxury Service Pillars & Footer */}
          <div className="avo-footer-ecosystem">
            <div className="avo-pillars-grid">
              <div className="avo-pillar-card">
                <div className="avo-pillar-header">
                  <Building2 size={14} />
                  <span>Asset Operations</span>
                </div>
                <p>Autonomous yield monitoring and estate telemetry.</p>
              </div>
              <div className="avo-pillar-card">
                <div className="avo-pillar-header">
                  <Bell size={14} />
                  <span>AI VIP Concierge</span>
                </div>
                <p>Dedicated private host, fleet & event orchestration.</p>
              </div>
              <div className="avo-pillar-card">
                <div className="avo-pillar-header">
                  <Anchor size={14} />
                  <span>Resort & Yacht Berth</span>
                </div>
                <p>Priority reserve at private clubs & marinas.</p>
              </div>
              <div className="avo-pillar-card">
                <div className="avo-pillar-header">
                  <ShieldCheck size={14} />
                  <span>Heritage Encryption</span>
                </div>
                <p>Swiss-standard legal & cryptographic security.</p>
              </div>
            </div>

            <div className="avo-footer-content">
              <p className="desc">
                The Host Management System is an innovative online platform designed to facilitate seamless connections between apartment owners and the management of residential complexes. This system simplifies the process of renting out rooms to guests, providing a user-friendly interface and a range of features tailored to meet the needs of both owners and management.
              </p>
              <footer className="footer">
                <span>POWER BY</span>
                <div className="avo-power-logo">
                  <img src="/Images/Logo/DNIcon.ico" alt="Power By Emblem" />
                </div>
              </footer>
              <div className="avo-copyright">
                <span>© 2025 AVO - AI Velocity Operations Inc. All rights reserved.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
