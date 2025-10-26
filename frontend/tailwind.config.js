import withMT from "@material-tailwind/react/utils/withMT";

export default withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/flowbite/**/*.js", // <-- important
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0f172a",       // navy dark
        neonBlue: "#3b82f6",     // blue-500
        tealGlow: "#14b8a6",     // teal-500
        rosePink: "#f43f5e",     // rose-500
        gold: "#facc15",         // yellow-400
      },
      backgroundImage: {
        "gradient-main": "linear-gradient(to right, #14b8a6, #3b82f6)",
        "gradient-alt": "linear-gradient(to right, #f43f5e, #f97316)",
      },
    },
  },
  plugins: [require("flowbite/plugin")],
});
