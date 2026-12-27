"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, FileText, Loader2, UploadCloud, X } from "lucide-react";
import { compressPdf, type CompressResult } from "@/lib/pdf/compress";
import { cn } from "@/lib/utils";

/** Web3Forms caps attachments, so anything larger has to come in as a link. */
const MAX_CV_BYTES = 1024 * 1024;

const kb = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

/**
 * Application form → Web3Forms, including the CV as an attachment on the email.
 * Falls back to a plain mailto when the access key isn't configured.
 */
type RoleGroup = { group: string; roles: string[] };

const OTHER = "Something else";

export default function ApplyForm({ email, options, attachments }: { email: string; options: RoleGroup[]; attachments: boolean }) {
  const [role, setRole] = useState(options[0]?.roles[0] ?? OTHER);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [shrunk, setShrunk] = useState<CompressResult | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [noAttachment, setNoAttachment] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  /** Puts a file on the real input, so it still rides along in the FormData. */
  function attach(f: File) {
    if (!inputRef.current) return;
    const dt = new DataTransfer();
    dt.items.add(f);
    inputRef.current.files = dt.files;
  }

  async function takeFile(f: File | undefined) {
    if (!f) return;
    setFile(f);
    setShrunk(null);
    setError("");

    if (f.size <= MAX_CV_BYTES) return;

    const isPdf = f.type === "application/pdf" || /\.pdf$/i.test(f.name);
    if (!isPdf) {
      setError("That file is over 1 MB and only PDFs can be compressed here. Export it as a PDF, or paste a link above.");
      return;
    }

    setCompressing(true);
    try {
      const result = await compressPdf(f, MAX_CV_BYTES);
      if (result.bytes > MAX_CV_BYTES) {
        setError("We could not get this under 1 MB. Paste a link to it above instead and leave the file empty.");
        setFile(result.file);
        attach(result.file);
      } else {
        setFile(result.file);
        setShrunk(result);
        attach(result.file);
      }
    } catch {
      setError("That PDF could not be read. Try exporting it again, or paste a link above.");
    } finally {
      setCompressing(false);
    }
  }

  function onDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (!dropped) return;
    attach(dropped);
    void takeFile(dropped);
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
    const post = async (body: FormData) => {
      // no headers — the browser sets the multipart boundary itself
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      return (await res.json()) as { success?: boolean; message?: string };
    };
    try {
      let json = await post(data);

      // the attachment plan can lapse — send the application anyway rather than losing it
      if (!json.success && /pro feature|file upload/i.test(json.message ?? "") && data.has("attachment")) {
        data.delete("attachment");
        data.append("cv_note", "CV could not be attached — ask the candidate to reply with it.");
        json = await post(data);
        if (json.success) {
          setStatus("sent");
          setNoAttachment(true);
          form.reset();
          setFile(null);
          return;
        }
      }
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
        {noAttachment && (
          <p className="mx-auto mt-4 max-w-sm text-caption leading-relaxed text-warn">
            Your CV could not be attached. Please reply to the confirmation, or email it to {email}.
          </p>
        )}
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
          <span className="text-sm text-fg-2">
            {attachments ? "Links to your work" : "Link to your CV and your work"}
            {!attachments && <span className="text-fg-3"> — Drive, Dropbox, LinkedIn, GitHub</span>}
          </span>
          <input
            name="links"
            required={!attachments}
            placeholder={
              attachments
                ? "Writeups, GitHub, CVEs, CTF profile, LinkedIn — or a link to your CV"
                : "A link we can open: your CV, plus any writeups, GitHub or CTF profile"
            }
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

      {attachments && (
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
            {compressing ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : file ? (
              <FileText className="h-5 w-5" />
            ) : (
              <UploadCloud className="h-5 w-5" />
            )}
          </span>
        </span>

        <span className="min-w-0 flex-1">
          {compressing ? (
            <>
              <span className="block text-sm font-medium text-fg">Compressing your CV…</span>
              <span className="mt-1 block text-caption text-fg-3">Shrinking it below 1 MB so it can travel with the email.</span>
            </>
          ) : file ? (
            <>
              <span className="flex items-center gap-2 text-sm font-medium text-fg">
                <Check className="h-4 w-4 shrink-0 text-brand" />
                <span className="truncate">{file.name}</span>
              </span>
              <span className="mt-1 block text-caption text-fg-3">
                {shrunk ? (
                  <>
                    {kb(shrunk.originalBytes)} → <span className="text-brand">{kb(shrunk.bytes)}</span>
                    {shrunk.rasterised ? " · pages re-rendered as images to fit" : " · compressed, text kept"}
                  </>
                ) : (
                  <>{kb(file.size)} · attached to the email we receive</>
                )}
              </span>
            </>
          ) : (
            <>
              <span className="block text-sm font-medium text-fg">
                Drop your CV here <span className="text-fg-3">or click to choose</span>
              </span>
              <span className="mt-1 block text-caption text-fg-3">
                PDF or Word. Anything over 1 MB is compressed here in your browser before it is sent.
              </span>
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
              setShrunk(null);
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
          onChange={(e) => void takeFile(e.target.files?.[0])}
          className="sr-only"
        />
      </label>
      )}

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {status === "error" && <p className="text-sm text-danger">{error}</p>}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending" || compressing} className="btn btn-primary">
          {status === "sending" ? "Sending…" : compressing ? "Compressing…" : "Send application"} <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-caption text-fg-3">
          Goes straight to {email}. We do not run it through a screening tool.
        </p>
      </div>
    </form>
  );
}
