import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Car, BadgeDollarSign, Phone, CheckCircle2, ArrowRight, ArrowLeft, Lock, MapPin, BriefcaseBusiness, Home, FileSignature, Sparkles, Building2, Star, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/meednzka";

const steps = ["Contact", "Identity", "Address", "Employment", "Budget", "Vehicle", "Consent"];

export default function AutoFinancingLeadWebsite() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({});
  const addressInputRef = useRef(null);
  const progress = Math.round(((step + 1) / steps.length) * 100);

  useEffect(() => {
    if (window.google && window.google.maps && window.google.maps.places && addressInputRef.current) {
      const autocomplete = new window.google.maps.places.Autocomplete(addressInputRef.current, {
        types: ["address"],
        componentRestrictions: { country: "ca" },
        fields: ["formatted_address", "address_components"],
      });
      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (place?.formatted_address) {
          updateField("homeAddress", place.formatted_address);
          addressInputRef.current.value = place.formatted_address;
        }
      });
    }
  }, [step]);

  const updateField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));
  const nextStep = () => step < steps.length - 1 && setStep(step + 1);
  const prevStep = () => step > 0 && setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          source: "Auto Finance Website Lead",
          submittedAt: new Date().toISOString(),
          ...formData,
        }),
      });
      if (response.ok || FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#060811] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_35%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,52px_52px,52px_52px]" />
      </div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-xl"><Zap size={22} /></div>
          <div>
            <p className="text-lg font-black tracking-tight">Approved by Manu</p>
            <p className="text-xs text-slate-400">Premium Auto Finance</p>
          </div>
        </div>
        <a href="tel:+14372240801" className="hidden rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10 md:block">Call now</a>
      </nav>

      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-84px)] max-w-7xl items-center gap-10 px-5 pb-12 pt-4 lg:grid-cols-[1fr_520px]">
        <motion.section initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur">
            <Sparkles size={16} /> Private, fast, lender-style application
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
            Auto financing that feels premium from the first click.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A modern pre-qualification experience for customers looking for cars, SUVs, trucks, and flexible payment options across different credit situations.
          </p>

          <div className="mt-9 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Secure consent" },
              { icon: Building2, label: "Lender-ready info" },
              { icon: Star, label: "Premium experience" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur">
                <Icon className="text-cyan-300" size={24} />
                <p className="mt-4 text-sm font-semibold text-slate-100">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-cyan-300" /> No long boring form</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-cyan-300" /> Mobile-first funnel</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-cyan-300" /> Email lead delivery</span>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <Card className="rounded-[2rem] border-white/10 bg-white/95 text-slate-950 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur">
            <CardContent className="p-6 md:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div className="mb-7">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-800">{steps[step]}</span>
                      <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-black text-white">{progress}%</span>
                    </div>
                    <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-400 transition-all duration-300" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="mt-3 text-xs font-medium text-slate-500">Step {step + 1} of {steps.length}</p>
                  </div>

                  <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="min-h-[410px]">
                    {step === 0 && <ContactStep formData={formData} updateField={updateField} />}
                    {step === 1 && <IdentityStep formData={formData} updateField={updateField} />}
                    {step === 2 && <AddressStep addressInputRef={addressInputRef} formData={formData} updateField={updateField} />}
                    {step === 3 && <EmploymentStep formData={formData} updateField={updateField} />}
                    {step === 4 && <BudgetStep formData={formData} updateField={updateField} />}
                    {step === 5 && <VehicleStep formData={formData} updateField={updateField} />}
                    {step === 6 && <ConsentStep formData={formData} updateField={updateField} />}
                  </motion.div>

                  <div className="mt-7 flex gap-3">
                    {step > 0 && <Button type="button" variant="outline" onClick={prevStep} className="flex-1 rounded-2xl py-6"><ArrowLeft size={18} className="mr-2" /> Back</Button>}
                    {step < steps.length - 1 ? (
                      <Button type="button" onClick={nextStep} className="flex-1 rounded-2xl bg-slate-950 py-6 text-base hover:bg-slate-800">Continue <ArrowRight size={18} className="ml-2" /></Button>
                    ) : (
                      <Button type="submit" className="flex-1 rounded-2xl bg-slate-950 py-6 text-base hover:bg-slate-800">Submit Application</Button>
                    )}
                  </div>
                </form>
              ) : (
                <div className="py-16 text-center">
                  <CheckCircle2 className="mx-auto text-green-600" size={70} />
                  <h2 className="mt-6 text-3xl font-black">Application Received</h2>
                  <p className="mt-3 text-slate-600">Thanks. A finance specialist will contact you shortly.</p>
                  <a href="tel:+14372240801"><Button className="mt-7 rounded-2xl bg-slate-950 px-8 py-6">Call Now</Button></a>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.section>
      </main>
    </div>
  );
}

function Field({ label, children }) {
  return <label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>{children}</label>;
}

const inputClass = "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

function ContactStep({ formData, updateField }) {
  return <div><h2 className="text-3xl font-black">Let’s start with you</h2><p className="mt-2 text-sm text-slate-600">Your basic contact details.</p><div className="mt-7 grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="First name"><input required name="firstName" value={formData.firstName || ""} onChange={(e) => updateField("firstName", e.target.value)} className={inputClass} placeholder="First name" /></Field><Field label="Last name"><input required name="lastName" value={formData.lastName || ""} onChange={(e) => updateField("lastName", e.target.value)} className={inputClass} placeholder="Last name" /></Field></div><Field label="Phone number"><input required name="phone" value={formData.phone || ""} onChange={(e) => updateField("phone", e.target.value)} type="tel" className={inputClass} placeholder="Phone number" /></Field><Field label="Email address"><input required name="email" value={formData.email || ""} onChange={(e) => updateField("email", e.target.value)} type="email" className={inputClass} placeholder="Email address" /></Field></div></div>;
}

function IdentityStep({ formData, updateField }) {
  return <div><div className="flex items-center gap-3"><FileSignature className="text-blue-700" /><h2 className="text-3xl font-black">Identity</h2></div><p className="mt-2 text-sm text-slate-600">Just your date of birth. No SIN. No driver’s licence.</p><div className="mt-7 grid gap-4"><Field label="Date of birth"><input required name="dateOfBirth" value={formData.dateOfBirth || ""} onChange={(e) => updateField("dateOfBirth", e.target.value)} type="date" className={inputClass} /></Field></div></div>;
}

function AddressStep({ addressInputRef, formData, updateField }) {
  return <div><div className="flex items-center gap-3"><MapPin className="text-blue-700" /><h2 className="text-3xl font-black">Address</h2></div><p className="mt-2 text-sm text-slate-600">Canadian address details for the application.</p><div className="mt-7 grid gap-4"><Field label="Current home address"><input required ref={addressInputRef} name="homeAddress" value={formData.homeAddress || ""} onChange={(e) => updateField("homeAddress", e.target.value)} autoComplete="street-address" className={inputClass} placeholder="Start typing your address" /></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="City"><input required name="city" value={formData.city || ""} onChange={(e) => updateField("city", e.target.value)} className={inputClass} placeholder="City" /></Field><Field label="Province"><select required name="province" value={formData.province || ""} onChange={(e) => updateField("province", e.target.value)} className={inputClass}><option value="">Select province</option><option>Ontario</option><option>Manitoba</option><option>Alberta</option><option>British Columbia</option><option>Saskatchewan</option><option>Quebec</option><option>Nova Scotia</option><option>New Brunswick</option><option>Newfoundland and Labrador</option><option>Prince Edward Island</option></select></Field></div><div className="grid gap-4 sm:grid-cols-2"><Field label="Postal code"><input required name="postalCode" value={formData.postalCode || ""} onChange={(e) => updateField("postalCode", e.target.value)} className={inputClass} placeholder="A1A 1A1" /></Field><Field label="Time at address"><select required name="timeAtAddress" value={formData.timeAtAddress || ""} onChange={(e) => updateField("timeAtAddress", e.target.value)} className={inputClass}><option value="">Select</option><option>Less than 6 months</option><option>6-12 months</option><option>1-2 years</option><option>2+ years</option></select></Field></div></div></div>;
}

function EmploymentStep({ formData, updateField }) {
  return <div><div className="flex items-center gap-3"><BriefcaseBusiness className="text-blue-700" /><h2 className="text-3xl font-black">Employment</h2></div><p className="mt-2 text-sm text-slate-600">Helps understand lender fit.</p><div className="mt-7 grid gap-4"><Field label="Employment status"><select required name="employmentStatus" value={formData.employmentStatus || ""} onChange={(e) => updateField("employmentStatus", e.target.value)} className={inputClass}><option value="">Select</option><option>Full-time</option><option>Part-time</option><option>Self-employed</option><option>Student</option><option>Retired</option><option>Other</option></select></Field><Field label="Employer name"><input required name="employer" value={formData.employer || ""} onChange={(e) => updateField("employer", e.target.value)} className={inputClass} placeholder="Employer or business name" /></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="Job title"><input name="jobTitle" value={formData.jobTitle || ""} onChange={(e) => updateField("jobTitle", e.target.value)} className={inputClass} placeholder="Position" /></Field><Field label="Time employed"><select required name="timeEmployed" value={formData.timeEmployed || ""} onChange={(e) => updateField("timeEmployed", e.target.value)} className={inputClass}><option value="">Select</option><option>Less than 3 months</option><option>3-6 months</option><option>6-12 months</option><option>1-2 years</option><option>2+ years</option></select></Field></div><Field label="Monthly income before tax"><input required name="monthlyIncome" value={formData.monthlyIncome || ""} onChange={(e) => updateField("monthlyIncome", e.target.value)} className={inputClass} placeholder="$4,500" /></Field></div></div>;
}

function BudgetStep({ formData, updateField }) {
  return <div><div className="flex items-center gap-3"><Home className="text-blue-700" /><h2 className="text-3xl font-black">Budget</h2></div><p className="mt-2 text-sm text-slate-600">Payment comfort and housing info.</p><div className="mt-7 grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Rent or own"><select required name="housingStatus" value={formData.housingStatus || ""} onChange={(e) => updateField("housingStatus", e.target.value)} className={inputClass}><option value="">Select</option><option>Rent</option><option>Own</option><option>Live with family</option></select></Field><Field label="Monthly housing payment"><input required name="housingPayment" value={formData.housingPayment || ""} onChange={(e) => updateField("housingPayment", e.target.value)} className={inputClass} placeholder="$1,800" /></Field></div><Field label="Preferred monthly car payment"><input name="preferredPayment" value={formData.preferredPayment || ""} onChange={(e) => updateField("preferredPayment", e.target.value)} className={inputClass} placeholder="$500/month" /></Field><Field label="Down payment available"><select required name="downPayment" value={formData.downPayment || ""} onChange={(e) => updateField("downPayment", e.target.value)} className={inputClass}><option value="">Select</option><option>$0</option><option>$500 - $1,000</option><option>$1,000 - $2,500</option><option>$2,500 - $5,000</option><option>$5,000+</option></select></Field></div></div>;
}

function VehicleStep({ formData, updateField }) {
  return <div><div className="flex items-center gap-3"><Car className="text-blue-700" /><h2 className="text-3xl font-black">Vehicle</h2></div><p className="mt-2 text-sm text-slate-600">What are they looking for?</p><div className="mt-7 grid gap-4"><Field label="Vehicle type"><select required name="vehicleType" value={formData.vehicleType || ""} onChange={(e) => updateField("vehicleType", e.target.value)} className={inputClass}><option value="">Select</option><option>Sedan</option><option>SUV</option><option>Truck</option><option>Van</option><option>No preference</option></select></Field><Field label="Do you have a trade-in?"><select required name="tradeIn" value={formData.tradeIn || ""} onChange={(e) => updateField("tradeIn", e.target.value)} className={inputClass}><option value="">Select</option><option>Yes</option><option>No</option><option>Maybe</option></select></Field><Field label="Vehicle notes"><textarea name="vehicleNotes" value={formData.vehicleNotes || ""} onChange={(e) => updateField("vehicleNotes", e.target.value)} className={inputClass} rows="4" placeholder="Example: 7-seater SUV, AWD, under $600/month" /></Field></div></div>;
}

function ConsentStep({ formData, updateField }) {
  return <div><div className="flex items-center gap-3"><Lock className="text-blue-700" /><h2 className="text-3xl font-black">Consent</h2></div><p className="mt-2 text-sm text-slate-600">Final step before submission.</p><div className="mt-7 grid gap-4"><Field label="Electronic signature"><input required name="signature" value={formData.signature || ""} onChange={(e) => updateField("signature", e.target.value)} className={inputClass} placeholder="Type your full legal name" /></Field><label className="flex gap-3 rounded-3xl border bg-slate-50 p-4 text-xs leading-relaxed text-slate-600"><input required name="contactConsent" checked={!!formData.contactConsent} onChange={(e) => updateField("contactConsent", e.target.checked)} type="checkbox" className="mt-1" />I agree to be contacted by phone, text, or email about my auto financing request. Message/data rates may apply.</label><label className="flex gap-3 rounded-3xl border bg-slate-50 p-4 text-xs leading-relaxed text-slate-600"><input required name="creditConsent" checked={!!formData.creditConsent} onChange={(e) => updateField("creditConsent", e.target.checked)} type="checkbox" className="mt-1" />I authorize Approved by Manu and its lending partners to collect, use, and disclose my personal information for the purpose of reviewing my auto financing request. I understand a full credit application may require authorization for a credit bureau review with Equifax, TransUnion, or another credit reporting agency. Submission does not guarantee approval, rate, term, payment, or vehicle availability.</label></div></div>;
}
