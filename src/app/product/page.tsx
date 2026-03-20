"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-gradient-dark bg-glow-orb">
      <Header />

      <main className="pt-24">
        {/* Hero */}
        <section className="relative px-6 py-20 md:py-28">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#a78bfa]/8 blur-[100px]" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-3xl text-center"
          >
            <p className="mb-4 font-serif text-sm tracking-[0.2em] text-[#a78bfa]/70">
              SERVICE
            </p>
            <h1 className="font-serif text-4xl font-light text-white md:text-5xl lg:text-6xl">
              사주 상담
            </h1>
            <p className="mt-6 text-lg text-white/60">
              당신만의 운명 지도를 읽고, 더 나은 선택을 위한 통찰을 드립니다.
            </p>
          </motion.div>
        </section>

        {/* 서비스 설명 */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 md:p-12"
            >
              <h2 className="font-serif text-2xl font-light text-white md:text-3xl">
                서비스 구성
              </h2>
              <p className="mt-6 leading-relaxed text-white/60">
                생년월일시를 바탕으로 맞춤 사주를 작성하고, 1:1 상담을 통해
                해석을 전달합니다. 단순한 운세 해설이 아니라, 당신의 기질과
                재능, 앞으로의 흐름을 이해하는 데 집중합니다.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "생년월일시 기반 맞춤 사주 작성",
                  "전문 상담사 1:1 해석 상담",
                  "상담 내용 요약 정리 제공",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-white/70"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa]/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* 가격 & 상담 방식 */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-8"
              >
                <h3 className="font-serif text-xl font-light text-white">
                  상담 비용
                </h3>
                <p className="mt-4 font-serif text-4xl font-light text-white">
                  ₩150,000
                </p>
                <p className="mt-2 text-sm text-white/40">1회 약 60분</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-8"
              >
                <h3 className="font-serif text-xl font-light text-white">
                  상담 방식
                </h3>
                <ul className="mt-4 space-y-3 text-white/60">
                  <li>• 오프라인 대면 상담 (서울)</li>
                  <li>• 전화 상담</li>
                  <li>• 화상 상담 (줌 등)</li>
                </ul>
                <p className="mt-4 text-sm text-white/40">
                  신청 시 선호하시는 방식을 선택해 주세요.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <Link
              href="/reserve"
              className="group inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-10 py-4 font-medium text-white transition-all hover:bg-[#a78bfa]/20 btn-glow"
            >
              상담 신청하기
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
