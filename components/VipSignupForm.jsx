'use client';
import { useId, useRef, useState } from 'react';
import { FORMS_ENABLED, FORM_LOCATIONS, isEmail, submitForm } from '@/lib/forms';
import { WP } from '@/lib/site';
import { Arrow } from '@/components/icons';
import Honeypot from '@/components/Honeypot';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function VipSignupForm() {
  const id = useId();
  const form = useRef(null);
  const [f, setF] = useState({ first: '', email: '', month: '', day: '', loc: '', hp: '' });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | done | unsent
  const [failed, setFailed] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  async function handleSubmit(e) {
    e.preventDefault();
    setFailed(false);
    const found = {
      ...(f.first.trim() ? {} : { first: 'Enter your first name.' }),
      ...(isEmail(f.email) ? {} : { email: 'Enter an email address like name@example.com.' }),
      // One without the other can't be saved as a birthday.
      ...(Boolean(f.month) === Boolean(f.day) ? {} : { [f.month ? 'day' : 'month']: 'Pick both a month and a day, or leave both blank.' }),
    };
    setErrors(found);
    const firstBad = ['first', 'email', 'month', 'day'].find((k) => found[k]);
    if (firstBad) { form.current.elements[firstBad].focus(); return; }
    if (!FORMS_ENABLED) { setState('unsent'); return; }
    setState('sending');
    const ok = await submitForm('/api/vip-signup/', f).catch(() => false);
    setState(ok ? 'done' : 'idle');
    setFailed(!ok);
  }

  if (state === 'unsent') {
    return (
      <div className="form-confirm" role="status">
        <h2 className="h-display">Nothing was sent</h2>
        <p>Sign-up on this version of the site isn&apos;t open yet, so we didn&apos;t save what you typed. You can join today on Duke&apos;s current site.</p>
        <a href={WP.vipSignup} className="btn btn-primary btn-lg">Join on dukesseafood.com <Arrow /></a>
      </div>
    );
  }
  if (state === 'done') {
    return (
      <div className="form-confirm" role="status">
        <h2 className="h-display">Welcome to the club, {f.first}</h2>
        <p>Your 2-for-1 dinner offer is on its way to your inbox. If it hasn&apos;t arrived within a few minutes, check your spam folder.</p>
      </div>
    );
  }

  const props = (k) => ({
    id: `${id}-${k}`,
    name: k,
    value: f[k],
    onChange: set(k),
    ...(errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {}),
  });
  const error = (k) => errors[k] && <p className="field-error" id={`${id}-${k}-err`} role="alert">{errors[k]}</p>;

  return (
    <form className="vip-form" ref={form} onSubmit={handleSubmit} noValidate>
      {!FORMS_ENABLED && (
        <p className="form-note">Sign-up here opens when the new site launches. Until then, <a href={WP.vipSignup}>join on dukesseafood.com</a>.</p>
      )}
      <div className="field">
        <label htmlFor={`${id}-first`}>First name</label>
        <input type="text" autoComplete="given-name" required {...props('first')} />
        {error('first')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-email`}>Email</label>
        <input type="email" autoComplete="email" inputMode="email" required {...props('email')} />
        {error('email')}
      </div>
      <fieldset className="field">
        <legend>Birthday <span>(optional, for your free entree)</span></legend>
        <div className="field-row">
          <select autoComplete="bday-month" aria-label="Birth month" {...props('month')}>
            <option value="">Month</option>
            {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <select autoComplete="bday-day" aria-label="Birth day" {...props('day')}>
            <option value="">Day</option>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        {error('month')}{error('day')}
      </fieldset>
      <div className="field">
        <label htmlFor={`${id}-loc`}>Favorite location <span>(optional)</span></label>
        <select {...props('loc')}>
          <option value="">Select a location</option>
          {FORM_LOCATIONS.map(([name, value]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </div>
      <Honeypot value={f.hp} onChange={set('hp')} />
      {failed && <p className="field-error" role="alert">That didn&apos;t go through on our end. Please try again, or sign up at any Duke&apos;s.</p>}
      <button type="submit" className="btn btn-primary btn-lg" disabled={state === 'sending'}>{state === 'sending' ? 'Signing up' : 'Sign up'}</button>
    </form>
  );
}
