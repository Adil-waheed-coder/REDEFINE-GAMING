/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {      // here we are  usig the font faces from index .css file and public folder
            zentry:['zentry', 'sanf-serif'],
            general:['general', 'sanf-serif'],
            'circular-web':['circular-web', 'sanf-serif'],
            'robert-medium': ['robert-medium', 'sanf-serif'],
            'robert-regular': ['robert-regular', 'sanf-serif'],

      },
      colors:{
          blue:{ /* here we have the variation of the blue color 100,200,300 variation. */
            50:'#DFDFF0',
            75:'#DFDFF2',
            100: '#F0F2FA',
            200: '#010101',
            300:'#4FB7DD',
          },
          violet:{                /* here we have the variation of the violet color 300 variation. */
            300: '#5724FF',

          },
          yellow:{ /* here we have the variation of the yellow color 100 variation. */
            100: '#8E983F',
            300: '#EDFF66',

          },
      }
    },
  },
  plugins: [],
}
