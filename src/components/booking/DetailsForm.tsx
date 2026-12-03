"use client";

import { useState } from "react";
import { EMAIL_RE, PHONE_RE } from "./lib";

export interface Details {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  postal: string;
  city: string;
  notes: string;
}

export const EMPTY_DETAILS: Details = { firstName: "", lastName: "", phone: "", email: "", address: "", postal: "", city: "", notes: "" };

export function validateDetails(d: Details): Partial<Record<keyof Details, string>> {
  const e: Partial<Record<keyof Details, string>> = {};
  if (!d.firstName.trim()) e.firstName = "Votre prénom est requis.";
  if (!d.lastName.trim()) e.lastName = "Votre nom est requis.";
  if (!PHONE_RE.test(d.phone.trim())) e.phone = "Numéro invalide, ex. 06 12 34 56 78.";
  if (!EMAIL_RE.test(d.email.trim())) e.email = "Adresse e-mail invalide.";
  if (d.address.trim().length < 4) e.address = "Indiquez le numéro et la rue.";
  if (!/^\d{5}$/.test(d.postal.trim())) e.postal = "Code postal à 5 chiffres.";
  if (!d.city.trim()) e.city = "Indiquez la ville.";
  return e;
}

interface Props {
  value: Details;
  onChange: (d: Details) => void;
  onSubmit: () => void;
  submitting: boolean;
  serverError: string | null;
  formId: string;
}

const input =
  "mt-1 block min-h-[52px] w-full rounded-[10px] border bg-white px-4 text-base text-ink placeholder:text-ink-soft/80";

export default function DetailsForm({ value, onChange, onSubmit, submitting, serverError, formId }: Props) {
  const [touched, setTouched] = useState<Partial<Record<keyof Details, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const errors = validateDetails(value);
  const show = (k: keyof Details) => (touched[k] || submitted) && errors[k];
  const outOfZone = /^\d{5}$/.test(value.postal) && !/^(88|52|54)/.test(value.postal);

  const field = (
    k: keyof Details,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    cls = "",
  ) => (
    <div className={cls}>
      <label htmlFor={`${formId}-${k}`} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={`${formId}-${k}`}
        name={k}
        value={value[k]}
        onChange={(e) => onChange({ ...value, [k]: e.target.value })}
        onBlur={() => setTouched((t) => ({ ...t, [k]: true }))}
        aria-invalid={!!show(k)}
        aria-describedby={show(k) ? `${formId}-${k}-err` : undefined}
        className={`${input} ${show(k) ? "border-err" : "border-chrome"}`}
        {...props}
      />
      {show(k) && (
        <p id={`${formId}-${k}-err`} className="mt-1 text-sm text-err">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form
      id={formId}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        if (Object.keys(errors).length === 0 && !submitting) onSubmit();
        else {
          const first = Object.keys(errors)[0];
          if (first) document.getElementById(`${formId}-${first}`)?.focus();
        }
      }}
      className="grid grid-cols-2 gap-x-4 gap-y-4"
    >
      {field("firstName", "Prénom", { autoComplete: "given-name", type: "text" }, "col-span-2 sm:col-span-1")}
      {field("lastName", "Nom", { autoComplete: "family-name", type: "text" }, "col-span-2 sm:col-span-1")}
      {field("phone", "Téléphone", { autoComplete: "tel", type: "tel", inputMode: "tel", placeholder: "06 12 34 56 78" }, "col-span-2 sm:col-span-1")}
      {field("email", "E-mail", { autoComplete: "email", type: "email", inputMode: "email", placeholder: "vous@exemple.fr" }, "col-span-2 sm:col-span-1")}
      {field("address", "Adresse de l'intervention", { autoComplete: "street-address", type: "text", placeholder: "12 rue des Lilas" }, "col-span-2")}
      {field("postal", "Code postal", { autoComplete: "postal-code", type: "text", inputMode: "numeric", maxLength: 5, pattern: "[0-9]*" }, "col-span-1")}
      {field("city", "Ville", { autoComplete: "address-level2", type: "text" }, "col-span-1")}
      {outOfZone && (
        <p role="status" className="col-span-2 rounded-card border border-blue-light bg-foam p-3 text-sm text-ink">
          Ce code postal est hors de notre zone habituelle (Vosges, Haute-Marne &amp; Meurthe-et-Moselle) : vous pouvez réserver, on vous recontactera pour confirmer.
        </p>
      )}
      <div className="col-span-2">
        <label htmlFor={`${formId}-notes`} className="text-sm font-semibold text-ink">
          Précisions <span className="font-normal text-ink-soft">(facultatif)</span>
        </label>
        <textarea
          id={`${formId}-notes`}
          rows={3}
          value={value.notes}
          onChange={(e) => onChange({ ...value, notes: e.target.value })}
          placeholder="Accès, étage, état du textile…"
          className={`${input} border-chrome py-3`}
        />
      </div>
      {serverError && (
        <p role="alert" className="col-span-2 rounded-card border border-err/40 bg-white p-3 text-err">
          {serverError}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="col-span-2 hidden min-h-[56px] rounded-full bg-blue px-8 font-display text-lg font-semibold text-white transition-colors hover:bg-blue-deep disabled:opacity-60 md:block"
      >
        {submitting ? "Envoi…" : "Confirmer la réservation"}
      </button>
    </form>
  );
}
