import { categories } from "@/data/services";
import { siteInfo, openingHours } from "@/data/site";
import { GOOGLE_REVIEWS_URL } from "@/data/googleReviews";
import { BookingForm } from "@/components/BookingForm";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { CategoriesSpotlight } from "@/components/CategoriesSpotlight";
import { HeroCarousel } from "@/components/HeroCarousel";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { AboutSection } from "@/components/AboutSection";
import { Header } from "@/components/Header";
import { prisma } from "@/lib/prisma";
import { PriceType } from "@prisma/client";
export const dynamic = "force-dynamic";

const heroImages = [
  {
    src: "/carosello_2.jpg",
    alt: "Estetica Anita Santorsola - dettaglio trattamento"
  },
  {
    src: "/carosello_3.jpg",
    alt: "Estetica Anita Santorsola - ambiente accogliente"
  },
  {
    src: "/carosello_4.jpg",
    alt: "Estetica Anita Santorsola - rituali di bellezza"
  },
  {
    src: "/carosello_5.jpg",
    alt: "Estetica Anita Santorsola - dettaglio professionale"
  }
];

const whyImages = [
  { src: "/scegliere_1.jpg", alt: "Estetica Anita Santorsola - esperienza 1" },
  { src: "/scegliere_2.jpg", alt: "Estetica Anita Santorsola - esperienza 2" },
  { src: "/scegliere_3.jpg", alt: "Estetica Anita Santorsola - esperienza 3" },
  { src: "/scegliere_4.jpg", alt: "Estetica Anita Santorsola - esperienza 4" },
  { src: "/scegliere_5.jpg", alt: "Estetica Anita Santorsola - esperienza 5" }
];

const ownerImages = [
  { src: "/anita_1.jpg", alt: "Anita Santorsola nel centro estetico" },
  { src: "/anita_2.jpg", alt: "Anita Santorsola - dettaglio professionale" },
  { src: "/anita_3.jpg", alt: "Anita Santorsola - ambiente del centro" }
];

type FormService = {
  id: string;
  name: string;
  priceLabel: string;
};

const formatPriceLabel = (priceType: PriceType, from?: number | null, to?: number | null) => {
  if (priceType === "RANGE" && from && to) return `€${from}–€${to}`;
  if (priceType === "FROM" && from) return `da €${from}`;
  if (priceType === "FIXED" && from) return `€${from}`;
  return "Prezzo su richiesta";
};

export default async function Page() {
  const dbServices = await prisma.service.findMany({
    where: { isActive: true },
    select: {
      id: true,
      name: true,
      priceType: true,
      priceFrom: true,
      priceTo: true
    },
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }]
  });

  const defaultStaff = await prisma.staffMember.findFirst({
    where: { isActive: true },
    orderBy: { createdAt: "asc" }
  });

  const formServices: FormService[] = dbServices.map((svc) => ({
    id: svc.id,
    name: svc.name,
    priceLabel: formatPriceLabel(svc.priceType, svc.priceFrom, svc.priceTo)
  }));

  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 bg-hero-radial" />
      <Header />
      <main id="top">
        <Hero />
        <Categories />
        <WhyChooseUsSection images={whyImages} reasons={whyReasons} stats={whyStats} />
        <Reviews />
        <BookingSection
          formServices={formServices}
          defaultStaffId={defaultStaff?.id ?? ""}
          staffName={defaultStaff?.name ?? "Staff"}
        />
        <AboutSection images={ownerImages} />
        <Contact />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section className="section pt-8">
      <div className="container space-y-8">
        <HeroCarousel images={heroImages} />
        <div className="space-y-6 text-center md:space-y-5">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.08em] text-ink/60">
              Estetica Anita Santorsola · Pinerolo
            </p>
            <h1 className="font-display text-3xl leading-tight text-ink md:text-[2.8rem]">
              Un centro estetico professionale, accogliente e rilassante.
            </h1>
            <p className="mx-auto max-w-3xl text-base text-ink/80 md:text-lg">
              Specializzati in laser hair removal e trattamenti estetici con attenzione, sicurezza e risultati visibili.
              Prenota online in pochi click, con orari continuati dal lunedì al sabato.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#prenota"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-ink/90"
            >
              Prenota ora
            </a>
            <a
              href="#servizi"
              className="rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40"
            >
              Scopri i trattamenti
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-sm text-ink/70">
            <span className="rounded-full bg-white/80 px-3 py-2 shadow-soft ring-1 ring-ink/5">
              {siteInfo.rating} ★ ({siteInfo.reviewsCount} recensioni)
            </span>
            <span className="rounded-full bg-white/80 px-3 py-2 shadow-soft ring-1 ring-ink/5">
              Prenotazione rapida
            </span>
            <span className="rounded-full bg-white/80 px-3 py-2 shadow-soft ring-1 ring-ink/5">
              Ambiente curato e rilassante
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="section scroll-mt-24" id="servizi">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-semibold text-accent">Servizi</p>
          <h2 className="font-display text-3xl text-ink">Scegli il tuo percorso</h2>
          <p className="text-ink/70">
            Dal risultato immediato alla routine di cura: viso, unghie, laminazione ed epilazione, con prezzi chiari.
          </p>
        </div>
        <CategoriesSpotlight categories={categories} />
      </div>
    </section>
  );
}

const whyReasons = [
  "Specializzazione in laser hair removal",
  "Trattamenti estetici avanzati e personalizzati",
  "Ambiente accogliente e rilassante",
  "Professionalità e attenzione al dettaglio",
  "Consulenze su misura per ogni esigenza",
  "Nel cuore di Pinerolo"
];

const whyStats = [
  { value: "20", label: "ANNI DI ESPERIENZA" },
  { value: "1", label: "PROFESSIONISTA" },
  { value: "4.8", label: "VALUTAZIONE GOOGLE" }
];

function BookingSection({
  formServices,
  defaultStaffId,
  staffName
}: {
  formServices: FormService[];
  defaultStaffId: string;
  staffName: string;
}) {
  return (
    <section className="section" id="prenota">
      <div className="container space-y-8">
        <div className="space-y-4 max-w-3xl">
          <p className="text-sm font-semibold text-accent">Prenotazione</p>
          <h2 className="font-display text-3xl text-ink">Prenotare è semplice</h2>
          <p className="text-ink/70">
            Scegli il trattamento, il giorno e l&apos;orario. Conferma in pochi secondi, con orari continuati dal lunedì al sabato.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard title="Orari" lines={[
              "Lun–Ven 09:00–18:00",
              "Sab 09:00–15:00",
              "Domenica chiuso"
            ]} />
            <InfoCard title="Contatti" lines={[
              `Tel. ${siteInfo.phone}`,
              "WhatsApp diretto",
              "Conferma entro poche ore"
            ]} />
          </div>
        </div>
        <BookingForm
          services={formServices}
          defaultStaffId={defaultStaffId}
          staffName={staffName}
        />
      </div>
    </section>
  );
}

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

function Reviews() {
  return (
    <section className="section" id="recensioni">
      <div className="container space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-accent">Recensioni</p>
            <h2 className="font-display text-3xl text-ink">Chi ci sceglie, lo racconta</h2>
            <p className="text-ink/70">
              Professionalità, ambiente elegante e attenzione alle richieste: sono i temi che tornano più spesso.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-ink/20 px-4 py-2 text-xs font-semibold text-ink hover:border-ink/40"
            >
              Leggi tutte su Google
            </a>
            <a
              href="#prenota"
              className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-ink/90"
            >
              Prenota ora
            </a>
          </div>
        </div>
        <ReviewsCarousel />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contatti">
      <div className="container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-accent">Contatti</p>
          <h2 className="font-display text-3xl text-ink">Dove trovarci</h2>
          <p className="text-ink/75">
            {siteInfo.address}. In centro a Pinerolo.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard title="Telefono" lines={[siteInfo.phone, "WhatsApp diretto"]} />
            <InfoCard title="Email" lines={[siteInfo.email, "Risposta entro poche ore"]} />
          </div>
          <div className="rounded-2xl bg-white/80 p-4 shadow-soft ring-1 ring-ink/5">
            <p className="text-sm font-semibold text-ink">Orari</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-ink/70 sm:grid-cols-3">
              {openingHours.map((row) => (
                <div key={row.day} className="flex justify-between gap-2">
                  <span>{row.day}</span>
                  <span>{row.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-3xl bg-white/80 p-3 shadow-card ring-1 ring-ink/5">
          <GoogleMapEmbed address={siteInfo.address} />
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${siteInfo.whatsapp}`}
              className="rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink hover:border-ink/40"
            >
              WhatsApp
            </a>
            <a
              href={`tel:${siteInfo.phone.replace(/\\s+/g, "")}`}
              className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90"
            >
              Chiama ora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
