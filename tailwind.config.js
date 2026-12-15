/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F3F6FA",
        navy: "#0D1117",
        "slate-glass": "#18202C",
        "sage-accent": "#8AB8A8",
        "sage-accent-hover": "#76A695",
        "muted-slate": "#94A3B8",
        "rose-coral": "#F87171",
      },
      boxShadow: {
        "soft-card": "0 20px 50px -12px rgba(13, 17, 23, 0.08)",
        "nav-pill": "0 8px 30px rgba(13, 17, 23, 0.06)",
        "phone-frame": "0 28px 65px -15px rgba(13, 17, 23, 0.28)",
      },
    },
  },
  plugins: [],
}
