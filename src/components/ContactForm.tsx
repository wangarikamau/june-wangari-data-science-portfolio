import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (import.meta.env.DEV) {
      setStatus('error');
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          name: String(data.get('name') ?? ''),
          email: String(data.get('email') ?? ''),
          message: String(data.get('message') ?? ''),
          'bot-field': String(data.get('bot-field') ?? ''),
        }),
      });

      if (!response.ok) throw new Error('Form submission failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-paper p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            className="mt-2 min-h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/15"
            placeholder="Your name"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="mt-2 min-h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/15"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm font-medium text-ink">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="mt-2 w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 text-ink outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/15"
          placeholder="A role, project or collaboration you have in mind..."
        />
      </label>

      <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" className="hidden" />

      <button
        type="submit"
        disabled={sending}
        className="btn mt-5 w-full bg-ink text-paper disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {sending ? 'Sending...' : 'Send message'}
      </button>

      <p className="mt-3 text-[11px] leading-5 text-muted">
        Submitted through Netlify Forms. I use your details only to reply to this message.
      </p>

      {status === 'success' ? (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-mist/70 p-3 text-sm text-ink">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
          Thanks — your message is queued. I will reply through the email address you provided.
        </p>
      ) : null}
      {status === 'error' ? (
        <p className="mt-4 rounded-xl border border-[#e4c9b8] bg-[#fbf0e8] p-3 text-sm text-[#6e3d25]">
          The form could not be submitted in this environment. Please use email or LinkedIn below.
        </p>
      ) : null}
    </form>
  );
}
