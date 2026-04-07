"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, MessageCircle, Check } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const SERVICES = {
  Hair: ["Cut & Style", "Color / Balayage", "Keratin Treatment", "Rebonding"],
  Nails: ["Manicure & Pedicure", "Gel Nails", "Nail Art", "Acrylic Extensions"],
  Lashes: [
    "Classic Extensions",
    "Volume Extensions",
    "Mega Volume",
    "Lash Lift & Tint",
  ],
  Skin: [
    "Diamond Peel",
    "Hydrafacial",
    "Facial Treatment",
    "Rejuvenating Treatment",
  ],
} as const;

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

const SERVICE_SUBTITLES = {
  Hair: "Color · Cut · Style",
  Nails: "Gel · Acrylic · Art",
  Lashes: "Extensions · Lift",
  Skin: "Facials · Treatments",
};

type ServiceCategory = keyof typeof SERVICES;

const STEPS = ["Service", "Schedule", "Details", "Confirm"];

export default function BookingModal() {
  const { isOpen, closeBooking } = useBooking();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<ServiceCategory | "">("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const reset = () => {
    setStep(1);
    setCategory("");
    setService("");
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setNotes("");
  };

  const handleClose = () => {
    closeBooking();
    setTimeout(reset, 400);
  };

  const formatDate = (d: string) => {
    if (!d) return "";
    const [y, m, day] = d.split("-").map(Number);
    return new Date(y, m - 1, day).toLocaleDateString("en-PH", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleSend = () => {
    const msg = encodeURIComponent(
      `Hi Jocel Beauty Lounge! I'd like to book an appointment:\n\n` +
        `📅 Date: ${formatDate(date)}\n` +
        `⏰ Time: ${time}\n` +
        `💅 Service: ${category} — ${service}\n` +
        `👤 Name: ${name}\n` +
        `📞 Phone: ${phone || "N/A"}\n` +
        `📝 Notes: ${notes || "None"}\n\n` +
        `Please confirm my booking. Thank you! 🙏`
    );
    window.open(`https://m.me/jocelbeautylounge?text=${msg}`, "_blank");
  };

  const today = new Date().toISOString().split("T")[0];

  const canContinue =
    (step === 1 && !!category && !!service) ||
    (step === 2 && !!date && !!time) ||
    (step === 3 && name.trim().length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-charcoal/75 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-[520px] bg-warm-white shadow-2xl flex flex-col max-h-[92vh]">
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-5 right-5 z-10 text-muted hover:text-charcoal transition-colors duration-200"
                aria-label="Close"
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              {/* Header */}
              <div className="px-8 pt-8 pb-6 border-b border-gold/15 flex-shrink-0">
                {/* Step indicators */}
                <div className="flex items-center gap-2 mb-5">
                  {STEPS.map((s, i) => (
                    <div key={s} className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 flex items-center justify-center text-[10px] font-sans font-medium border transition-all duration-300 ${
                          i + 1 < step
                            ? "bg-gold border-gold text-warm-white"
                            : i + 1 === step
                            ? "border-gold text-gold"
                            : "border-gold/25 text-gold/30"
                        }`}
                      >
                        {i + 1 < step ? <Check size={11} /> : i + 1}
                      </div>
                      {i < STEPS.length - 1 && (
                        <div
                          className={`h-px w-6 transition-all duration-500 ${
                            i + 1 < step ? "bg-gold" : "bg-gold/20"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <h2 className="font-display text-[26px] font-medium text-charcoal">
                  {step === 1 && "Choose a Service"}
                  {step === 2 && "Pick Your Schedule"}
                  {step === 3 && "Your Details"}
                  {step === 4 && "Review & Confirm"}
                </h2>
                <p className="font-body text-[15px] text-muted mt-1 italic">
                  {step === 1 && "Select a category and your preferred treatment"}
                  {step === 2 && "Choose a date and time that works for you"}
                  {step === 3 && "Let us know who you are"}
                  {step === 4 && "Everything look good? Send your request below"}
                </p>
              </div>

              {/* Scrollable content */}
              <div className="px-8 py-6 overflow-y-auto flex-1">
                <AnimatePresence mode="wait">
                  {/* ── Step 1: Service ── */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="grid grid-cols-2 gap-3 mb-5">
                        {(Object.keys(SERVICES) as ServiceCategory[]).map(
                          (cat) => (
                            <button
                              key={cat}
                              onClick={() => {
                                setCategory(cat);
                                setService("");
                              }}
                              className={`p-4 border text-left transition-all duration-200 ${
                                category === cat
                                  ? "border-gold bg-gold/8 text-charcoal"
                                  : "border-gold/20 hover:border-gold/50 text-charcoal"
                              }`}
                            >
                              <div className="font-display text-[18px] mb-0.5">
                                {cat}
                              </div>
                              <div className="font-body text-[13px] text-muted">
                                {SERVICE_SUBTITLES[cat]}
                              </div>
                            </button>
                          )
                        )}
                      </div>

                      <AnimatePresence>
                        {category && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.2 }}
                          >
                            <p className="font-sans text-[10px] tracking-[2.5px] uppercase text-muted mb-3">
                              Select Specific Service
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              {SERVICES[category].map((svc) => (
                                <button
                                  key={svc}
                                  onClick={() => setService(svc)}
                                  className={`px-4 py-3 text-left border font-body text-[14px] transition-all duration-200 ${
                                    service === svc
                                      ? "border-gold bg-gold text-warm-white"
                                      : "border-gold/20 hover:border-gold/50 text-charcoal"
                                  }`}
                                >
                                  {svc}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* ── Step 2: Date & Time ── */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="mb-6">
                        <label className="font-sans text-[10px] tracking-[2.5px] uppercase text-muted block mb-2">
                          Date
                        </label>
                        <input
                          type="date"
                          min={today}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full border border-gold/25 bg-transparent px-4 py-3 font-body text-[15px] text-charcoal focus:outline-none focus:border-gold transition-colors cursor-pointer"
                        />
                      </div>

                      <div>
                        <label className="font-sans text-[10px] tracking-[2.5px] uppercase text-muted block mb-3">
                          Time Slot
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              onClick={() => setTime(slot)}
                              className={`py-2.5 font-sans text-[12px] border transition-all duration-200 ${
                                time === slot
                                  ? "border-gold bg-gold text-warm-white"
                                  : "border-gold/20 hover:border-gold/50 text-charcoal"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ── Step 3: Details ── */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-5"
                    >
                      <div>
                        <label className="font-sans text-[10px] tracking-[2.5px] uppercase text-muted block mb-2">
                          Full Name <span className="text-gold">*</span>
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Maria Santos"
                          className="w-full border border-gold/25 bg-transparent px-4 py-3 font-body text-[15px] text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors"
                        />
                      </div>
                      <div>
                        <label className="font-sans text-[10px] tracking-[2.5px] uppercase text-muted block mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+63 912 345 6789"
                          className="w-full border border-gold/25 bg-transparent px-4 py-3 font-body text-[15px] text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors"
                        />
                      </div>
                      <div>
                        <label className="font-sans text-[10px] tracking-[2.5px] uppercase text-muted block mb-2">
                          Special Requests
                        </label>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Any allergies, preferences, or notes for our team..."
                          rows={3}
                          className="w-full border border-gold/25 bg-transparent px-4 py-3 font-body text-[15px] text-charcoal placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors resize-none"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* ── Step 4: Confirm ── */}
                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.22 }}
                    >
                      {/* Summary card */}
                      <div className="border border-gold/20 p-6 mb-6 space-y-3 bg-cream/40">
                        <SummaryRow
                          label="Service"
                          value={`${category} — ${service}`}
                        />
                        <div className="h-px bg-gold/12" />
                        <SummaryRow label="Date" value={formatDate(date)} />
                        <SummaryRow label="Time" value={time} />
                        <div className="h-px bg-gold/12" />
                        <SummaryRow label="Name" value={name} />
                        {phone && (
                          <SummaryRow label="Phone" value={phone} />
                        )}
                        {notes && (
                          <SummaryRow label="Notes" value={notes} />
                        )}
                      </div>

                      <button
                        onClick={handleSend}
                        className="w-full bg-gold text-warm-white font-sans text-[11px] tracking-[2.5px] uppercase py-4 flex items-center justify-center gap-3 hover:bg-gold-light transition-colors duration-300"
                      >
                        <MessageCircle size={16} strokeWidth={1.5} />
                        Send via Messenger
                      </button>
                      <p className="text-center font-body text-[13px] italic text-muted mt-4">
                        We&apos;ll confirm your appointment within 24 hours
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer nav */}
              <div className="px-8 pb-7 pt-4 flex items-center justify-between border-t border-gold/10 flex-shrink-0">
                <button
                  onClick={step === 1 ? handleClose : () => setStep((s) => s - 1)}
                  className="font-sans text-[11px] tracking-[2px] uppercase text-muted hover:text-charcoal transition-colors duration-200 flex items-center gap-1"
                >
                  {step === 1 ? (
                    "Cancel"
                  ) : (
                    <>
                      <ChevronLeft size={13} />
                      Back
                    </>
                  )}
                </button>

                {step < 4 && (
                  <motion.button
                    onClick={() => setStep((s) => s + 1)}
                    disabled={!canContinue}
                    whileHover={canContinue ? { scale: 1.02 } : {}}
                    whileTap={canContinue ? { scale: 0.98 } : {}}
                    className="bg-charcoal text-cream font-sans text-[11px] tracking-[2.5px] uppercase px-9 py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-dark-brown transition-colors duration-200"
                  >
                    Continue
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-6">
      <span className="font-sans text-[10px] tracking-[2px] uppercase text-muted flex-shrink-0">
        {label}
      </span>
      <span className="font-body text-[15px] text-charcoal text-right leading-snug">
        {value}
      </span>
    </div>
  );
}
