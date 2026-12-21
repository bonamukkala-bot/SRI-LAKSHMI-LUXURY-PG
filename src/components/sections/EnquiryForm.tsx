"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { enquiryCopy as copy, enquiryHostels, enquiryElectricity, roomCharges } from "@/data/enquiry";
import { money } from "@/data/pg";
import { hostelToday, prepareEnquiry, type Enquiry, type Errors } from "@/lib/enquiry";
import type { Pg } from "@/lib/types";

const control = "mt-2 block w-full min-w-0 rounded-xl border border-white/25 bg-[#142d47] px-4 py-3 text-base text-white placeholder:text-slate-300 focus-visible:outline-[#f4ce83] disabled:opacity-70 aria-invalid:border-rose-300 [color-scheme:dark]";

export function EnquiryForm({ initialHostel = "" }: { initialHostel?: Pg["theme"] | "" }) {
  const [values, setValues] = useState<Enquiry>({
    hostel: initialHostel, name: "", phone: "", room: "", ac: copy.preferences[0], date: "", message: "",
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
  const room = hostel?.rooms.find(r => r.sharing === values.room);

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
          {copy.labels[key]}{required && <span aria-hidden className="text-[#f4ce83]"> *</span>}
          {key === "message" && <span className="font-normal text-slate-300"> ({copy.optional})</span>}
        </label>
        {options ? (
          <div className="relative">
            <select {...props} disabled={key === "room" && !hostel} className={control + " appearance-none pr-10"}>
              {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <ChevronDown aria-hidden size={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#f4ce83]" />
          </div>
        ) : key === "message" ? (
          <textarea {...props} rows={3} placeholder={copy.message} className={control} />
        ) : key === "date" ? (
          <input {...props} type="date" min={today} onFocus={() => setToday(hostelToday())} className={control} />
        ) : (
          <input {...props} type={key === "phone" ? "tel" : "text"} placeholder={key === "phone" ? copy.phone : copy.name} className={control} />
        )}
        {errors[key] && <p id={id + "-error"} role="alert" className="mt-2 text-sm text-rose-200">{errors[key]}</p>}
      </div>
    );
  }

  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="scroll-mt-36 bg-[#061528] px-4 py-14 text-white md:py-20">
      <form onSubmit={submit} autoComplete="off" noValidate data-clarity-mask="true" aria-labelledby="enquiry-title"
        className="mx-auto max-w-3xl rounded-[2rem] border border-[#f4ce83]/30 bg-[#0d2139] px-5 py-8 shadow-2xl sm:p-10">
        <div className="mb-8 text-center">
          <h2 id="enquiry-title" className="text-4xl sm:text-5xl">{copy.title} <em className="text-[#f4ce83]">{copy.emphasis}</em></h2>
          <p className="mt-3 text-slate-300">{copy.intro}</p>
        </div>
        <fieldset disabled={!today} className="grid min-w-0 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            {field("hostel", [["", copy.choose], ...enquiryHostels.map(pg => [pg.id, pg.name])])}
          </div>
          {field("name")}
          {field("phone")}
          <div className="min-w-0 md:col-span-2">
            {field("room", [["", hostel ? copy.chooseRoom : copy.first],
              ...(hostel?.rooms.map(r => [r.sharing, r.sharing + " - " + money(r.monthlyRent)]) ?? [])])}
            <div aria-live="polite">
              {room && <div className="mt-3 rounded-xl border border-[#f4ce83]/25 bg-[#071a30] p-4 text-sm">
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {roomCharges(room).map(([label, amount]) => (
                    <div key={label}><dt className="text-slate-300">{label}</dt><dd className="text-lg font-semibold text-[#f4ce83]">{amount}</dd></div>
                  ))}
                </dl>
                <p className="mt-3 border-t border-white/15 pt-3 text-slate-200">{enquiryElectricity}</p>
              </div>}
            </div>
          </div>
          {field("ac", copy.preferences.map(option => [option, option]))}
          {field("date")}
          <div className="md:col-span-2">{field("message")}</div>
          <button type="submit" className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#f4ce83] px-3 py-3 font-bold text-[#061528] hover:bg-[#ffdda2] focus-visible:outline-white md:col-span-2">
            <MessageCircle aria-hidden className="shrink-0" size={21} />{copy.submit}
          </button>
        </fieldset>
        <p className="mt-3 text-center text-sm text-slate-300">{copy.note}</p>
      </form>
    </section>
  );
}
