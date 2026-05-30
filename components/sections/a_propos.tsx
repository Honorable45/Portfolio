"use client";
import Image from "next/image";
import pho from "../images/pho.png";
import { FaPython, FaReact, FaJava } from "react-icons/fa";
export default function Apropos() {
  return (
    <section className=" bg-black/10 h-auto w-full p-10 mt-10">
      <div className="w-full flex gap-10 px-10 py-10 border-2 border-orange-950">
        <div className="w-3/5  p-10 border-2 border-orange-950 flex">
          <div className="w-3/5">
            <p className="text-blue-950 text-2xl font-bold">A propos</p>
            <h3 className="text-blue-950 text-xl font-semibold">Je transforme les idées en réalité digitale</h3>
            <p className="text-blue-950">Je suis un développeur web et mobile passionné, spécialisé dans la création d'expériences numériques innovantes. Avec une expertise en développement front-end et back-end, je m'efforce de transformer les idées en réalité digitale. Mon
              objectif est de créer des applications performantes, intuitives et esthétiques qui répondent aux besoins des utilisateurs tout en offrant une expérience fluide et engageante.</p>
            <div className=" flex gap-4 mt-4">
              <button className="bg-blue-950 text-white px-3 py-2 hover:bg-none">Télécharger mon CV</button>
              <button className="bg-blue-950 text-white px-3 py-2 hover:bg-none">Me Contacter</button>
            </div>

          </div>
          <div className="w-2/5 flex items-center justify-center p-4">
            <Image src={pho} alt="Profile Image" className=" h-25 w-25 object-cover self-center  hover:scale-200" />
          </div>

        </div>
        <div className="w-2/5  p-10 border-2 border-orange-950 grid-cols-2">
          <h3 className="text-white text-xl font-semibold">ce que je sais faire</h3>
          <div className="h-80 rounded-lg mt-4 gap-4 overflow-y-scroll">
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
            <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
              <FaPython className="w-8 h-8" />
              <h3>Developement Web</h3>
            </div>
          </div>


        </div>
      </div>
      <div className=" w-full  p-10 border-2 border-orange-950 mt-10">

        <h3 className="text-white text-2xl font-semibold">Mes Competences</h3>
        <div className="h-64 overflow-y-scroll">
          <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
            <FaPython className="w-8 h-8" />
            <h3>Python</h3>
          </div>
          <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
            <FaReact className="w-8 h-8" />
            <h3>React</h3>
          </div>
          <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
            <FaJava className="w-8 h-8" />
            <h3>Java</h3>
          </div>
          <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
            <FaPython className="w-8 h-8" />
            <h3>Python</h3>
          </div>
          <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
            <FaPython className="w-8 h-8" />
            <h3>Python</h3>
          </div>
          <div className="bg-white p-4 rounded-lg mt-4 flex items-center gap-4 hover:bg-purple-700">
            <FaPython className="w-8 h-8" />
            <h3>Python</h3>
          </div>

        </div>



      </div>


    </section>
  )
}
