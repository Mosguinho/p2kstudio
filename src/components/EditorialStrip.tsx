import { useEffect, useRef } from 'react';
import { Maximize2, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Locale } from '../types';
import { UI_COPY } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

const crewPhoto = '/images/p2k/crew-team-ontv.webp';

export function EditorialStrip({ locale }: { locale: Locale }) {
  const { editorial, portfolio, about } = UI_COPY[locale];
  const photoRef = useRef<HTMLImageElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;

    // Pan within the portrait crop without scaling the source or covering faces.
    const media = gsap.matchMedia();
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(photo, { objectPosition: '50% 26%' }, {
        objectPosition: '50% 36%',
        ease: 'none',
        scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section
      id="equipe"
      aria-labelledby="team-heading"
      className="relative overflow-hidden bg-[#0B0712] py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_55%,#4b1b43,transparent_62%)]"
      />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-[1.55fr_1fr] lg:gap-14 xl:gap-20">
        <button
          type="button"
          aria-label={editorial.expand}
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
          className="group relative mx-auto w-full max-w-[800px] cursor-zoom-in overflow-hidden rounded-[32px] sm:rounded-[48px] shadow-2xl"
        >
          <img
            ref={photoRef}
            src={crewPhoto}
            alt={about.crewCaption}
            width={1080}
            height={1440}
            loading="lazy"
            className="block w-full h-auto aspect-square sm:aspect-[4/3] object-cover object-[50%_30%]"
          />
          <span className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 grid size-11 place-items-center rounded-full border border-white/30 bg-[#0B0712]/75 text-white transition-colors group-hover:bg-[#B42254]">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </button>

        <div className="mx-auto w-full max-w-[800px]">
          <p className="flex items-center gap-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-[#F59342]">
            <span className="size-2 rounded-full bg-[#F04D82]" aria-hidden="true" />
            {editorial.eyebrow}
          </p>
          <h2 id="team-heading" className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em]">
            {editorial.titleLead}{' '}
            <span className="p2k-gradient-text block w-fit -mx-[0.1em] px-[0.1em] pb-[0.15em] font-editorial text-[1.12em] font-normal italic tracking-normal">
              {editorial.titleAccent}
            </span>
          </h2>
          <div className="mt-4 max-w-lg space-y-4 text-base leading-relaxed text-[#D7D0E4] sm:text-lg">
            <p>{editorial.intro}</p>
            <p>{editorial.statement}</p>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={about.crewCaption}
        className="fixed inset-0 m-auto max-h-[92dvh] max-w-[94vw] overflow-hidden rounded-3xl bg-transparent backdrop:bg-black/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          aria-label={portfolio.closeModal}
          onClick={() => dialogRef.current?.close()}
          className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-[#0B0712]/80 text-white hover:bg-[#B42254]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <img src={crewPhoto} alt={about.crewCaption} width={1080} height={1440} loading="lazy" className="w-auto max-h-[92dvh] object-contain" />
      </dialog>
    </section>
  );
}
