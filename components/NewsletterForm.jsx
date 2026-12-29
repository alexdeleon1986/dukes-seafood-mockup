'use client';
import { useId, useRef, useState } from 'react';
import { FORMS_ENABLED, isEmail, submitForm } from '@/lib/forms';
import { Arrow } from '@/components/icons';
import Honeypot from '@/components/Honeypot';

export default function NewsletterForm() {
  const id = useId();
  const input = useRef(null);
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done
  const [error, setError] = useState('');

  // Nothing to type into until sign-up works: the button goes to the sign-up page.
  if (!FORMS_ENABLED) {
    return (
      <div className="newsletter-cta">
        <a href="/vip-club-sign-up/" className="btn btn-cream btn-lg">Join the email club <Arrow /></a>
        <p className="newsletter-fineprint">One email a couple times a month. Unsubscribe anytime.</p>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!isEmail(email)) {
      setError('Enter an email address like name@example.com.');
      input.current?.focus();
      return;
    }
    setState('sending');
    const ok = await submitForm('/api/vip-signup/', { first: 'Newsletter', email, hp }).catch(() => false);
    setState(ok ? 'done' : 'idle');
    if (!ok) setError('That didn\u2019t go through on our end. Please try again in a moment.');
  }

  if (state === 'done') {
    return <p className="newsletter-done" role="status">You&apos;re in. Watch your inbox for the 2-for-1 offer.</p>;
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor={`${id}-email`}>Email address</label>
      <div className="newsletter-row">
        <input
          id={`${id}-email`}
          ref={input}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-note`}
        />
        <button type="submit" className="btn btn-cream" disabled={state === 'sending'}>{state === 'sending' ? 'Joining' : 'Join'}</button>
      </div>
      <Honeypot value={hp} onChange={(e) => setHp(e.target.value)} />
      <p id={`${id}-note`} className={error ? 'newsletter-error' : 'newsletter-fineprint'} role={error ? 'alert' : undefined}>
        {error || 'One email a couple times a month. Unsubscribe anytime.'}
      </p>
    </form>
  );
}
