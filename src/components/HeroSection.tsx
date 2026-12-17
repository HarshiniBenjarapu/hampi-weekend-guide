import type {MouseEvent} from 'react';
import {ArrowDown} from 'lucide-react';
import {TravelImage} from './TravelImage';

// Hero photograph generated for the Hampi weekend guide
const HERO_IMAGE_SRC = '/src/assets/images/hero_hampi_landscape_1797502771289.jpg';

// Full-bleed opening banner introducing Hampi with a smooth-scrolling call to action
export function HeroSection() {
  // Smoothly scroll to the highlights section when the CTA link is clicked
  const handleScrollToHighlights = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById('highlights');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      aria-label="Hampi weekend travel introduction"
      className="relative flex min-h-[76vh] w-full items-center justify-center overflow-hidden md:min-h-[82vh]"
    >
      {/* Background destination photograph with fallback protection */}
      <TravelImage
        src={HERO_IMAGE_SRC}
        alt="Golden hour sunlight over granite boulders, lush palm groves, and ancient temples along the Tungabhadra river valley in Hampi, India"
        fallbackTitle="Hampi, Karnataka"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark scrim overlay ensuring crisp contrast for white headline and body copy */}
      <div aria-hidden="true" className="hero-overlay absolute inset-0" />

      {/* Centered editorial content container */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center sm:px-8">
        {/* Quiet location kicker in light sand */}
        <p className="mb-4 text-sm font-medium tracking-widest text-[var(--color-sand)] uppercase">
          Karnataka, India · Weekend Guide
        </p>

        {/* Main display headline in Playfair Display */}
        <h1 className="font-heading mx-auto max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-balance text-[var(--color-white)] sm:text-5xl lg:text-6xl">
          Hampi, Carved in Sun &amp; Stone
        </h1>

        {/* Concise one-line reason to visit */}
        <p className="mx-auto mt-5 max-w-xl text-base font-normal leading-relaxed text-[var(--color-sand)] sm:text-lg">
          Spend a slow weekend wandering 14th-century granite ruins, palm-fringed riverbanks, and timeless boulder hills.
        </p>

        {/* Primary terracotta button that smooth-scrolls to the highlights section */}
        <div className="mt-9 flex justify-center">
          <a
            href="#highlights"
            onClick={handleScrollToHighlights}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[var(--color-terracotta)] px-7 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap text-[var(--color-white)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-terracotta-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-sand)] sm:text-base"
          >
            <span>See the highlights</span>
            <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
