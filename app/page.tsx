"use client";


import Image from "next/image";
import pho from "../components/images/pho.png";
import { motion } from "framer-motion";
import { FaSchool, } from "react-icons/fa";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Apropos />
      <Realisation />
      <Contact />
    </div>
  );
}



function Dero() {
  return (
    <section className="w-full h-1/4">
      <Image src={pho} alt="Hero Image width-full h-cover" />
    </section>
  )
}


import { section } from "framer-motion/client";
import { FaPython, FaReact, FaJava, FaEye } from "react-icons/fa";
import { Hero } from "@/components/sections/hero";
import Apropos from "@/components/sections/a_propos";
import { Realisation } from "@/components/sections/realisation";
import Contact from "@/components/sections/contact";



