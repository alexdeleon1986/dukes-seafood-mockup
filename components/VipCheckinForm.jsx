'use client';
import { useId, useRef, useState } from 'react';
import { FORMS_ENABLED, FORM_LOCATIONS, isEmail, submitForm } from '@/lib/forms';
import { WP } from '@/lib/site';
import { Arrow } from '@/components/icons';
import Honeypot from '@/components/Honeypot';

export default function VipCheckinForm() {
  const id = useId();
  const form = useRef(null);
  const [f, setF] = useState({ email: '', loc: '', hp: '' });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | done
  const [failed, setFailed] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  if (!FORMS_ENABLED) {
    return (
      <div className="vip-form">
        <p className="form-note">Check-in here opens when the new site launches. Until then, members can check in on Duke&apos;s current site.</p>
        <a href={WP.vipCheckin} className="btn btn-primary btn-lg">Check in on dukesseafood.com <Arrow /></a>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFailed(false);
    const found = {
      ...(isEmail(f.email) ? {} : { email: 'Enter an email address like name@example.com.' }),
      ...(f.loc ? {} : { loc: 'Choose the restaurant where you dined.' }),
    };
    setErrors(found);
    const firstBad = ['email', 'loc'].find((k) => found[k]);
    if (firstBad) { form.current.elements[firstBad].focus(); return; }
    setState('sending');
    const ok = await submitForm('/api/vip-checkin/', f).catch(() => false);
    setState(ok ? 'done' : 'idle');
    setFailed(!ok);
  }

  if (state === 'done') {
    return (
      <div className="form-confirm" role="status">
        <h2 className="h-display">You&apos;re checked in</h2>
        <p>Watch your inbox over the next 24 hours for an offer from Duke. If it hasn&apos;t arrived, check your spam folder.</p>
      </div>
    );
  }

  const props = (k) => ({
    id: `${id}-${k}`,
    name: k,
    value: f[k],
    onChange: set(k),
    required: true,
    ...(errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {}),
  });
  const error = (k) => errors[k] && <p className="field-error" id={`${id}-${k}-err`} role="alert">{errors[k]}</p>;

  return (
    <form className="vip-form" ref={form} onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${id}-email`}>Email</label>
        <input type="email" autoComplete="email" inputMode="email" {...props('email')} />
        {error('email')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-loc`}>Restaurant location</label>
        <select {...props('loc')}>
          <option value="">Select a location</option>
          {FORM_LOCATIONS.map(([name, value]) => <option key={value} value={value}>{name}</option>)}
        </select>
        {error('loc')}
      </div>
      <Honeypot value={f.hp} onChange={set('hp')} />
      {failed && <p className="field-error" role="alert">That didn&apos;t go through on our end. Please try again in a moment.</p>}
      <button type="submit" className="btn btn-primary btn-lg" disabled={state === 'sending'}>{state === 'sending' ? 'Checking in' : 'Check in'}</button>
    </form>
  );
}
