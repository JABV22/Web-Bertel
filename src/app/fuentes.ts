import { Manrope, Poppins } from "next/font/google";

/** Tipografías de la marca, compartidas por la página web y la plataforma. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const fuentes = `${poppins.variable} ${manrope.variable}`;
