import React from "react";
import Header from "./Header";
import { Link } from "react-router-dom";
import Instagram from "../assets/Instagram.png";
import Facebook from "../assets/Facebook.png";
import Whatsapp from "../assets/Whatsapp.png";

function Contact() {
  return (
    <body className="h-screen items-baseline px-4  -ml-4 overflow-x-hidden relative font-[lato]">
      <div>
        <Header></Header>
        <div className="relative h-screen w-screen bg-white -ml-4 bord">
          <h1 className="text-6xl pt-30 justify-center text-center ">
            Contattaci
          </h1>
          <ul className="flex items-center p-5 md:flex-row font-bold mt-10 font-[lato] fixed ml-[10%] shrink basis-auto justify-baseline z-30 border-2 rounded-3xl">
            <ul className="flex-wrap ">
              <li className="text-5xl px-6 w-100">Orari</li>
              <li className="text-2xl px-7 w-100 text-gray-700 py-2">
                6:30 - 21:30
              </li>
            </ul>

            <Link
              to="https://wa.me/?"
              className=" m-50 cursor-pointer group duration-800 "
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <li className="group-hover:scale-110 duration-300  flex-1 text-center text-3xl flex items-center p-2">
                <img src={Whatsapp} height={70} width={70} object-fit:fill />
                334 089 8804
              </li>
            </Link>
            <Link
              to="https://www.instagram.com/air_sporting_club/"
              className=" m-50 cursor-pointer group duration-800 "
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <li className="group-hover:scale-110 duration-300  flex-1 text-center text-4xl flex items-center p-2">
                <img src={Instagram} height={40} width={40} object-fit:fill />
                Instagram
              </li>
            </Link>
            <Link
              to="https://www.facebook.com/air.olbia"
              className=" m-50 cursor-pointer group duration-800 "
              target="_blank"
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <li className="group-hover:scale-110 duration-300  flex-1 text-center text-4xl flex items-center  p-2">
                <img src={Facebook} height={40} width={40} object-fit:fill />
                Facebook
              </li>
            </Link>
          </ul>

          {/* <ul className=" fixed w-75 h-full p-5 pt-10 -mt-24 bg-sky-100">
            <li className="text-5xl px-6 w-100">Orari</li>
            <li className="text-2xl px-7 w-100 text-gray-700 py-2">
              6:30 - 21:30
            </li>

            <li className="text-5xl pt-30 px-6 w-100">Telefono</li>
            <li className="text-2xl px-7 w-100 text-gray-700 py-2">
              344 089 8804
            </li>
            <li className="text-2xl px-7 w-100 text-gray-700">0789 646 044</li>
            <li className="text-5xl px-6 w-100 pt-10">E-mail</li>
            <li className="text-2xl px-7 w-100 text-gray-700 py-2">
              olbianuoto@gmail.com
            </li>
          </ul> */}
        </div>
      </div>
    </body>
  );
}

export default Contact;
