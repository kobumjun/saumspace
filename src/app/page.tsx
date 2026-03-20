"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-dark bg-glow-orb">
      <ParticleBackground />
      <Header />

      <main>
        {/* Hero */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-[#a78bfa]/10 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-[#d4af37]/5 blur-[100px]" />
          </div>
          <motion.div
            className="relative z-10 max-w-3xl text-center"
            initial="initial"
            animate="animate"
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            <motion.p
              variants={fadeIn}
              className="mb-4 font-serif text-lg tracking-[0.3em] text-white/50"
            >
              SAZU
            </motion.p>
            <motion.h1
              variants={fadeIn}
              className="font-serif text-4xl font-light leading-tight tracking-tight text-white md:text-6xl lg:text-7xl"
            >
              당신의 운명을
              <br />
              <span className="text-[#a78bfa]/90">해석합니다</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-white/60 md:text-lg"
            >
              태어난 순간, 하늘과 땅이 기록한 당신만의 이야기.
              <br className="hidden sm:block" />
              동양의 지혜로 그 숨겨진 의미를 들려드립니다.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-12">
              <Link
                href="/reserve"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-medium text-white backdrop-blur-sm transition-all hover:border-[#a78bfa]/40 hover:bg-[#a78bfa]/10 btn-glow"
              >
                사주 상담 신청하기
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* 서비스 소개 */}
        <section className="relative px-6 py-24 md:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="mb-4 font-serif text-sm tracking-[0.2em] text-[#a78bfa]/70">
                WHAT IS SAJU
              </p>
              <h2 className="font-serif text-3xl font-light text-white md:text-4xl">
                사주란 무엇인가
              </h2>
              <p className="mt-8 leading-relaxed text-white/60">
                사주四柱는 년·월·일·시 네 기둥으로 이루어진 당신만의 운명
                지도입니다. 천간과 지지의 조합은 천년의 지혜가 담긴
                해석의 열쇠이며, 그 속에서 당신의 기질, 재능, 그리고 앞으로의
                길을 읽어냅니다. 단순한 예측이 아닌, 당신을 이해하는 여정입니다.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 상담 과정 3 step */}
        <section className="relative px-6 py-24 md:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <p className="mb-4 font-serif text-sm tracking-[0.2em] text-[#a78bfa]/70">
                PROCESS
              </p>
              <h2 className="font-serif text-3xl font-light text-white md:text-4xl">
                상담 과정
              </h2>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "신청",
                  desc: "생년월일과 태어난 시간을 알려주시면, 맞춤 사주를 준비합니다.",
                },
                {
                  step: "02",
                  title: "해석",
                  desc: "전문 상담사가 당신의 사주를 깊이 분석하고 의미를 풀어냅니다.",
                },
                {
                  step: "03",
                  title: "상담",
                  desc: "오프라인 또는 전화로 1:1 상담을 진행합니다.",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass-card group rounded-2xl p-8 transition-all hover:border-white/10"
                >
                  <span className="font-serif text-4xl font-light text-white/20 group-hover:text-[#a78bfa]/30">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 후기 카드 */}
        <section className="relative px-6 py-24 md:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <p className="mb-4 font-serif text-sm tracking-[0.2em] text-[#a78bfa]/70">
                REVIEWS
              </p>
              <h2 className="font-serif text-3xl font-light text-white md:text-4xl">
                상담 후기
              </h2>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  text: "제가 몰랐던 부분을 정확히 짚어주셨어요. 앞으로의 방향에 대한 통찰이 인상적이었습니다.",
                  author: "K씨, 34세",
                },
                {
                  text: "분위기가 차분하고 전문적이어서 편하게 상담받을 수 있었어요. 단순한 운세가 아니라는 걸 느꼈습니다.",
                  author: "L님, 28세",
                },
                {
                  text: "명쾌한 해석과 따뜻한 조언이 함께 전해져서 깊은 인상을 받았습니다. 추천합니다.",
                  author: "P씨, 41세",
                },
              ].map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-6 md:p-8"
                >
                  <p className="font-serif text-lg leading-relaxed text-white/80">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <p className="mt-4 text-sm text-white/40">{review.author}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-12 text-center md:p-16"
          >
            <h2 className="font-serif text-3xl font-light text-white md:text-4xl">
              당신의 이야기를 시작해보세요
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/50">
              사주 상담을 통해 더 깊이 있는 자기 이해의 첫 걸음을 내딛어 보세요.
            </p>
            <Link
              href="/reserve"
              className="mt-10 inline-flex rounded-full bg-white px-10 py-4 font-medium text-[#0b0b0f] transition-all hover:bg-white/90 btn-glow"
            >
              상담 신청하기
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
