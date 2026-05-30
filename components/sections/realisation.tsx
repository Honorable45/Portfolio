"use client";
import Image from "next/image";
import pho from "../images/pho.png";
import { FaPython, FaReact, FaJava,FaEye } from "react-icons/fa";


export function Realisation() {

  function Ecole() {
    return (
      <div className="grid grid-cols-3 gap-5 p-4 w-full">

        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl flex flex-col justify-between hover:bg-purple-700 hover:text-white transition-all duration-300 aspect-square w-full"
          >
            <div>
              <FaPython className="w-8 h-8 mb-4" />

              <h3 className="text-xl font-bold mb-2">
                Développement Web
              </h3>

              <p className="text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptas, voluptate.
              </p>
            </div>

            <button className="self-end mt-4">
              <FaEye className="w-6 h-6" />
            </button>
          </div>
        ))}

      </div>
    );
  }

  return (
    <section className="w-full bg-black/10 min-h-screen p-10">

      <h1 className="text-white text-4xl font-bold text-center mb-10">
        Mes Réalisations
      </h1>

      {/* Navigation */}
      <nav className="text-white flex justify-center mb-10">
        <ul className="flex gap-10 bg-gray-700 px-8 py-4 rounded-xl">
          <li>
            <button className="hover:text-purple-400 transition">
              Ecole
            </button>
          </li>

          <li>
            <button className="hover:text-purple-400 transition">
              Entreprise
            </button>
          </li>

          <li>
            <button className="hover:text-purple-400 transition">
              Client
            </button>
          </li>

          <li>
            <button className="hover:text-purple-400 transition">
              Personnel
            </button>
          </li>
        </ul>
      </nav>


      <div className="bg-blue-400 w-2/3 h-[500px] mx-auto rounded-2xl overflow-y-auto">
        <Ecole />
      </div>

    </section>
  );
}