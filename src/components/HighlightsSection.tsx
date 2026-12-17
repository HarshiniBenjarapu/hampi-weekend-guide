import {HAMPI_HIGHLIGHTS} from '../data/highlights';
import {TravelImage} from './TravelImage';

// Displays the three curated Hampi weekend highlights in a responsive 1-to-3 column grid
export function HighlightsSection() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      {/* Section heading block in Palm Green */}
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="highlights-heading"
          className="font-heading text-3xl font-semibold tracking-tight text-balance text-[var(--color-palm)] sm:text-4xl"
        >
          Three Weekend Highlights
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-espresso-muted)] sm:text-lg">
          Three unforgettable stops that fit naturally into a two-day rhythm across Hampi’s sacred valley.
        </p>
      </div>

      {/* Mobile-first grid: stacks vertically on small screens, three equal columns on desktop */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-3">
        {HAMPI_HIGHLIGHTS.map((item) => (
          <article
            key={item.id}
            className="highlight-card group flex flex-col overflow-hidden"
          >
            {/* 4:3 photograph frame with subtle zoom on card hover */}
            <div className="aspect-[4/3] w-full overflow-hidden">
              <TravelImage
                src={item.imageSrc}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Card body with generous internal spacing */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                {/* Highlight title in Playfair Display and Palm Green */}
                <h3 className="font-heading text-xl font-semibold leading-snug text-[var(--color-palm)] sm:text-2xl">
                  {item.title}
                </h3>

                {/* Concise two-line description in dark brown */}
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-espresso)] sm:text-[15px]">
                  {item.description}
                </p>
              </div>

              {/* Weekend traveler tip separated by a subtle warm hairline */}
              <div className="mt-6 border-t border-[var(--color-card-border)] pt-4">
                <p className="text-xs font-semibold tracking-wider text-[var(--color-terracotta)] uppercase">
                  Weekend Tip
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-espresso)]">
                  {item.tip}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
