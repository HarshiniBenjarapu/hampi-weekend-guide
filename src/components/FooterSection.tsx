import type {MouseEvent} from 'react';

// Simple Palm Green footer with designer credit and working in-page navigation links
export function FooterSection() {
  // Smooth-scroll helper for footer anchor links
  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <footer className="w-full bg-[var(--color-palm)] px-5 py-10 text-[var(--color-sand)] sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        {/* Designer attribution and image illustration note */}
        <div>
          <p className="text-sm font-medium tracking-wide">
            Designed by Harshini Benjarapu
          </p>
          <p className="mt-1 text-xs opacity-80">
            Images are AI-generated for illustration.
          </p>
        </div>

        {/* Working in-page anchor links */}
        <nav
          aria-label="Footer navigation"
          className="flex items-center gap-6 text-sm"
        >
          <a
            href="#highlights"
            onClick={(e) => scrollToSection(e, 'highlights')}
            className="underline-offset-4 transition-opacity duration-150 hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-sand)]"
          >
            Highlights
          </a>
          <a
            href="#top"
            onClick={(e) => scrollToSection(e, 'top')}
            className="underline-offset-4 transition-opacity duration-150 hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-sand)]"
          >
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
