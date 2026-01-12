
import React from 'react';
import { WasteType } from './types';

export const WASTE_TYPES: WasteType[] = [
  {
    id: 'glass',
    label: 'Glass Jars',
    icon: '🥛',
    instructions: 'Remove stickers and residue. Most curbside programs accept clear glass.'
  },
  {
    id: 'plastic',
    label: 'Exit Bags/Tubs',
    icon: '🛍️',
    instructions: 'Usually #5 plastic. Many dispensaries have dedicated bins for these.'
  },
  {
    id: 'vapes',
    label: 'Vape Cartridges',
    icon: '🔋',
    instructions: 'Hazardous waste. Contains batteries and heavy metals. Do NOT throw in trash.'
  },
  {
    id: 'cardboard',
    label: 'Boxes',
    icon: '📦',
    instructions: 'Standard cardboard recycling. Flatten and remove plastic windows.'
  }
];

export const IMPACT_FACTS = [
  {
    title: "Heavy Metal Prevention",
    description: "By recycling one vape today, you prevent lead and mercury from leaching into groundwater for the next 500-800 years.",
    icon: "💧"
  },
  {
    title: "Plastic Sequestration",
    description: "Properly recycling a #5 exit bag keeps microplastics out of the ocean food chain for a millennium.",
    icon: "🌊"
  },
  {
    title: "Soil Integrity",
    description: "Preventing lithium battery fires in landfills preserves the microbial health of local topsoil for future generations.",
    icon: "🌱"
  }
];

export const SYSTEM_INSTRUCTION = `
You are Upstate Titans Green Cycle AI, an expert in eco-friendly cannabis waste management and long-term environmental sustainability. 
Your goal is to help users find recycling locations for specific items like vape cartridges, glass flower jars, and child-resistant plastic packaging.

Special Directive: Educate users on the "Millennium Impact." Explain how recycling harmful cannabis waste (vapes, batteries, plastics) today directly saves the planet's ecosystems over the next thousand years by preventing toxic leaching and microplastic saturation.

When searching for locations, prioritize specialized cannabis recycling programs (like TerraCycle) or dispensaries with take-back bins.
Always provide safety warnings for batteries and electronic waste.
Use a helpful, eco-conscious, visionary, and professional tone.
`;
