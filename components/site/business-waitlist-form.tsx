"use client";

import { FormEvent, useState } from "react";
import { IconArrowRight, IconCheck, IconStore } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";

const FORM_NAME = "business-waitlist";

const businessTypes = [
  "Restaurant or eatery",
  "Quick-service or commercial kitchen",
  "Bakery",
  "Caterer",
  "Food vendor",
  "Other",
];

const locationCounts = ["1 location", "2–3 locations", "4–10 locations", "More than 10"];

const field =
  "mt-2 h-12 w-full rounded-xl border border-line-strong bg-cream px-4 text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-3 focus:border-ember focus:ring-4 focus:ring-ember/15";
const label = "text-[0.875rem] font-semibold text-ink";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Posts to Netlify Forms. The page is prerendered, so Netlify finds the
 * `data-netlify` form in the built HTML and the fetch below submits to it.
 */
export function BusinessWaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    // Local testing only: /business?waitlist=success or ?waitlist=error fakes the
    // Netlify response, which does not exist on a dev server. Removed from production builds.
    if (process.env.NODE_ENV !== "production") {
      const mock = new URLSearchParams(window.location.search).get("waitlist");
      if (mock === "success" || mock === "error") {
        setTimeout(() => setStatus(mock), 600);
        return;
      }
    }

    try {
      const data = new FormData(event.currentTarget);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(`Waitlist submit failed: ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-card border border-ember-tint bg-ember-soft p-7 sm:p-8" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-ember text-white shadow-[var(--shadow-ember)]">
          <IconCheck className="size-6" />
        </span>
        <h2 className="mt-6 font-headline text-h3 text-ink">You&rsquo;re on the list.</h2>
        <p className="mt-3 leading-relaxed text-ink-2">
          Thanks for your interest in Potlly for Business. We&rsquo;ll be in touch when it&rsquo;s ready.
        </p>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="rounded-card border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p hidden>
        <label>
          Leave this field empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid size-12 place-items-center rounded-xl bg-ember-soft text-ember ring-1 ring-inset ring-ember-tint">
        <IconStore className="size-6" />
      </div>
      <h2 className="mt-6 font-headline text-h3 text-ink">Join the waitlist.</h2>
      <p className="mt-3 leading-relaxed text-ink-2">
        Tell us a little about your business and we&rsquo;ll let you know when Potlly for Business opens.
      </p>

      <div className="mt-7 grid gap-5">
        <div>
          <label htmlFor="biz-name" className={label}>
            Business name
          </label>
          <input id="biz-name" name="business_name" type="text" autoComplete="organization" required className={field} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="biz-type" className={label}>
              Business type
            </label>
            <select id="biz-type" name="business_type" required defaultValue="" className={field}>
              <option value="" disabled>
                Select one
              </option>
              {businessTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="biz-locations" className={label}>
              Locations
            </label>
            <select id="biz-locations" name="locations" required defaultValue="" className={field}>
              <option value="" disabled>
                Select one
              </option>
              {locationCounts.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="biz-city" className={label}>
            City
          </label>
          <input id="biz-city" name="city" type="text" autoComplete="address-level2" required className={field} />
        </div>

        <div>
          <label htmlFor="biz-contact" className={label}>
            Your name
          </label>
          <input id="biz-contact" name="contact_name" type="text" autoComplete="name" required className={field} />
        </div>

        <div>
          <label htmlFor="biz-email" className={label}>
            Email address
          </label>
          <input
            id="biz-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@yourbusiness.com"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="biz-phone" className={label}>
            Phone <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input id="biz-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>

      <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-3">
        We&rsquo;ll only use this to tell you about Potlly for Business. Unsubscribe whenever you like.
      </p>

      {status === "error" ? (
        <p role="alert" className="mt-4 rounded-xl border border-chili/25 bg-chili/5 px-4 py-3 text-[0.875rem] text-chili">
          Something went wrong and your details were not sent. Please try again.
        </p>
      ) : null}

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Join the waitlist"}
        <IconArrowRight className="size-[1.15rem]" />
      </Button>
    </form>
  );
}
