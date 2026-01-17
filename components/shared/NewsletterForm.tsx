'use client';

import { FormEvent, useState } from 'react';

/**
 * Newsletter Form Component
 * Replaces newsletter.js logic (submission, rate limiting, UI states)
 */
export default function NewsletterForm({ action = 'https://loops.so/api/newsletter-form/...' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Rate limit check
    const lastSubmit = localStorage.getItem('newsletter_last_submit');
    if (lastSubmit && Date.now() - parseInt(lastSubmit) < 60000) {
      setStatus('error');
      setMessage('Too many signups, please try again later.');
      return;
    }

    setStatus('loading');
    localStorage.setItem('newsletter_last_submit', Date.now().toString());

    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `userGroup=&email=${encodeURIComponent(email)}`,
      });

      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        const data = await res.json();
        setStatus('error');
        setMessage(data.message || res.statusText);
      }
    } catch (error: unknown) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Failed to submit');
    }
  };

  if (status === 'success') {
    return (
      <div className="newsletter-success">
        <p>Thanks for subscribing!</p>
        <button onClick={() => setStatus('idle')} className="btn btn-sm btn-outline-primary">
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto my-4">
      <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-color bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 disabled:opacity-50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            disabled={status === 'loading'}
          />
          <div className="flex-shrink-0">
            <button
              className="w-full sm:w-auto px-6 py-2 bg-orange-color hover:bg-orange-600 text-white font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Loading...' : 'Subscribe'}
            </button>
          </div>
        </div>
        {status === 'error' && (
          <div className="text-red-500 text-sm mt-1">
            <small>{message}</small>
          </div>
        )}
      </form>
    </div>
  );
}
