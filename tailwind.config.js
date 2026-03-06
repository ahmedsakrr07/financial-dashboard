export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '0.5rem',
        sm: '1.5rem',
        lg: '2rem',
      },
    },
    extend: {
      screens: {
      mobile: '300px',
      tablet: '768px',
      web: '1024px',
      webLg: '1440px',
      ultra: '1600px',
    },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
         fontWeight: {
        hairline: '100',
        thin: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
    },
  },
  plugins: [],
}