"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCarousel } from "@/components/HeroCarousel";

type WhyImage = { src: string; alt: string };
type Stat = { value: string; label: string };

type Props = {
  images: WhyImage[];
  reasons: string[];
  stats: Stat[];
};

export function WhyChooseUsSection({ images, reasons, stats }: Props) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.14
      }
    }
  };

  const itemVariants = (direction: -1 | 1) => ({
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : direction * 60,
      filter: prefersReducedMotion ? "blur(0px)" : "blur(6px)"
    },
    show: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: prefersReducedMotion ? 0 : 2.0,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  });

  return (
    <section className="section" id="prezzi">
      <motion.div
        className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          className="rounded-[32px] bg-white/80 p-4 shadow-card ring-1 ring-ink/5"
          variants={itemVariants(-1)}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-nude-100">
            <HeroCarousel
              images={images}
              containerClassName="relative h-full w-full"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
        </motion.div>
        <motion.div className="space-y-6" variants={itemVariants(1)}>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Estetica professionale
            </p>
            <h2 className="font-display text-3xl text-ink">Perché sceglierci</h2>
            <p className="text-sm text-ink/70">
              Percorsi curati, protocolli affidabili e attenzione reale: risultati concreti con un’esperienza serena.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-ink/80">
            {reasons.map((reason, index) => (
              <motion.li
                key={reason}
                className="flex items-start gap-3"
                variants={itemVariants(index % 2 === 0 ? -1 : 1)}
              >
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-nude-100 text-[11px] text-ink">
                  ✓
                </span>
                <span>{reason}</span>
              </motion.li>
            ))}
          </ul>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="rounded-2xl bg-white/70 p-4 text-center shadow-soft ring-1 ring-ink/5"
                variants={itemVariants(index % 2 === 0 ? -1 : 1)}
              >
                <p className="font-display text-3xl text-ink">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-ink/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
          <a
            href="#prenota"
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-ink/90"
          >
            Prenota ora
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
