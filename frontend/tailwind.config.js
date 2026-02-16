// // /** @type {import('tailwindcss').Config} */
// // module.exports = {
// //   content: [],
// //   theme: {
// //     extend: {},
// //   },
// //   plugins: [],
// // }



// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],
//   theme: {
//     extend: {
//       keyframes: {
//         popUp: {
//           '0%': { transform: 'scale(0.5)', opacity: '0' },
//           '60%': { transform: 'scale(1.05)', opacity: '1' },
//           '100%': { transform: 'scale(1)', opacity: '1' },
//         },
//         checkmarkPop: {
//           '0%': { transform: 'scale(0)', opacity: '0' },
//           '60%': { transform: 'scale(1.2)', opacity: '1' },
//           '100%': { transform: 'scale(1)', opacity: '1' },
//         },
//         fadeIn: {
//           '0%': { opacity: '0' },
//           '100%': { opacity: '1' },
//         },
//       },
//       animation: {
//         popUp: 'popUp 0.4s ease forwards',
//         checkmarkPop: 'checkmarkPop 0.4s ease forwards 0.2s',
//         fadeIn: 'fadeIn 0.3s ease forwards',
//       },
//     },
//   },
//   plugins: [],
// };

module.exports = {
  theme: {
    extend: {
      keyframes: {
        popUp: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '60%': { transform: 'scale(1.05)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        checkmarkPop: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '60%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        popUp: 'popUp 0.4s ease forwards',
        checkmarkPop: 'checkmarkPop 0.4s ease forwards 0.2s',
        fadeIn: 'fadeIn 0.3s ease forwards',
      },
    },
  },
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  plugins: [],
};
