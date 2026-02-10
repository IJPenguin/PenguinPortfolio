/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}"],
    theme: {
        extend: {
            fontFamily: {
                // gcp: ["GCP", "sans-serif"],
                jetbrains: ['"JetBrains Mono"', "monospace"],
            },
        },
    },
    plugins: [],
};
