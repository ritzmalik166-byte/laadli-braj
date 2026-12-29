"use client";

import { useEffect, useState } from "react";
import Select from "./Select";
import { Check } from "./Icons";
import { communities, site } from "@/lib/site";

const budgets = ["₹25 to 50 lakh", "₹50 lakh to 1 crore", "Above ₹1 crore", "Not sure yet"];

/** The next 14 office days (Monday to Saturday). */
function officeDays() {
  const out: string[] = [];
  const d = new Date();
  while (out.length < 14) {
    d.setDate(d.getDate() + 1);
    if (d.getDay()) out.push(d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }));
  }
  return out;
}

export default function VisitForm() {
  const [community, setCommunity] = useState<string>(communities[0]);
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [days, setDays] = useState<string[]>([]);
  const [request, setRequest] = useState("");
  const [err, setErr] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    setDays(officeDays());
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ community?: string; request?: string }>).detail;
      if (d.community) setCommunity(d.community);
      setRequest(d.request ?? "");
    };
    addEventListener("visit:prefill", onPrefill);
    return () => removeEventListener("visit:prefill", onPrefill);
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    if (g("_honey")) return;
    const next: Record<string, string> = {};
    if (!g("name")) next.name = "Please enter your name.";
    if (!/^\d{10,15}$/.test(g("phone").replace(/\D/g, ""))) next.phone = "Please enter a valid phone number.";
    if (g("email") && !/^\S+@\S+\.\S+$/.test(g("email"))) next.email = "Please check this email.";
    setErr(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `${request || "Site visit"} request | Laadli Group website`, _template: "table", _captcha: "false",
          Name: g("name"), Phone: g("phone"), Email: g("email") || "Not given", Community: community,
          Budget: budget || "Not given", "Preferred date": date || "Not given", "Also asked for": request || "Nothing else",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch { setStatus("error"); }
  };

  if (status === "sent") {
    return (
      <div className="visit-card visit-done" role="status" data-scrub>
        <span><Check size={28} /></span>
        <h3>Thank you</h3>
        <p>We have your request for {community}. Our team will call you to plan the visit.</p>
      </div>
    );
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="field">
      <span className="field-label">{label}</span>
      <input name={name} {...props} aria-invalid={!!err[name] || undefined} aria-describedby={err[name] ? `${name}-error` : undefined} />
      {err[name] && <span className="field-error" id={`${name}-error`} role="alert">{err[name]}</span>}
    </label>
  );

  return (
    <form className="visit-card" onSubmit={submit} noValidate data-scrub>
      <h3>Book a Site Visit</h3>
      {request && <p className="visit-tag">Also asking for: {request.toLowerCase()} <button type="button" onClick={() => setRequest("")}>Remove</button></p>}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden />
      {field("name", "Full Name", { placeholder: "Enter Your Name", autoComplete: "name", required: true })}
      <div className="field-row">
        {field("phone", "Phone Number", { placeholder: "+91", type: "tel", autoComplete: "tel", required: true })}
        {field("email", "Email", { placeholder: "you@example.com", type: "email", autoComplete: "email" })}
      </div>
      <div className="field-row">
        <Select label="Community" options={[...communities]} value={community} onChange={setCommunity} />
        <Select label="Budget" options={budgets} value={budget} onChange={setBudget} placeholder="Select a Budget" />
      </div>
      <Select label="Preferred Date" options={days} value={date} onChange={setDate} placeholder="Select a Date" />
      {status === "error" && <p className="field-error" role="alert">We could not send this just now. Please try again, or call {site.phone.display}.</p>}
      <button className="btn btn--primary btn--block" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Book a Site Visit"}</button>
      <p className="visit-note">By submitting, you agree to be contacted by Laadli Group about its projects.</p>
    </form>
  );
}
