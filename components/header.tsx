"use client";
import { Apropos } from "@/app/page";
import { motion } from "framer-motion";
import {useState} from "react";
import { FaThemeco} from "react-icons/fa";

export function Header() {
     const [theme, setTheme]=useState("clair");
     const [couleur,setCouleur]=useState("blue-950");


    return (
       
        <header className={`flex items-center justify-between p-4 bg-${couleur} text-white px-10 fixed w-full`}>
            <img src="/logo.png" alt="Honorable Logo" />
            <h1 className="text-2xl font-bold"
      
    >
      HoDiTec 
    </h1>
            <motion.nav
            className="">
                <ul className="flex gap-8 font-medium ">
                    <li><a href="@/app/page/Apropos">Realisation</a></li>
                    <li><a href="/">A propos</a></li>
                    <li><a href="/">Contact</a></li>
                    <li><a href="/">Accueille</a></li>
                </ul>
            </motion.nav>
            <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-950 shadow-md rounded-2xl px-3 py-2 hover:bg-blue-950 hover:text-white"
            >
                Contact
            </motion.button>
            <button className="bg-white text-blue-950 shadow-md rounded-2xl px-3 py-2 hover:bg-blue-950 hover:text-white">
                Theme<FaThemeco />
            </button>
        </header>
    );
}