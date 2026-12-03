// Font slot. The Concept phase picks the families; keep the export names and variables.
// House default: one grotesk for display and body, a mono for data and IDs.
import { Inter, JetBrains_Mono } from "next/font/google";

export const display = Inter({ subsets: ["latin"], variable: "--ff-display", display: "swap" });
export const body = Inter({ subsets: ["latin"], variable: "--ff-body", display: "swap" });
export const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--ff-mono", display: "swap" });
