
import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { useLang } from "../../../context/LanguageContext";
import { EMAILJS_CONFIG } from "../../../config/emailjs";

interface FormState {
  full_name: string;
  email: string;
  phone: string;
  message: string;
}

const initialForm: FormState = {
  full_name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactForm() {
  const { t } = useLang();

  const [form, setForm] = useState<FormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.full_name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      const emailData = {
        name: form.full_name.trim(),
        from_email: form.email.trim(),
        phone: form.phone.trim() || "Not provided",
        time: new Date().toLocaleString(),
        message: form.message.trim(),
      };

      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        emailData,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3.5 text-sm text-[#0e241d] placeholder:text-[#9ba9a1] outline-none transition-all duration-200 hover:border-gray-300 focus:border-[#d4a017] focus:bg-white focus:ring-4 focus:ring-[#d4a017]/10 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 block text-[13px] font-semibold tracking-wide text-[#253b31]";

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">

      {/* Form fields */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {/* Full name */}
        <div>
          <label htmlFor="full_name" className={labelClass}>
            {t("fullNameLabel")}
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <User
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9b91]"
            />
            <input
              id="full_name"
              name="full_name"
              type="text"
              autoComplete="name"
              value={form.full_name}
              onChange={handleChange}
              placeholder={t("placeholderFullName")}
              required
              disabled={loading}
              className={`${inputClass} pl-11`}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClass}>
            {t("emailLabelForm")}
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <Mail
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9b91]"
            />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t("placeholderEmail")}
              required
              disabled={loading}
              className={`${inputClass} pl-11`}
            />
          </div>
        </div>

      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          {t("phoneLabelForm")}
          <span className="ml-2 text-xs font-normal text-[#9ba9a1]">
            (Optional)
          </span>
        </label>

        <div className="relative">
          <Phone
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9b91]"
          />
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder={t("placeholderPhone")}
            disabled={loading}
            className={`${inputClass} pl-11`}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          {t("messageLabel")}
          <span className="ml-1 text-red-500">*</span>
        </label>

        <div className="relative">
          <MessageSquare
            size={17}
            className="pointer-events-none absolute left-4 top-4 text-[#8b9b91]"
          />
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder={t("placeholderMessage")}
            required
            disabled={loading}
            className={`${inputClass} min-h-[145px] resize-y pl-11`}
          />
        </div>

        <p className="mt-2 text-xs text-[#89968e]">
          Please provide as much detail as possible so we can assist you better.
        </p>
      </div>

      {/* Success notification */}
      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Message sent successfully!</p>
            <p className="mt-1 text-emerald-700/80">
              {t("messageSent")}
            </p>
          </div>
        </div>
      )}

      {/* Error notification */}
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Unable to send your message.</p>
            <p className="mt-1 text-red-600/80">
              {t("messageFailed")}
            </p>
          </div>
        </div>
      )}

      {/* Submit button */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={loading}
          className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#0e241d] px-6 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#0e241d]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#174333] hover:shadow-xl hover:shadow-[#0e241d]/15 focus:outline-none focus:ring-4 focus:ring-[#d4a017]/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              {t("sending")}
            </>
          ) : (
            <>
              {t("sendMessage")}
              <Send
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        <p className="mt-4 text-center text-xs leading-relaxed text-[#8b978f]">
          Your information will be handled with care and confidentiality.
        </p>
      </div>

    </form>
  );
}
