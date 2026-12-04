"use client";

import { useState } from "react";

type Errors = { name?: string; email?: string; message?: string };

const inputStyle =
  "mt-2 w-full border border-rule bg-bg px-4 py-3 text-fg focus:border-brand focus:outline-none";

function checkForm(name: string, email: string, message: string): Errors {
  const errors: Errors = {};

  if (!name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "That email doesn’t look right. Try something like name@example.com.";
  }

  if (message.trim().length < 10) {
    errors.message = "Tell us a bit more about the project (at least 10 characters).";
  }

  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = checkForm(
      String(data.get("name") ?? ""),
      String(data.get("email") ?? ""),
      String(data.get("message") ?? "")
    );
    setErrors(found);

    if (Object.keys(found).length === 0) {
      // There is no backend in this assignment. In a real project this is
      // where the data would be sent to an API route.
      setSent(true);
      form.reset();
    }
  };

  if (sent) {
    return (
      <div role="status" className="node border border-rule bg-card p-8">
        <h3 className="font-display text-3xl font-bold">Message sent</h3>
        <p className="mt-2 text-muted">Thanks for getting in touch. We reply to every enquiry within two working days.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="node space-y-5 border border-rule bg-card p-6 sm:p-8">
      <div>
        <label htmlFor="name" className="text-sm font-semibold">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className={inputStyle}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && <p id="name-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputStyle}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <p id="email-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={inputStyle}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <p id="message-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-brand px-7 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 sm:w-auto"
      >
        Send message
      </button>
    </form>
  );
}
