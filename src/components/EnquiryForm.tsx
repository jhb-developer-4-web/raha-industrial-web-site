"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { categories, products } from "@/content/products";
import { site, whatsappLink } from "@/content/site";
import { ChatIcon, MailIcon } from "./Icons";

type Values = { name: string; organisation: string; email: string; phone: string; product: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = { kind: "idle" | "sending" | "sent" | "failed" | "handed"; text?: string };

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your name.";
  const email = v.email.trim();
  const phone = v.phone.trim();
  if (!email && !phone) {
    errors.email = "Give an email address or a phone number so we can reply.";
    errors.phone = "Give a phone number or an email address.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Check the email address, e.g. name@hospital.in";
  if (phone && (!/^[+\d][\d\s()-]*$/.test(phone) || phone.replace(/\D/g, "").length < 8))
    errors.phone = "Check the phone number: at least 8 digits.";
  if (v.message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

function compose(v: Values) {
  const product = products.find((p) => p.slug === v.product)?.name ?? "General enquiry";
  const details = [
    "Website enquiry",
    `Name: ${v.name.trim()}`,
    v.organisation.trim() && `Organisation: ${v.organisation.trim()}`,
    v.email.trim() && `Email: ${v.email.trim()}`,
    v.phone.trim() && `Phone: ${v.phone.trim()}`,
    `Product: ${product}`,
  ].filter(Boolean);
  return [...details, "", v.message.trim()].join("\n");
}

/* Small line icons that sit inside each field, to the left of the text. */
const ICONS = {
  user: "M12 12a4 4 0 100-8 4 4 0 000 8z M4 20c0-3.6 3.6-5.5 8-5.5s8 1.900 8 5.500",
  building: "M5 21V4h10v17 M15 9h4v12 M3 21h18 M8.500 8h3 M8.500 12h3 M8.500 16h3",
  mail: "M3 6h18v12H3z M3 7l9 7 9-7",
  phone: "M6.600 3h3l1.500 4.500-2 1.500a12 12 0 006 6l1.500-2L21 14.500v3a3 3 0 01-3.200 3C10 20 4 14 3.500 6.200A3 3 0 016.600 3z",
  box: "M12 3l8 4.500v9L12 21l-8-4.500v-9z M4 7.500l8 4.500 8-4.500 M12 12v9",
  chat: "M4 5h16v11H10l-5 4v-4H4z M8.500 10.500h.01 M12 10.500h.01 M15.500 10.500h.01",
};

function Control({ icon, children }: { icon: keyof typeof ICONS; children: React.ReactNode }) {
  return (
    <span className="control">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
      {children}
    </span>
  );
}

const must = (
  <b className="must" aria-hidden="true">
    {" "}
    *
  </b>
);

function Form({ initialProduct }: { initialProduct: string }) {
  const [values, setValues] = useState<Values>({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    product: initialProduct,
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const direct = Boolean(site.formEndpoint);

  const field = (key: keyof Values) => ({
    id: `f-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `e-${key}` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((x) => ({ ...x, [key]: undefined }));
    },
  });

  const error = (key: keyof Values) =>
    errors[key] ? (
      <p className="field-error" id={`e-${key}`}>
        {errors[key]}
      </p>
    ) : null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const channel = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus({ kind: "idle" });
      form.querySelector<HTMLElement>(`#f-${first}`)?.focus();
      return;
    }

    const body = compose(values);
    if (direct) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...values, summary: body }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus({ kind: "sent", text: "Thank you. Your enquiry has been sent." });
      } catch {
        setStatus({
          kind: "failed",
          text: `Your enquiry was not sent. Please try again, or call ${site.phone} or email ${site.email}.`,
        });
      }
      return;
    }

    if (channel === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Product enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus({
        kind: "handed",
        text: `Your email app should now show the message. It reaches us only when you press send there. No email app? Write to ${site.email}.`,
      });
    } else {
      window.open(whatsappLink(body), "_blank", "noopener");
      setStatus({
        kind: "handed",
        text: "WhatsApp should now show the message. It reaches us only when you press send there.",
      });
    }
  }

  return (
    <form className="form" noValidate onSubmit={submit}>
      <div className="field">
        <label htmlFor="f-name">Your name{must}</label>
        <Control icon="user">
          <input {...field("name")} autoComplete="name" placeholder="Enter your full name" required />
        </Control>
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="f-organisation">
          Hospital or company <span>(optional)</span>
        </label>
        <Control icon="building">
          <input {...field("organisation")} autoComplete="organization" placeholder="Hospital or company name" />
        </Control>
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <Control icon="mail">
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder="Enter your email address" />
        </Control>
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="f-phone">Phone</label>
        <Control icon="phone">
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="Enter your phone number" />
        </Control>
        {error("phone")}
      </div>
      <p className="field-wide either">Give an email address or a phone number, so we can reply.</p>
      <div className="field field-wide">
        <label htmlFor="f-product">Product of interest</label>
        <Control icon="box">
          <select {...field("product")}>
            <option value="">General enquiry</option>
            {categories.map((c) => (
              <optgroup key={c.slug} label={c.name}>
                {products
                  .filter((p) => p.category === c.slug)
                  .map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </Control>
      </div>
      <div className="field field-wide">
        <label htmlFor="f-message">What do you need?{must}</label>
        <Control icon="chat">
          <textarea {...field("message")} rows={4} placeholder="Product, quantity, sizes and delivery location" required />
        </Control>
        {error("message")}
      </div>

      <div className="field-wide">
        {direct ? (
          <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Sending…" : "Send enquiry"}
          </button>
        ) : (
          <>
            <div className="actions">
              <button type="submit" className="btn btn-primary" value="whatsapp">
                <ChatIcon /> Send via WhatsApp
              </button>
              <button type="submit" className="btn btn-line" value="email">
                <MailIcon /> Send via email
              </button>
            </div>
            <p className="form-hint">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4" />
              </svg>
              Either button opens your own app with the message filled in. Nothing is stored on this website.
            </p>
          </>
        )}
        <p role="status" className={`form-status${status.text ? ` is-${status.kind}` : ""}`}>
          {status.text}
        </p>
      </div>
    </form>
  );
}

function FormFromUrl() {
  const slug = useSearchParams().get("product") ?? "";
  const known = products.some((p) => p.slug === slug) ? slug : "";
  return <Form key={known} initialProduct={known} />;
}

export default function EnquiryForm() {
  return (
    <Suspense fallback={<Form initialProduct="" />}>
      <FormFromUrl />
    </Suspense>
  );
}
