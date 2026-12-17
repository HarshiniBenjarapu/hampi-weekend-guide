// Shape of a single weekend highlight item shown in the Highlights section
export interface Highlight {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  tip: string;
}

// Curated three highlights for a weekend trip to Hampi, Karnataka
export const HAMPI_HIGHLIGHTS: Highlight[] = [
  {
    id: 'virupaksha-temple',
    title: 'Virupaksha Temple',
    imageSrc: '/src/assets/images/virupaksha_temple_hampi_1797502770547.jpg',
    imageAlt:
      'Towering tiered gopuram gateway of Virupaksha Temple rising above sandstone courtyards and palm trees in Hampi',
    description:
      'Hampi’s oldest living shrine rises 50 meters above the bazaar, framed by weathered stone colonnades and sacred courtyards in daily use since the 7th century.',
    tip: 'Go early in the morning to beat the crowds, and carry small cash for footwear storage and any entry or camera fees.',
  },
  {
    id: 'stone-chariot-vittala',
    title: 'Stone Chariot at Vittala Temple',
    imageSrc: '/src/assets/images/vittala_stone_chariot_1797502772452.jpg',
    imageAlt:
      'Intricately carved granite Stone Chariot monument standing in the sunlit sandstone courtyard of Vittala Temple, Hampi',
    description:
      "A granite shrine built from several carved blocks to look like a temple chariot, set in Vittala's courtyard near its famous musical pillars.",
    tip: 'Visit in the morning before it gets hot, and ask at the ticket counter which other monuments your ticket covers that day.',
  },
  {
    id: 'hemakuta-hill-sunset',
    title: 'Hemakuta Hill Sunset',
    imageSrc: '/src/assets/images/hemakuta_hill_sunset_1797502772515.jpg',
    imageAlt:
      'Ancient granite boulders and stepped sandstone pavilions on Hemakuta Hill glowing under a warm terracotta sunset sky in Hampi',
    description:
      'Broad granite ridges dotted with early stepped pavilions open onto sweeping views of palm groves and temple towers glowing gold at dusk.',
    tip: 'Reach about an hour before sunset, check the closing time locally, and wear shoes with good grip for the rock.',
  },
];
