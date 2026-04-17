import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function Register() {
  const { errors } = usePage().props;
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.post('/register', form);
  };

  return (
    <>
      <Head title="Create Account" />
      <div className="min-h-[calc(100vh-68px)] grid grid-cols-2 max-lg:grid-cols-1">
        {/* Visual Side */}
        <div className="relative overflow-hidden flex flex-col justify-end items-start max-lg:hidden">
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat grayscale brightness-[0.72] transition-transform duration-[8000ms] hover:scale-[1.03]"
            style={{
              backgroundImage: 'url("/images/register-bg.jpg")'
            }}
          />
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                'linear-gradient(to top, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.45) 40%, rgba(8,8,8,0.1) 70%, transparent 100%)',
            }}
          />
          <div className="absolute top-0 left-0 right-0 h-0.5 z-[3] bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

          <div className="relative z-[2] p-12 w-full">
            <span className="text-[9px] tracking-[0.5em] uppercase text-gold mb-4 block">
              Join the Maison
            </span>
            <div className="w-10 h-px bg-gradient-to-r from-gold to-transparent mb-4" />
            <h2 className="font-display text-[clamp(44px,5.5vw,76px)] font-light text-[#f5f0e8] leading-[0.9] mb-4">
              Begin <em className="italic text-gold-light">Here</em>
            </h2>
            <p className="text-[10px] tracking-[0.18em] text-text/70 uppercase">
              Create your YSL Beauté account
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="flex flex-col justify-center px-20 py-16 bg-ysl-char max-lg:px-8">
          <h2 className="font-display text-[32px] text-text-light mb-2">Create Account</h2>
          <p className="text-[10px] tracking-[0.08em] text-text-muted mb-9">
            Join the YSL experience
          </p>

          {/* Errors */}
          {Object.keys(errors).length > 0 && (
            <div className="p-3 bg-status-danger/10 border border-status-danger/25 text-status-danger text-[10px] tracking-[0.06em] rounded-ysl mb-4">
              {Object.values(errors).flat().map((err, i) => (
                <p key={i}>{err}</p>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-5 mb-5">
              <div>
                <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">First Name</label>
                <input type="text" value={form.first_name} onChange={handleChange('first_name')} placeholder="Jean"
                  className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl" />
              </div>
              <div>
                <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Last Name</label>
                <input type="text" value={form.last_name} onChange={handleChange('last_name')} placeholder="Laurent"
                  className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl" />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Email Address</label>
              <input type="email" value={form.email} onChange={handleChange('email')} placeholder="you@example.com"
                className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl" />
            </div>

            <div className="mb-5">
              <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Password</label>
              <input type="password" value={form.password} onChange={handleChange('password')} placeholder="Min 6 characters"
                className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl" />
            </div>

            <div className="mb-5">
              <label className="block text-[9px] tracking-[0.3em] uppercase text-text-muted mb-2">Confirm Password</label>
              <input type="password" value={form.password_confirmation} onChange={handleChange('password_confirmation')} placeholder="Re-enter password"
                className="form-focus-glow w-full bg-ysl-surface border border-border-gold text-text px-4 py-3 text-[11px] tracking-[0.06em] outline-none transition-colors rounded-ysl" />
            </div>

            <button
              type="submit"
              className="w-full bg-gold text-ysl-black font-body text-[9px] font-medium tracking-[0.28em] uppercase py-3.5 hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(201,168,76,0.25)] transition-all duration-300"
            >
              Create Account
            </button>
          </form>

          <p className="text-[10px] tracking-[0.06em] text-text-muted mt-5 text-center">
            Already have an account?{' '}
            <Link href="/login" className="text-gold-light underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
