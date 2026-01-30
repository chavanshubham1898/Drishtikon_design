// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: "#141414",
        orange: {
          500: "#FF6B00", // Adding orange color for consistency
        },
      },
      // Animation keyframes for slide-in effects
      keyframes: {
        'gradient-x': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'slide-in-right': {
          '0%': {
            opacity: '0',
            transform: 'translateX(300px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)'
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      },
      // Animation presets
      animation: {
        'gradient-x': 'gradient-x 6s ease infinite',
        'slide-in-right': 'slide-in-right 0.8s cubic-bezier(0.16, 0.77, 0.47, 0.97) forwards',
        'fade-in': 'fade-in 0.8s ease-out forwards',
      },
      // Custom transition properties
      transitionProperty: {
        'transform-opacity': 'transform, opacity',
      },
      // Custom spacing for project cards
      spacing: {
        '28': '7rem', // For gap between project cards
        '96': '24rem', // For project card height
      }
    },
  },
  plugins: [function({ addUtilities }) {
    const newUtilities = {};
    // Generate delay utilities from 0ms to 1000ms in 50ms increments
    for (let i = 0; i <= 1000; i += 50) {
      newUtilities[`.delay-${i}`] = {
        'animation-delay': `${i}ms`,
      };
    }
    addUtilities(newUtilities);
  }
],
};