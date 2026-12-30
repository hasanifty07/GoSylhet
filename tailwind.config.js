export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'] },
      colors: {
        tea: { 50: '#eef5ef', 100: '#d7e8da', 500: '#3f7d58', 700: '#1f4d36', 900: '#0f2a1d' },
        surma: '#1e6f8c',
        sun: '#e8a317',
        mist: '#f3f6f4',
      },
    },
  },
  plugins: [],
}
