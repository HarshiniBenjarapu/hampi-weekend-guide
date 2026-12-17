/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {FooterSection} from './components/FooterSection';
import {HeroSection} from './components/HeroSection';
import {HighlightsSection} from './components/HighlightsSection';

// One-page Hampi weekend travel guide organized into Hero, Highlights, and Footer sections
export default function App() {
  return (
    <div
      id="top"
      className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[var(--color-sand)] text-[var(--color-espresso)]"
    >
      {/* Main landmark sections */}
      <main className="flex-1">
        <HeroSection />
        <HighlightsSection />
      </main>

      {/* Simple site footer */}
      <FooterSection />
    </div>
  );
}
