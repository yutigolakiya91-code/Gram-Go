/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        village: {
          bg: '#F2FAF4',         // Light green soft rural background
          surface: '#FFFFFF',    // Clean card surface
          card: '#F6FCF8',       // Slightly tinted soft card
          green: '#1E6F43',      // Primary village deep green
          greenDark: '#144D2E',  // Dark green text accent
          greenLight: '#E3F5EA', // Soft mint accent
          pink: '#FB7185',       // Soft pink primary button
          pinkHover: '#F43F5E',  // Hover pink
          pinkLight: '#FFF1F2',  // Soft pink pill / badge
          orange: '#EA580C',     // Bright orange accent
          orangeLight: '#FFF7ED',// Soft orange tint
          grayText: '#475569',   // Slate readable body
        }
      },
      fontFamily: {
        gujarati: ['"Noto Sans Gujarati"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'sway-slow': 'sway 4s ease-in-out infinite alternate',
        'sway-medium': 'sway 3s ease-in-out infinite alternate-reverse',
        'sway-fast': 'sway 2.5s ease-in-out infinite alternate',
      },
      keyframes: {
        sway: {
          '0%': { transform: 'rotate(-2deg)' },
          '100%': { transform: 'rotate(2.5deg)' },
        }
      }
    },
  },
  plugins: [],
};
