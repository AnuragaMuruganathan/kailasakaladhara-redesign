"use client";
import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/site";
import Icon from "./Icon";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "choice";
  required?: boolean;
  options?: string[];
  wide?: boolean;
  autoComplete?: string;
};

/** Collects the enquiry and opens WhatsApp with the message ready to send to the academy. */
/** rows = number of field rows above the message box, which fills the remaining height */
export default function EnquiryForm({
  fields,
  subject,
  submit = "Send message",
  className,
  rows = 1,
}: {
  fields: Field[];
  subject: string;
  submit?: string;
  className?: string;
  rows?: number;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields.map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim() || "-"}`);
    window.open(waLink(`${subject}\n${lines.join("\n")}`), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className={`form ${className ?? ""}`} onSubmit={onSubmit}>
      <div className="form__grid" style={{ ["--rows" as string]: rows }}>
      {fields.map((f) => {
        const id = `f-${subject.replace(/\W+/g, "").toLowerCase()}-${f.name}`;
        if (f.type === "choice")
          return (
            <fieldset key={f.name} className={`form__field form__choice${f.wide ? " is-wide" : ""}`}>
              <legend>{f.label}</legend>
              <div>
                {f.options?.map((o, k) => (
                  <label key={o}>
                    <input type="radio" name={f.name} value={o} defaultChecked={k === 0} />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        return (
          <div key={f.name} className={`form__field${f.wide ? " is-wide" : ""}${f.type === "textarea" ? " is-grow" : ""}`}>
            <label htmlFor={id}>
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} rows={2} required={f.required} />
            ) : (
              <input id={id} name={f.name} type={f.type ?? "text"} required={f.required} autoComplete={f.autoComplete} spellCheck={f.type === "email" ? false : undefined} />
            )}
          </div>
        );
      })}
      </div>
      <div className="form__actions">
        <button type="submit" className="btn btn--gold">
          <Icon name="whatsapp" size={18} /> {submit}
        </button>
        <p className="form__note" role="status">
          {sent ? "WhatsApp opened with your message. Press send to reach us." : "Your message opens in WhatsApp, ready to send."}
        </p>
      </div>
    </form>
  );
}
