import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta" });
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });

export const fontVariables = `${jakarta.variable} ${inter.variable}`;
