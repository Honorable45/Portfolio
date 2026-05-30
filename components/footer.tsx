import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export function Footer() {
    return (
        <footer className="flex flex-row bg-blue-950 py-8 px-4  items-center justify-between">
            <div className="">
                <h2 className="text-center text-white text-2xl font-bold mb-4">Mes Stack </h2>
                <ul  className="list-style-type">
                    <li><a href="" className="text-gray-300 hover:text-white">-Développement Web</a></li>
                    <li><a href="" className="text-gray-300 hover:text-white">-Developement Mobile</a></li>
                    <li><a href="" className="text-gray-300 hover:text-white">-Assistance en Projet</a></li>
                </ul>
                <p className="text-center text-gray-500 py-4">© 2026 Honorable Digital Technologies.<br/> All rights reserved.</p>
            </div>
        
            <div className="">
                <ul className="text-white">
                    <h2 className="text-center text-white text-xl font-bold mb-4">Mes Réseaux</h2>
                    <li className="flex items-center gap-2"><a href="" className=""><FaFacebook /></a> Facebook</li>
                    <li className="flex items-center gap-2"><a href="" className=""><FaTwitter /></a> Twitter</li>
                    <li className="flex items-center gap-2"><a href="" className=""><FaLinkedin /></a> LinkedIn</li>
                    <li className="flex items-center gap-2"><a href="" className=""><FaWhatsapp /></a> WhatsApp</li>
                    <li className="flex items-center gap-2"><a href="" className=""><FaInstagram /></a> Instagram</li>
                    <li className="flex items-center gap-2"><a href="" className=""><FaTiktok /></a> TikTok</li>
                </ul>
            </div>
            <div className="">
                <h2 className="text-white text-xl font-bold md-4">Mes Partenaire</h2>
                <ul className="text-white">
                    <li><a href="" className="">AmDiTec</a></li>
                    <li><a href="faychal.versel.app" className="">KGF Studio</a></li>
                    <li><a href="" className="">AraDiTec</a></li>
                    <li><a href="" className="">Shalom Digital Technologie</a></li>
                </ul>
            </div>
            <div className="bg-black flex flex-col p-5 justify-center items-center content-center text-center mr-5 rounded-2xl">
              <img src="/pho.png" alt="" className="rounded-full h-20 w-20 object-cover self-center  hover:scale-200"/>
              <p className="text-white">DJANKPENE <br/>Pagueyendou <br/> Honoré</p>
            </div>
            
        </footer>
    )
}