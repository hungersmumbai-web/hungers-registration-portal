"use client";

import { FormEvent, useState } from "react";
import { getSupabase } from "@/lib/supabase";

type Role = "employer" | "candidate" | "artist" | "guest";
const labels: Record<Role, string> = {
  employer: "Employer", candidate: "Candidate", artist: "Artist", guest: "Guest"
};

export default function RegistrationForm({ role }: { role: Role }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setMessage("");
    try {
      const supabase = getSupabase();
      const { error } = await supabase.from("registrations").insert({
        role, full_name: name.trim(), email: email.trim().toLowerCase(),
        phone: phone.trim(), organization: organization.trim() || null,
        details: details.trim() || null
      });
      if (error) throw error;
      setMessage("Thank you! Your registration has been submitted.");
      setName(""); setEmail(""); setPhone(""); setOrganization(""); setDetails("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to submit. Please try again.");
    } finally { setBusy(false); }
  }

  return <section className="formCard">
    <p className="eyebrow">JOIN THE COMMUNITY</p>
    <h1>{labels[role]} Registration</h1>
    <p className="muted">Enter your details below. Fields marked * are required.</p>
    <form onSubmit={submit}>
      <label>Full name *<input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name" /></label>
      <label>Email address *<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" /></label>
      <label>Mobile number *<input required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91..." autoComplete="tel" /></label>
      {role === "employer" && <label>Organization / Company<input value={organization} onChange={e=>setOrganization(e.target.value)} /></label>}
      <label>{role === "candidate" ? "Skills / Experience" : role === "artist" ? "Talent / Portfolio details" : role === "employer" ? "Hiring requirements" : "Message (optional)"}
        <textarea rows={4} value={details} onChange={e=>setDetails(e.target.value)} />
      </label>
      <button disabled={busy}>{busy ? "Submitting..." : "Submit registration"}</button>
    </form>
    {message && <p className="notice" role="status">{message}</p>}
    <p className="small">By submitting, you confirm that the information provided is accurate.</p>
  </section>;
}