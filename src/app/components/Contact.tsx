import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight2, Background3, Frame49, Frame79 } from "../../imports/HighCompleta";
import { projectId, publicAnonKey } from "/utils/supabase/info";

type ContactFormValues = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  message: string;
};

type FieldName = keyof ContactFormValues;

/**
 * Returns the ring style for a field ONLY when it's NOT focused.
 * - Red: email with invalid format (pattern error)
 * - Yellow: required field touched but empty
 * - Purple (#6F2DBD): field completed successfully
 * - Empty: untouched or currently focused
 */
function getFieldRingClass(
  fieldName: FieldName,
  value: string | undefined,
  isTouched: boolean,
  error: any,
  isFocused: boolean,
): string {
  // While the user is interacting, no validation ring — only the focus ring
  if (isFocused) return "";

  // Not touched yet → no validation ring
  if (!isTouched) return "";

  // Has error
  if (error) {
    if (error.type === "pattern") {
      return "ring-1 ring-[#e74c3c]";
    }
    return "ring-1 ring-[#e6c44d]";
  }

  // Touched, no error, has content → subtle purple
  if (value?.trim()) {
    return "ring-1 ring-[#6F2DBD]/60";
  }

  return "";
}

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<ContactFormValues>({ mode: "onTouched" });

  const [focusedField, setFocusedField] = useState<FieldName | null>(null);
  const [inlineToast, setInlineToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const values = watch();
  const isFormValid = !!(values.name?.trim() && values.email?.trim() && values.message?.trim());
  const isDisabled = !isFormValid || isSubmitting;

  const showInlineToast = (type: "success" | "error", message: string) => {
    setInlineToast({ type, message });
    setTimeout(() => setInlineToast(null), 4000);
  };

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c0ac528e/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Contact form error:", errorData);
        throw new Error(errorData.error || "Error al enviar el mensaje");
      }

      showInlineToast("success", "Mensaje enviado con éxito.");
      reset();
    } catch (err: any) {
      console.error("Contact submission failed:", err);
      showInlineToast("error", "Hubo un error, prueba otra vez.");
    }
  };

  // Build wrapper classes: validation ring only when NOT focused
  const inputWrapper = (field: FieldName) => {
    const isFocused = focusedField === field;
    const ring = getFieldRingClass(field, values[field], !!touchedFields[field], errors[field], isFocused);
    return `bg-[#171123] relative rounded-[16px] shrink-0 w-full transition-all duration-300 ${ring}`;
  };

  const inputClass = "w-full bg-transparent text-[#fbfbfb] px-[24px] py-[14px] outline-none font-['Montserrat:Italic'] italic text-[15px]";

  // Register with focus/blur tracking
  const registerField = (field: FieldName, options?: any) => {
    const reg = register(field, options);
    return {
      ...reg,
      onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFocusedField(field);
      },
      onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        reg.onBlur(e); // call react-hook-form's onBlur for validation
        setFocusedField(null);
      },
    };
  };

  // Phone field: only allow digits and common symbols (+, -, spaces, parentheses)
  const registerPhone = () => {
    const reg = registerField("phone");
    return {
      ...reg,
      onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
        const allowed = /[0-9+\-() ]|Backspace|Delete|Tab|ArrowLeft|ArrowRight|Home|End/;
        if (!allowed.test(e.key) && !e.ctrlKey && !e.metaKey) {
          e.preventDefault();
        }
      },
      onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => {
        const pasted = e.clipboardData.getData("text");
        if (/[a-zA-Z]/.test(pasted)) {
          e.preventDefault();
          const cleaned = pasted.replace(/[a-zA-Z]/g, "");
          if (cleaned) {
            document.execCommand("insertText", false, cleaned);
          }
        }
      },
    };
  };

  return (
    <div id="contacto" className="bg-[#100c17] h-auto md:h-[900px] relative shrink-0 w-full scroll-mt-16 md:scroll-mt-24 mobile-contact">
      <div className="overflow-visible md:overflow-clip rounded-[inherit] min-h-0 md:size-full relative">
        <Background3 />
        <div className="content-stretch flex gap-5 md:gap-[32px] items-stretch px-5 md:px-[56px] py-8 md:py-[64px] relative w-full md:size-full max-w-[1440px] mx-auto z-10 flex-col md:flex-row">
          {/* Section sidebar - hidden on mobile */}
          <div className="hidden md:flex">
            <Frame49 />
          </div>
          
          {/* Content area - vertical on mobile */}
          <div className="content-stretch flex flex-col md:flex-row md:flex-[1_0_0] gap-6 md:gap-[32px] items-start min-w-px relative">
            {/* Info cards */}
            <div className="w-full md:flex-[1_0_0] md:min-h-px md:min-w-px contact-info-wrapper">
              <Frame79 />
            </div>
            
            {/* Form */}
            <div className="w-full md:flex-[1_0_0] md:min-h-px md:min-w-px flex flex-col">
              <div className="bg-[rgba(16,12,23,0.7)] w-full relative rounded-[16px] shadow-[0px_15px_15px_7px_rgba(0,0,0,0.15)] backdrop-blur-sm" data-name="Form">
                <div className="overflow-clip rounded-[inherit] size-full">
                  <form onSubmit={handleSubmit(onSubmit)} className="content-stretch flex flex-col gap-[20px] md:gap-[24px] items-start p-[24px] md:p-[32px] relative w-full">
                    
                    {/* Name & Company */}
                    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                      <div className={inputWrapper("name")}>
                        <input 
                          {...registerField("name", { required: true })}
                          placeholder="Nombre *" 
                          className={inputClass}
                        />
                      </div>
                      <div className={inputWrapper("company")}>
                        <input 
                          {...registerField("company")}
                          placeholder="Empresa" 
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                      <div className={inputWrapper("email")}>
                        <input 
                          {...registerField("email", { required: true, pattern: /^\S+@\S+$/i })}
                          placeholder="Email *" 
                          className={inputClass}
                        />
                      </div>
                      <div className={inputWrapper("phone")}>
                        <input 
                          {...registerPhone()}
                          placeholder="Telefono" 
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className={inputWrapper("message")}>
                      <textarea 
                        {...registerField("message", { required: true })}
                        placeholder="Mensaje *" 
                        rows={4}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {/* Submit button */}
                    <button 
                      type="submit" 
                      disabled={isDisabled}
                      className={`relative rounded-[70px] shrink-0 w-full transition-all ${
                        isDisabled
                          ? "bg-[#332B38] opacity-50 cursor-not-allowed"
                          : "bg-[#63cc63] cursor-pointer hover:bg-[#74e074] hover:shadow-[0px_0px_20px_rgba(99,204,99,0.3)]"
                      }`}
                      data-name="Boton CTA"
                      style={isDisabled ? { color: "#888" } : { color: "#100c17" }}
                    >
                      <div className="flex flex-row items-center justify-center size-full">
                        <div className="content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[16px] relative w-full">
                          <p className="font-['Montserrat:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] tracking-[0.8px]" style={{ color: "inherit" }}>
                            {isSubmitting ? "ENVIANDO..." : "ENVIAR"}
                          </p>
                          {/* Icon inherits button text color via CSS variable */}
                          <div className="relative shrink-0 size-[24px]" data-name="arrow_right">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                              <mask height="24" id="mask_btn_arrow" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
                                <rect fill="#D9D9D9" height="24" width="24" />
                              </mask>
                              <g mask="url(#mask_btn_arrow)">
                                <path d="M10 17V7L15 12L10 17Z" fill="currentColor" />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </button>

                  </form>
                </div>
              </div>

              {/* Inline Toast - 32px below form */}
              <AnimatePresence>
                {inlineToast && (
                  <motion.div
                    className="fixed bottom-[32px] left-1/2 z-50 w-[calc(100%-40px)] max-w-[480px]"
                    style={{ x: "-50%" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className={`flex items-center gap-3 px-6 py-4 rounded-[70px] bg-[#232028] border shadow-[0px_10px_30px_rgba(0,0,0,0.4)] font-['Montserrat',sans-serif] text-[15px] tracking-[0.3px] ${
                        inlineToast.type === "success"
                          ? "border-[rgba(255,255,255,0.08)] text-[#63cc63]"
                          : "border-[rgba(255,255,255,0.08)] text-[#ff6b6b]"
                      }`}
                    >
                      {inlineToast.type === "success" ? <SuccessIcon /> : <ErrorIcon />}
                      {inlineToast.message}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Custom toast icons
function SuccessIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <circle cx="14" cy="14" r="12.5" stroke="#63cc63" strokeWidth="1.5" />
      <path d="M9 14.5L12.5 18L19 10.5" stroke="#63cc63" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <circle cx="14" cy="14" r="12.5" stroke="#ff6b6b" strokeWidth="1.5" />
      <path d="M10 10L18 18M18 10L10 18" stroke="#ff6b6b" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}