"use client";

import { useRef, type FormEvent } from "react";

const whatsappNumber = "919952604210";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I would like to discuss automating my business and marketing.")}`;
const contactEmail = "mabelgladwin199@gmail.com";

export default function ContactForm() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = [
      "Want to automate your business and marketing?",
      `Name: ${formData.get("name") ?? ""}`,
      `Phone Number: ${formData.get("phone") ?? ""}`,
      `Business Name: ${formData.get("business") ?? ""}`,
      `Mail ID: ${formData.get("email") ?? ""}`,
      `Message: ${formData.get("message") ?? ""}`
    ].join("\n");
    const query = new URLSearchParams({
      subject: "Business and Marketing Automation Inquiry",
      body
    });

    window.location.assign(`mailto:${contactEmail}?${query.toString()}`);
  }

  return (
    <>
      <button className="top-contact" type="button" onClick={() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
      }}>
        LET&apos;S TALK <span aria-hidden="true">↗</span>
      </button>
      <dialog
        ref={dialogRef}
        className="contact-modal"
        aria-labelledby="contact-modal-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="contact-modal-heading">
          <div>
            <p className="eyebrow">LET&apos;S TALK</p>
            <h2 id="contact-modal-title">Want to automate your business and marketing?</h2>
          </div>
          <button className="contact-modal-close" type="button" aria-label="Close form" onClick={() => dialogRef.current?.close()}>×</button>
        </div>
        <p className="contact-modal-note">Share a few details. Submit opens your email app with the message addressed to {contactEmail}; you can review and send it there.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="contact-form-field">
            Name
            <input autoFocus autoComplete="name" name="name" placeholder="First Last" required />
          </label>
          <label className="contact-form-field">
            Phone Number
            <input autoComplete="tel" name="phone" type="tel" required />
          </label>
          <label className="contact-form-field">
            Business Name
            <input autoComplete="organization" name="business" required />
          </label>
          <label className="contact-form-field">
            Mail ID
            <input autoComplete="email" name="email" type="email" required />
          </label>
          <label className="contact-form-field contact-form-message">
            Message
            <textarea name="message" rows={4} required />
          </label>
          <div className="contact-form-actions">
            <button className="button button-lime" type="submit">Submit <span aria-hidden="true">→</span></button>
            <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </form>
      </dialog>
    </>
  );
}
