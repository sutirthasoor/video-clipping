
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      fontSize: {
        xxxs: '9px',
        xxs: '10px'
      },
      backgroundImage: {
        // custom background stripes
        "hover-stipes": "repeating-linear-gradient(45deg,#2563eb33,#2563eb33 10px,#1e40af33 10px,#1e40af33 20px)",
      },
      keyframes: {
        // custom keyframes
        loadingStripes: {
          '100%': { backgroundPosition: '100% 100%' },
        },
        loadingIndicator: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        },
      },
      animation: {
        // custom animations
        loadingStripes: 'loadingStripes 2s linear infinite',
        loadingIndicator: 'loadingIndicator 2s linear infinite',

      },
      colors: {
        // background colors
        "background-color": '#151519',
        "background-highlight": '#212127',
        "background-progress": '#111114',
        "background-loading": '#111114',
        "background-button": '#E6E6E6',
        "background-button-hover": '#e6e6e6cc',
        "background-icon-button": "#434346",
        "background-tooltip": "#434346",
        "background-timeline-row": "#2c2c35",
        "background-timeline-row-element": "#414149",
        "background-timeline-row-element-hover": "#1d4ed8", // dark accent color
        "background-timeline-row-element-audio": "#cc7000", // complementary accent color
        "background-timeline-text": "#514261",
        "background-timeline-text-hover": "#635075",
        "timeline-text-outline": "#d3bafa",
        "background-timeline-divider": "#1d4ed8", // dark accent color
        "background-media-pool-element": "#cc7000", // complementary accent color
        "background-media-pool-time": "#151519",
        "background-stripe1": "#2563eb33", // accent color (opacity 0.2)
        "background-stripe2": "#1e40af33", // darker accent color (opacity 0.2)
        "background-ruler": "#c2c2c2",
        "background-scrollbar-track": "#212127",
        "background-scrollbar-thumb": "#808080", // taken from firefox scrollbar
        "background-scrollbar-thumb-hover": "#959595", // taken from firefox scrollbar

        // accent colors
        "accent-color": '#2563eb',

        // complementary color to accent color
        "second-accent-color": "#cc7000",
        "lighter-second-accent-color": "#ff981a",

        // text colors
        "text-color": '#c2c2c2',
        "text-highlight": '#dfdfdf',
        "text-info": '#a6a6b4',
        "text-button": '#151519',
        "text-button-hover": '#0E0E11',
        "text-media-pool-time": "#aeaeae",
        "text-tooltip": "#d6d6d6",

        // misc colors
        "ruler-color": '#dfdfdf66',
        "backdrop-color": "#111114",
        "hover-outline": "#1d4ed8", // dark accent color

        // color palettes
        "text": {
          50: "#FAFAFA",
          100: "#F2F2F2",
          200: "#E6E6E6",
          300: "#DBDBDB",
          400: "#CFCFCF",
          500: "#C2C2C2", // used as default text color
          600: "#9C9C9C",
          700: "#757575",
          800: "#4D4D4D",
          900: "#262626",
          950: "#141414"
        },

        // alternative palette for the text color
        "text2": {
          50: "#FDFDFC",
          100: "#FCFBF8",
          200: "#FAF9F5",
          300: "#F7F6EE",
          400: "#F5F4EA",
          500: "#F2F0E3", // used as default text color
          600: "#D5CEA4",
          700: "#B6AB62",
          800: "#81783C",
          900: "#3F3A1D",
          950: "#1F1D0F"
        },

        "background": {
          50: "#EEEEF1",
          100: "#DBDBE1",
          200: "#B7B7C2",
          300: "#9393A4",
          400: "#707085",
          500: "#515161",
          600: "#33333D",
          700: "#151519", // used as default background color
          800: "#0E0E11",
          900: "#070708",
          950: "#050506"
        },

        "accent": {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#2563EB", // used as default accent color
          600: "#1D4ED8",
          700: "#1E40AF",
          800: "#1E3A8A",
          900: "#172554",
          950: "#0F172A"
        },
      }
    },
  },
  plugins: [],
}

