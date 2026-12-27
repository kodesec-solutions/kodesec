"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, FileText, UploadCloud, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Web3Forms caps attachments, so anything larger has to come in as a link. */
const MAX_CV_BYTES = 1024 * 1024;

/**
 * Application form → Web3Forms, including the CV as an attachment on the email.
 * Falls back to a plain mailto when the access key isn't configured.
 */
type RoleGroup = { group: string; roles: string[] };

const OTHER = "Something else";

export default function ApplyForm({ email, options }: { email: string; options: RoleGroup[] }) {
  const [role, setRole] = useState(options[0]?.roles[0] ?? OTHER);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function takeFile(f: File | undefined) {
    if (!f) return;
    setFile(f);
    setError("");
    if (f.size > MAX_CV_BYTES) setError("That CV is over 1 MB. Compress it, or paste a link to it above instead.");
  }

  function onDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (!dropped || !inputRef.current) return;
    const dt = new DataTransfer();
    dt.items.add(dropped);
    inputRef.current.files = dt.files;
    takeFile(dropped);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!key) {
      setStatus("error");
      setError(`The form isn't configured yet — please email ${email} directly.`);
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const cv = data.get("attachment");
    if (cv instanceof File && cv.size > 0 && cv.size > MAX_CV_BYTES) {
      setStatus("error");
      setError("That CV is over 1 MB. Compress it, or paste a link to it instead and leave the file empty.");
      return;
    }
    if (cv instanceof File && cv.size === 0) data.delete("attachment");

    const other = String(data.get("role_other") ?? "").trim();
    const applied = role === OTHER && other ? `${OTHER} — ${other}` : role;
    data.append("access_key", key);
    data.append("subject", `Careers: ${applied}`);
    setStatus("sending");
    try {
      // no headers — the browser sets the multipart boundary itself
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Something went wrong.");
      setStatus("sent");
      form.reset();
      setFile(null);
      const w = window as unknown as { dataLayer?: unknown[] };
      w.dataLayer?.push({ event: "application_submitted", role });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Network error — please try again, or email us directly.");
    }
  }

  if (status === "sent") {
    return (
      <div className="card p-10 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/15 text-brand">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-fg">Application received</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-fg-2">
          It lands in the founders&apos; inbox, not an applicant tracking system. If there is a fit you will hear from one of them.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-line-2 bg-tint/[0.02] px-4 py-3 text-sm text-fg placeholder:text-fg-3 outline-none transition focus:border-brand/60 focus:bg-tint/[0.04]";

  return (
    <form onSubmit={onSubmit} className="card space-y-6 p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-sm text-fg-2">What are you applying for?</span>
          <div className="relative mt-2">
            <select
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={cn(field, "cursor-pointer appearance-none pr-11")}
            >
              {options.map((g) => (
                <optgroup key={g.group} label={g.group}>
                  {g.roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-3" />
          </div>
        </label>

        {role === OTHER && (
          <label className="block sm:col-span-2">
            <span className="text-sm text-fg-2">Which role, then?</span>
            <input
              name="role_other"
              required
              placeholder="Tell us what you do and where you would fit"
              className={cn(field, "mt-2")}
            />
          </label>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-fg-2">Name</span>
          <input name="name" required autoComplete="name" className={cn(field, "mt-2")} />
        </label>
        <label className="block">
          <span className="text-sm text-fg-2">Email</span>
          <input name="email" type="email" required autoComplete="email" className={cn(field, "mt-2")} />
        </label>
        <label className="block">
          <span className="text-sm text-fg-2">Where you are based</span>
          <input name="location" placeholder="Dhaka, remote, London…" className={cn(field, "mt-2")} />
        </label>
        <label className="block">
          <span className="text-sm text-fg-2">Years doing this work</span>
          <input name="experience" placeholder="e.g. 3" inputMode="numeric" className={cn(field, "mt-2")} />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm text-fg-2">Links to your work</span>
          <input
            name="links"
            placeholder="Writeups, GitHub, CVEs, CTF profile, LinkedIn — or a link to your CV"
            className={cn(field, "mt-2")}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm text-fg-2">
            The thing you are most proud of breaking <span className="text-fg-3">(or building)</span>
          </span>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="A few sentences beats a cover letter. What was it, how did you find it, what did you learn?"
            className={cn(field, "mt-2 resize-y")}
          />
        </label>
      </div>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        data-over={dragging}
        className="kd-drop group flex cursor-pointer items-center gap-5 rounded-2xl bg-tint/[0.02] p-6"
      >
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
          <span aria-hidden="true" className="kd-drop-ring absolute inset-0 rounded-2xl border border-brand/40" />
          <span className="kd-drop-doc flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand">
            {file ? <FileText className="h-5 w-5" /> : <UploadCloud className="h-5 w-5" />}
          </span>
        </span>

        <span className="min-w-0 flex-1">
          {file ? (
            <>
              <span className="flex items-center gap-2 text-sm font-medium text-fg">
                <Check className="h-4 w-4 shrink-0 text-brand" />
                <span className="truncate">{file.name}</span>
              </span>
              <span className="mt-1 block text-caption text-fg-3">
                {(file.size / 1024).toFixed(0)} KB · attached to the email we receive
              </span>
            </>
          ) : (
            <>
              <span className="block text-sm font-medium text-fg">
                Drop your CV here <span className="text-fg-3">or click to choose</span>
              </span>
              <span className="mt-1 block text-caption text-fg-3">PDF or Word, under 1 MB. Larger than that, paste a link above.</span>
            </>
          )}
        </span>

        {file && (
          <button
            type="button"
            aria-label="Remove file"
            onClick={(e) => {
              e.preventDefault();
              if (inputRef.current) inputRef.current.value = "";
              setFile(null);
              setError("");
            }}
            className="btn btn-icon shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          name="attachment"
          accept=".pdf,.doc,.docx"
          onChange={(e) => takeFile(e.target.files?.[0])}
          className="sr-only"
        />
      </label>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {status === "error" && <p className="text-sm text-danger">{error}</p>}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary">
          {status === "sending" ? "Sending…" : "Send application"} <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-caption text-fg-3">
          Goes straight to {email}. We do not run it through a screening tool.
        </p>
      </div>
    </form>
  );
}
