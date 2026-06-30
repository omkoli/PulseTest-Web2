import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] }, colors: { ink: '#050505' }, animation: { marquee: 'marquee 28s linear infinite', 'marquee-reverse': 'marquee 32s linear infinite reverse' }, keyframes: { marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } } } } }, plugins: [] };
export default config;
