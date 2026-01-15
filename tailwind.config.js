/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#353353",
                navBg: "#25243A",
                primary: "#FF4C60",
                secondary: "#FFD15C",
                surface: "#302F4E",
                text: "#F9F9FF",
                muted: "#9C9AB3",
            },
        },
    },
    plugins: [],
}