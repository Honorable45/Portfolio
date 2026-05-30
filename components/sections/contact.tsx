"use client";

import Image from "next/image";
export default function Contact(){
    return(
        <section className="w-full bg-black min-h-screen p-10 justify-center items-center flex flex-col">
            <h1 className="text-2xl font-bold text-white">Me contacter</h1>
            <div className="w-full h-auto bg-black/10 p-10 mt-10 flex gap-10">
                <div className="w-1/2 bg-gray-800 p-6 rounded-lg text-white">
                <h1 className="text-xl font-bold text-white mb-4">Information personnel</h1>
                <div className=" flex flex-col gap-4">
                    <p className="text-white bg-gray-700 p-2 rounded">Nom:DANKPENE </p>
                    <p className="text-white bg-gray-700 p-2 rounded">Prénom:Paguyendou Honoré</p>
                    <p className="text-white bg-gray-700 p-2 rounded">Email:honoredjankpene@gmail.com</p>
                    <p className="text-white bg-gray-700 p-2 rounded">+228 70858801/90595514</p>
                </div>
                </div>
                <div className="w-1/2">
                    <form action="/contact" method="POST" className="bg-gray-800 p-6 rounded-lg w-2/3 h-auto gap-5 justify-center flex flex-col">
                    <h1 className="text-xl font-bold text-white mb-4">Envoie moi un message</h1>
                        <div className="mb-4 w-full">
                            <label htmlFor="name" className="block text-white">Nom</label>
                            <input type="text" id="name" name="name" className="bg-gray-700 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full" placeholder="Votre nom" />
                        </div>
                        <div className="mb-4 w-full">
                            <label htmlFor="email" className="block text-white">Email</label>
                            <input type="email" id="email" name="email" className="bg-gray-700 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full" placeholder="Votre email" />
                        </div>
                        <div className="mb-4 w-full">
                            <label htmlFor="message" className="block text-white">Message</label>
                            <textarea id="message" name="message" rows={4} className="bg-gray-700 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 w-full" placeholder="Votre message"></textarea>
                        </div>
                        <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
                            Envoyer
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
