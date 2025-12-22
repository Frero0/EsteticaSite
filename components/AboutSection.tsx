"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HeroCarousel } from "@/components/HeroCarousel";

type OwnerImage = { src: string; alt: string };

type Props = {
  images: OwnerImage[];
};

function InfoCard({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="rounded-2xl bg-white/80 p-4 shadow-soft ring-1 ring-ink/5">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <div className="mt-2 space-y-1 text-sm text-ink/70">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export function AboutSection({ images }: Props) {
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

  const infoCards = [
    {
      title: "Il tono Anita",
      lines: [
        "Accoglienza calda e discreta",
        "Consulenza chiara e personalizzata",
        "Risultati armoniosi e naturali"
      ]
    },
    {
      title: "Cosa aspettarti",
      lines: [
        "Analisi attenta delle esigenze",
        "Protocolli sicuri e aggiornati",
        "Cura costante nel tempo"
      ]
    }
  ];

  return (
    <section className="section" id="chi-siamo">
      <motion.div
        className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div className="space-y-4" variants={itemVariants(-1)}>
          <p className="text-sm font-semibold text-accent">Chi siamo</p>
          <h2 className="font-display text-3xl text-ink">Il nostro approccio</h2>
          <p className="text-ink/75">
            Professionalità, ascolto e un ambiente rilassante: scegliamo insieme il percorso più adatto, con risultati visibili e delicati.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {infoCards.map((card, index) => (
              <motion.div key={card.title} variants={itemVariants(index % 2 === 0 ? -1 : 1)}>
                <InfoCard title={card.title} lines={card.lines} />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div className="rounded-3xl bg-white/70 p-3 shadow-card ring-1 ring-ink/5" variants={itemVariants(1)}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-nude-100">
            <HeroCarousel
              images={images}
              containerClassName="relative h-full w-full"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
          <div className="mt-3 px-1">
            <p className="font-display text-lg text-ink">Anita Santorsola</p>
            <p className="text-sm text-ink/70">Estetista e fondatrice del centro</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
