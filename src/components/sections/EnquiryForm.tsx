"use client";

import { useLanguage } from "@/components/useLanguage";

import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown, CircleAlert } from "lucide-react";
import { enquiryCopy as copy, enquiryHostels } from "@/data/enquiry";
import { brandColors } from "@/data/brand";
import { money } from "@/data/pg";
import { hostelToday, prepareEnquiry, type Enquiry, type Errors } from "@/lib/enquiry";
import type { Pg } from "@/lib/types";

const control = "mt-2 block w-full min-w-0 rounded-xl border border-border bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent disabled:bg-cream disabled:text-muted aria-invalid:border-red-700 [color-scheme:light]";

export function EnquiryForm({ initialHostel = "" }: { initialHostel?: Pg["theme"] | "" }) {
  const { t } = useLanguage();
  const [values, setValues] = useState<Enquiry>({
    hostel: initialHostel, name: "", room: "", ac: copy.preferences[0], date: "", message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [today, setToday] = useState("");
  useEffect(() => {
    const refresh = () => setToday(hostelToday());
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);

  const hostel = enquiryHostels.find(pg => pg.id === values.hostel);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = prepareEnquiry(values);
    setErrors(result.errors);
    const first = Object.keys(result.errors)[0];
    if (first) document.getElementById("enquiry-" + first)?.focus();
    else if (result.url) window.open(result.url, "_blank", "noopener,noreferrer");
  }

  function field(key: keyof Enquiry, options?: string[][]) {
    const required = key !== "ac" && key !== "message";
    const id = "enquiry-" + key;
    const props = {
      id, required, value: values[key],
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? id + "-error" : undefined,
      onChange: (event: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const value = event.currentTarget.value;
        setValues({ ...values, [key]: value, ...(key === "hostel" && { room: "" }) });
        setErrors({ ...errors, [key]: undefined, ...(key === "hostel" && { room: undefined }) });
      },
    };
    return (
      <div className="min-w-0">
        <label className="text-sm font-semibold" htmlFor={id}>
          {t(copy.labels[key])}{required && <span aria-hidden className="text-xs text-accent"> *</span>}
          {!required && <span className="font-normal text-muted"> ({t(copy.optional)})</span>}
        </label>
        {options ? (
          <div className="relative">
            <select {...props} disabled={key === "room" && !hostel} className={control + " appearance-none pr-10 required:invalid:text-muted [&>option]:text-ink"}>
              {options.map(([value, label]) => <option key={value} value={value}>{t(label)}</option>)}
            </select>
            <ChevronDown aria-hidden size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-accent" />
          </div>
        ) : key === "message" ? (
          <textarea {...props} rows={3} placeholder={t(copy.message)} className={control} />
        ) : key === "date" ? (
          <input {...props} type="date" min={today} onFocus={() => setToday(hostelToday())} className={control} />
        ) : (
          <input {...props} type="text" placeholder={t(copy.name)} className={control} />
        )}
        {errors[key] && <p id={id + "-error"} role="alert" className="mt-2 flex items-start gap-2 text-sm text-red-700">
          <CircleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />{t(errors[key] ?? "")}
        </p>}
      </div>
    );
  }

  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className={`bg-cream px-4 ${initialHostel ? "border-t border-border py-14 md:py-20" : "py-16 md:py-24"}`}>
      <form onSubmit={submit} autoComplete="off" noValidate data-clarity-mask="true" aria-labelledby="enquiry-title"
        className="mx-auto max-w-3xl rounded-3xl border border-border bg-white/60 px-5 py-8 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <h2 id="enquiry-title" className="text-4xl sm:text-5xl"><span className="heading-inner">{t(copy.title)} <em style={{ color: `color-mix(in srgb, ${brandColors.gold} 47%, var(--ink))` }}>{t(copy.emphasis)}</em></span></h2>
          <p className="mt-3 text-muted">{t(copy.intro)}</p>
        </div>
        <fieldset disabled={!today} className="grid min-w-0 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            {field("hostel", [["", copy.choose], ...enquiryHostels.map(pg => [pg.id, pg.name])])}
          </div>
          {field("name")}
          <div className="min-w-0">
            {field("room", [["", hostel ? copy.chooseRoom : copy.first],
              ...(hostel?.rooms.map(r => [r.sharing, t(r.sharing) + " - " + money(r.monthlyRent)]) ?? [])])}
          </div>
          {field("ac", copy.preferences.map(option => [option, option]))}
          {field("date")}
          <div className="md:col-span-2">{field("message")}</div>
          <button type="submit" className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-brand px-3 py-3 font-semibold text-white shadow-sm hover:brightness-110 focus-visible:outline-brand md:col-span-2">
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor">
              <path fillRule="evenodd" d="M12 1a11 11 0 1 1-5.4 20.6L1 23l1.5-5.5A11 11 0 0 1 12 1Zm0 2a9 9 0 0 0-7.4 14.1l-.9 3.2 3.2-.8A9 9 0 1 0 12 3Z" />
              <path d="M8 6.8q.8-.3 1.2.5l1 2.3q.2.5-.2 1l-.8 1q1.2 2.2 3.7 3.2l1-1.2q.3-.5.9-.2l2.3 1.1q.5.2.3 1-.4 2.1-2.9 2.1-3-.3-6-3.4-2.4-2.6-2.2-5Q6.5 7.5 8 6.8Z" />
            </svg>
            {t(copy.submit)}
          </button>
        </fieldset>
        <p className="mt-3 text-center text-sm text-muted">{t(copy.note)}</p>
      </form>
    </section>
  );
}
