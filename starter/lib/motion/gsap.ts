"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);

// The house curves from app/motion.css, under names GSAP can use: ease: "house-out".
CustomEase.create("house-out", "0.23, 1, 0.32, 1");
CustomEase.create("house-in-out", "0.77, 0, 0.175, 1");
CustomEase.create("house-drawer", "0.32, 0.72, 0, 1");

export { gsap, ScrollTrigger, useGSAP };
