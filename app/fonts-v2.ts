import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';

// v2 "Electric Navy" voices: geometric display, neutral body, mono labels.
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-v2-display', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-v2-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-v2-mono', display: 'swap' });

export const v2FontVars = `${space.variable} ${inter.variable} ${mono.variable}`;
