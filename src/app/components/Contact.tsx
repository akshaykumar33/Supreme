"use client";

import { FormEvent, useState } from "react";

const field =
  "mt-2 block w-full rounded-xl border border-ink/40 bg-white px-4 py-3 text-base text-ink focus:border-brand";

export default function Contact() {
  const [opened, setOpened] = useState(false);

  // There is no mail server behind this site, so the form hands over to the visitor's own mail app.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("fullname")}\n${data.get("email")}`;
    window.location.href = `mailto:info@supremegroup.co.in?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8 lg:py-16">
      <div className="grid gap-10 rounded-3xl bg-well p-6 sm:p-10 lg:grid-cols-[4fr_6fr] lg:p-14">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Get in touch</h2>
          <p className="mt-3 text-lg text-soft">For general enquiries</p>
          <address className="mt-8 space-y-5 text-lg not-italic">
            <p>
              110, 16th Road, Chembur,
              <br />
              Mumbai 400071
            </p>
            <p>
              <a className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-brand" href="tel:+912225208822">
                +91 22 25208822
              </a>
              <br />
              <a className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-brand" href="mailto:info@supremegroup.co.in">
                info@supremegroup.co.in
              </a>
            </p>
          </address>
        </div>
        <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
          <label className="font-medium">
            Full name
            <input name="fullname" type="text" autoComplete="name" required className={field} />
          </label>
          <label className="font-medium">
            E-mail
            <input name="email" type="email" autoComplete="email" required className={field} />
          </label>
          <label className="font-medium sm:col-span-2">
            Subject
            <input name="subject" type="text" required className={field} />
          </label>
          <label className="font-medium sm:col-span-2">
            Message
            <textarea name="message" rows={5} required className={field} />
          </label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button
              type="submit"
              className="h-12 rounded-full bg-brand px-8 font-medium text-white transition-colors hover:bg-brand-deep active:translate-y-px"
            >
              Write the email
            </button>
            <p role="status" className="text-soft">
              {opened ? "Your mail app should now be open with the message." : "Opens your mail app with the message filled in."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
