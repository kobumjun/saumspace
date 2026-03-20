"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { sendSMS, type ReservationData } from "@/lib/sms";

export default function ReservePage() {
  const [formData, setFormData] = useState<ReservationData>({
    name: "",
    birthDate: "",
    birthTime: "",
    contact: "",
    consultationMethod: "offline",
    reservationDate: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // For now: log form data
      console.log("Form submitted:", formData);

      // Placeholder: SMS notification (ready for API integration)
      sendSMS(formData);

      // Could redirect or show success message later
      alert("상담 신청이 접수되었습니다. 곧 연락드리겠습니다.");
      setFormData({
        name: "",
        birthDate: "",
        birthTime: "",
        contact: "",
        consultationMethod: "offline",
        reservationDate: "",
        notes: "",
      });
    } catch (err) {
      console.error(err);
      alert("신청 중 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark bg-glow-orb">
      <Header />

      <main className="px-6 pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl"
        >
          <div className="mb-12 text-center">
            <p className="mb-2 font-serif text-sm tracking-[0.2em] text-[#a78bfa]/70">
              RESERVATION
            </p>
            <h1 className="font-serif text-3xl font-light text-white md:text-4xl">
              상담 신청
            </h1>
            <p className="mt-4 text-white/50">
              아래 양식을 작성해 주시면 확인 후 연락드리겠습니다.
            </p>
          </div>

          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 md:p-10"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  이름
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="홍길동"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="birthDate"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  생년월일
                </label>
                <input
                  type="date"
                  id="birthDate"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20 [color-scheme:dark]"
                />
              </div>

              <div>
                <label
                  htmlFor="birthTime"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  태어난 시간
                </label>
                <input
                  type="time"
                  id="birthTime"
                  name="birthTime"
                  value={formData.birthTime}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20 [color-scheme:dark]"
                />
                <p className="mt-1 text-xs text-white/40">
                  모르시면 비워두셔도 됩니다.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  연락처
                </label>
                <input
                  type="tel"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  placeholder="010-0000-0000"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="consultationMethod"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  상담 방식
                </label>
                <select
                  id="consultationMethod"
                  name="consultationMethod"
                  value={formData.consultationMethod}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20"
                >
                  <option value="offline">오프라인 대면 (서울)</option>
                  <option value="phone">전화 상담</option>
                  <option value="video">화상 상담</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="reservationDate"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  희망 예약 날짜
                </label>
                <input
                  type="date"
                  id="reservationDate"
                  name="reservationDate"
                  value={formData.reservationDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20 [color-scheme:dark]"
                />
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="mb-2 block text-sm font-medium text-white/70"
                >
                  요청사항
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="특별히 궁금하신 점이나 요청사항을 적어 주세요."
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-[#a78bfa]/40 focus:outline-none focus:ring-1 focus:ring-[#a78bfa]/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-10 w-full rounded-full bg-white py-4 font-medium text-[#0b0b0f] transition-all hover:bg-white/90 disabled:opacity-50 btn-glow"
            >
              {submitting ? "접수 중..." : "상담 신청하기"}
            </button>
          </motion.form>

          <p className="mt-8 text-center text-sm text-white/40">
            <Link href="/product" className="underline hover:text-white/60">
              상담 서비스 안내
            </Link>
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
