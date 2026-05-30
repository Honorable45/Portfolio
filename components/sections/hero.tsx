import { motion } from "framer-motion";


export function Hero() {
  return (
    <section className="min-h-screen bg-cover bg-center flex items-center justify-between px-16" style={{ backgroundImage: "url('/pho.png')" }}>
      <div className="w-2/5">
        <motion.h1 className="text-8xl  font-extrabold leading-tight text-blue-950">Honorable <br />Digital Technologies</motion.h1>
        <p className="text-white text-2xl">Developeur Web & Mobile</p>
        <button className="bg-blue-950 text-white px-3 py-2 hover:bg-none">Commencer</button>
      </div>
    </section>
  )
}