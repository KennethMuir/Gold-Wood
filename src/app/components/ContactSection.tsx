"use client";

import { useState } from "react";

const enquiryTypes = [
  "General Enquiry",
  "Product Information",
  "Pricing and Quotations",
  "Bespoke Furniture",
  "Home Furniture",
  "Office and Commercial Furniture",
  "Other",
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Submission destination will be connected later.
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="bg-[#f6f2eb] px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#a17b43]">
            GET IN TOUCH
          </p>

          <h2 className="mb-6 font-serif text-4xl leading-tight text-[#382719] md:text-5xl">
            Let us help you furnish your space.
          </h2>

          <p className="max-w-md leading-8 text-[#75695d]">
            Contact our team for product information, pricing, custom furniture
            requests and professional assistance with your furniture needs.
          </p>

          <div className="mt-10 border-t border-[#d8cbbb] pt-6">
            <p className="text-sm font-semibold tracking-wider text-[#382719]">
              GOLD WOOD
            </p>
            <p className="mt-2 text-sm text-[#75695d]">
              Quality furniture. Considered spaces. Timeless design.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 shadow-sm md:p-10">
          <h3 className="mb-2 font-serif text-2xl text-[#382719]">
            Contact Our Team
          </h3>
          <p className="mb-8 text-sm text-[#75695d]">
            Complete the form below and tell us how we can assist you.
          </p>

          {submitted ? (
            <div
              role="status"
              className="border border-[#d8cbbb] bg-[#f6f2eb] p-6 text-[#382719]"
            >
              <p className="font-semibold">Thank you for your enquiry.</p>
              <p className="mt-2 text-sm">
                The form is ready for connection to our enquiry service.
                Submission is not yet enabled.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-sm font-semibold underline"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm text-[#382719]">
                  Full Name *
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    className="mt-2 w-full border border-[#d8cbbb] bg-transparent px-4 py-3 outline-none transition focus:border-[#a17b43]"
                  />
                </label>

                <label className="block text-sm text-[#382719]">
                  Email Address *
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full border border-[#d8cbbb] bg-transparent px-4 py-3 outline-none transition focus:border-[#a17b43]"
                  />
                </label>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm text-[#382719]">
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Your phone number"
                    className="mt-2 w-full border border-[#d8cbbb] bg-transparent px-4 py-3 outline-none transition focus:border-[#a17b43]"
                  />
                </label>

                <label className="block text-sm text-[#382719]">
                  Enquiry Type *
                  <select
                    required
                    name="enquiryType"
                    defaultValue=""
                    className="mt-2 w-full border border-[#d8cbbb] bg-white px-4 py-3 outline-none focus:border-[#a17b43]"
                  >
                    <option value="" disabled>
                      Select an enquiry
                    </option>
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-sm text-[#382719]">
                Subject *
                <input
                  required
                  name="subject"
                  placeholder="What would you like to discuss?"
                  className="mt-2 w-full border border-[#d8cbbb] bg-transparent px-4 py-3 outline-none focus:border-[#a17b43]"
                />
              </label>

              <label className="block text-sm text-[#382719]">
                Your Message *
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Please provide details about your enquiry..."
                  className="mt-2 w-full resize-y border border-[#d8cbbb] bg-transparent px-4 py-3 outline-none focus:border-[#a17b43]"
                />
              </label>

              <button
                type="submit"
                className="w-full bg-[#382719] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-white transition hover:bg-[#a17b43] sm:w-auto"
              >
                SEND ENQUIRY
              </button>

              <p className="text-xs leading-6 text-[#897d70]">
                Fields marked with * are required. Your contact details will
                be used to respond to your enquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}