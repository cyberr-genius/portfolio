module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        paper: '#F7F5F0',
        cream: '#EFECE4',
        espresso: '#3D2616',
        roast: '#5C3A21',
        caramel: '#8B5A2B',
        sand: '#D6C7B2',
        tealLab: '#0F766E',
        tealSoft: '#F0FDFA',
        cyanBot: '#06B6D4',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        '2xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      backdropBlur: {
        '2xs': '2px',
      },
    },
  },
  plugins: [],
};
