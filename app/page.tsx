"use client";
import dynamic from "next/dynamic";
import { FormEvent, ReactNode, useState } from "react";
import { MotionConfig, motion, useScroll } from "motion/react";
import { ReactLenis } from "lenis/react";

const Barbell = dynamic(() => import("./Barbell"), { ssr: false });
const WHATSAPP = "91XXXXXXXXXX"; // country code + number, no +
const PORTFOLIO = "#"; // your portfolio's https:// address

const weights = [20, 70, 110, 140, 160, 170];
const colors = ["#d4ff00", "#d7262b", "#1f5fd1", "#f2c200", "#1f9d4c", "#e8e8e3"];
const programs = [
  ["Strength", "Build solid basics with squat, press and deadlift."],
  ["Conditioning", "Circuits that train your stamina."],
  ["Mobility", "Move better and recover well."],
  ["Beginners", "Learn each lift with a coach beside you."],
];
const goals: Record<string, [string, string]> = {
  "Get stronger": ["Strength", "3 days a week of the main lifts."],
  "Build stamina": ["Conditioning", "Circuits and intervals, at your pace."],
  "Move freely": ["Mobility", "Guided stretching and control work."],
  "Just starting": ["Beginners", "Technique first, weight later."],
};
const week: Record<string, string[]> = {
  Mon: ["6 AM Strength", "7 PM Conditioning"],
  Tue: ["7 AM Beginners", "6 PM Mobility"],
  Wed: ["6 AM Conditioning", "7 PM Strength"],
  Thu: ["7 AM Mobility", "6 PM Beginners"],
  Fri: ["6 AM Strength", "7 PM Open floor"],
  Sat: ["8 AM Team workout"],
};
const plans = [["1 month", "₹999"], ["3 months", "₹2,499"], ["12 months", "₹7,999"]];
const faqs = [
  ["I have never trained. Can I join?", "Yes. Start with the Beginners program."],
  ["What should I bring?", "Training shoes, a towel and a water bottle."],
  ["Can I try before joining?", "Yes, book a free trial session below."],
];
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const slide = (from: number) => ({ initial: { opacity: 0, x: from }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } });

// content takes one side so the barbell has the other
function Section({ id, title, right, children }: { id?: string; title: string; right?: boolean; children: ReactNode }) {
  return (
    <section id={id} data-stage className={`flex min-h-svh items-center px-5 py-24 md:px-12 ${right ? "landscape:justify-end" : ""}`}>
      <motion.div {...slide(right ? 90 : -90)} className="w-full landscape:w-[58%] landscape:max-w-3xl">
        <h2 className="display mb-8 text-[clamp(2.8rem,6.5vw,6.5rem)] leading-none">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}

export default function Gym() {
  const { scrollYProgress } = useScroll();
  const [count, setCount] = useState(1);
  const [day, setDay] = useState("Mon");
  const [goal, setGoal] = useState("Get stronger");

  function trial(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(wa(`Hi Ironhouse! I'd like a trial session.\nName: ${f.get("name")}\nGoal: ${goal}`), "_blank");
  }

  const acid = "cut inline-block bg-[#d4ff00] px-8 py-4 font-extrabold uppercase text-black transition hover:scale-105";
  const panel = "cut bg-black/55 backdrop-blur-md";
  const tab = (on: boolean) => `cut px-4 py-3 font-extrabold uppercase transition hover:-translate-y-1 ${on ? "bg-[#d4ff00] text-black" : "bg-white/15"}`;

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true, lerp: 0.085 }}>
        <div className="fixed inset-0 transition-colors duration-700" style={{ background: `radial-gradient(circle at 50% 55%, ${colors[count]}26, transparent 65%)` }} />
        <p aria-hidden className="display fixed inset-x-0 top-1/2 -translate-y-1/2 text-center text-[38vw] leading-none text-white/5">{weights[count]}</p>
        <div className="pointer-events-none fixed inset-0"><Barbell onCount={setCount} /></div>

        <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-40 h-1.5 origin-left bg-[#d4ff00]" />
        <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} className="fixed inset-x-0 top-0 z-30 flex items-center justify-between p-5">
          <b className="display text-2xl tracking-widest">Iron<span className="text-[#d4ff00]">house</span></b>
          <div className="flex items-center gap-5 text-sm font-extrabold uppercase">
            <a href="#programs" className="hidden sm:block">Programs</a>
            <a href="#membership" className="hidden sm:block">Membership</a>
            <a href="#trial" className="cut bg-[#d4ff00] px-5 py-2 text-black">Free trial</a>
          </div>
        </motion.nav>

        <div className="cut pointer-events-none fixed bottom-4 left-4 z-30 bg-black/70 px-4 py-2 backdrop-blur">
          <p className="display text-4xl leading-none">{weights[count]}<span className="text-base text-[#d4ff00]"> kg</span></p>
          <div className="mt-1 flex gap-1">
            {colors.slice(1).map((c, i) => <span key={c} className="h-1.5 w-5 transition-colors" style={{ background: i < count ? c : "#ffffff22" }} />)}
          </div>
        </div>

        <main className="relative z-10">
          <section data-stage className="flex h-svh flex-col items-center justify-between px-5 pb-8 pt-24 text-center">
            <h1 className="display text-[clamp(3rem,min(11vw,15svh),10rem)] leading-none">
              {["Load", "up.", "Level", "up."].map((word, i) => (
                <motion.span key={i} initial={{ opacity: 0, scale: 3 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", duration: 0.6, bounce: 0.4, delay: 0.3 + i * 0.22 }}
                  className={`mx-[0.12em] inline-block ${i > 1 ? "text-[#d4ff00]" : ""}`}>
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
              <a href="#trial" className={acid}>Book a free trial</a>
              <p className="mt-4 text-sm font-semibold uppercase">Scroll to load the bar ↓</p>
            </motion.div>
          </section>

          <div className="-rotate-2 scale-105 overflow-hidden bg-[#d4ff00] py-4 text-black">
            <motion.div className="display flex w-max text-4xl" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, ease: "linear", repeat: Infinity }}>
              {[0, 1].map((n) => <span key={n} className="whitespace-nowrap">{"Strength ✦ Sweat ✦ Show up ✦ ".repeat(5)}</span>)}
            </motion.div>
          </div>

          <Section id="programs" title="Programs">
            <div className="space-y-3">
              {programs.map(([name, text], i) => (
                <div key={name} className={`${panel} p-5 transition-all hover:translate-x-3 hover:bg-[#d4ff00] hover:text-black`}>
                  <h3 className="display text-3xl md:text-4xl">0{i + 1} {name}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="What's your goal?" right>
            <div className="flex flex-wrap gap-3">
              {Object.keys(goals).map((g) => <button key={g} onClick={() => setGoal(g)} aria-pressed={g === goal} className={tab(g === goal)}>{g}</button>)}
            </div>
            <motion.div key={goal} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} className={`${panel} mt-6 p-8`}>
              <p className="text-sm font-extrabold uppercase text-[#d4ff00]">Try this program</p>
              <p className="display my-2 text-5xl md:text-6xl">{goals[goal][0]}</p>
              <p className="text-lg">{goals[goal][1]}</p>
              <a href="#trial" className={`${acid} mt-6`}>Try it free</a>
            </motion.div>
          </Section>

          <Section title="This week">
            <div className="flex flex-wrap gap-2">
              {Object.keys(week).map((d) => <button key={d} onClick={() => setDay(d)} aria-pressed={d === day} className={tab(d === day)}>{d}</button>)}
            </div>
            <div key={day} className="mt-6 space-y-3">
              {week[day].map((slot, i) => (
                <motion.p key={slot} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="display border-l-4 border-[#d4ff00] bg-black/55 p-6 text-3xl backdrop-blur-md">{slot}</motion.p>
              ))}
            </div>
          </Section>

          <Section id="membership" title="Membership" right>
            <div className="space-y-4">
              {plans.map(([name, price], i) => (
                <motion.div key={name} whileHover={{ x: -12 }} className={`cut flex flex-wrap items-center justify-between gap-3 p-6 ${i === 1 ? "bg-[#d4ff00] text-black" : "bg-black/55 backdrop-blur-md"}`}>
                  <div>
                    <h3 className="font-extrabold uppercase">{name}</h3>
                    <p className="display text-5xl">{price}</p>
                  </div>
                  <a href={wa(`Hi Ironhouse! I'm interested in the ${name} plan.`)} target="_blank" rel="noreferrer" className="font-extrabold uppercase underline">Join now →</a>
                </motion.div>
              ))}
            </div>
          </Section>

          <Section title="Questions">
            <div className="space-y-3">
              {faqs.map(([q, a]) => (
                <details key={q} className={`${panel} p-5`}>
                  <summary className="cursor-pointer text-lg font-extrabold uppercase">{q}</summary>
                  <p className="mt-3 opacity-80">{a}</p>
                </details>
              ))}
            </div>
          </Section>

          <Section id="trial" title="Your first rep starts here." right>
            <form onSubmit={trial} className="cut space-y-4 bg-[#d4ff00] p-8 text-black">
              <input name="name" required placeholder="Your name" aria-label="Your name" className="w-full border-b-2 border-black bg-transparent py-4 text-lg font-semibold outline-none placeholder:text-black/50" />
              <p className="text-lg font-semibold">Goal: {goal}</p>
              <button className="cut bg-black px-8 py-4 font-extrabold uppercase text-white transition hover:scale-105">Book a free trial</button>
            </form>
          </Section>
        </main>

        <footer className="relative z-20 overflow-hidden bg-[#0a0a0a] px-5 pt-16 text-center">
          <a href={PORTFOLIO} className={acid}>Website by Krishna Mistari</a>
          <p className="mt-6 text-sm opacity-60">Demo concept. Ironhouse is a fictional gym.</p>
          <p aria-hidden className="display mt-4 text-[22vw] leading-none text-[#d4ff00]">Ironhouse</p>
        </footer>
      </ReactLenis>
    </MotionConfig>
  );
}