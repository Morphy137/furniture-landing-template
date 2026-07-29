"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} data-testid="contact-form">
      <div className="form-grid">
        <label>
          <span>Lorem name</span>
          <input name="name" type="text" autoComplete="name" required placeholder="Lorem ipsum" />
        </label>

        <label>
          <span>Lorem category</span>
          <select name="projectType" required defaultValue="">
            <option value="" disabled>Lorem select</option>
            <option>Lorem alpha</option>
            <option>Lorem beta</option>
            <option>Lorem gamma</option>
          </select>
        </label>

        <label>
          <span>Lorem location</span>
          <input name="location" type="text" autoComplete="address-level2" required placeholder="Lorem city" />
        </label>

        <label>
          <span>Lorem reference <small>optional</small></span>
          <input name="dimensions" type="text" placeholder="Lorem 00 × 00" />
        </label>

        <label className="form-wide">
          <span>Lorem range <small>optional</small></span>
          <select name="budget" defaultValue="">
            <option value="">Lorem select</option>
            <option>Lorem small</option>
            <option>Lorem medium</option>
            <option>Lorem large</option>
          </select>
        </label>

        <label className="form-wide">
          <span>Lorem message</span>
          <textarea
            name="description"
            rows={5}
            required
            minLength={15}
            placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          />
        </label>
      </div>

      <div className="form-submit">
        <p>
          Lorem ipsum dolor sit amet. Este formulario es únicamente una demostración visual.
        </p>
        <button className="button button-accent" type="submit">
          <span aria-live="polite">{submitted ? "Demo submitted" : "Lorem submit"}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="m5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
