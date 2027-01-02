import React from "react";
import Header from "./Header";
import { Link } from "react-router-dom";
import Instagram from "../assets/Instagram.png";
import Facebook from "../assets/Facebook.png";
import Whatsapp from "../assets/Whatsapp.png";

function Contact() {
  return (
    <body className="h-screen items-baseline overflow-x-hidden relative">
      <div>
        <Header></Header>
        <div className="scale-80 md:scale-100 relative h-screen">
          <h1
            className="text-white md:text-white md:text-4xl font-bold md:pt-50 justify-center text-center font-robotomono"
            style={{ userSelect: "none" }}
          >
            Contattaci
          </h1>
          <h1
            className="pb-10 -mt-20 md:mt-0 md:pt-0 text-left px-6 text-2xl md:text-4xl md:text-center font-semibold font-robotomono"
            style={{ userSelect: "none" }}
          >
            Contattaci per prenotare una lezione o avere più informazioni
          </h1>
          <ul className="gap-x-100 w-fit md:w-full flex font-bold md:mt-10 h-250 rounded-2xl md:bg-sky-50 font-robotomono flex-wrap md:flex-none">
            <ul className="flex-wrap">
              <li
                className="pb-10 md:pt-10 w-fit text-5xl md:text-6xl px-6 md:w-100"
                style={{ userSelect: "none" }}
              >
                Orari
              </li>
              <li
                className="text-2xl md:text-4xl px-7 text-gray-700 py-2"
                style={{ userSelect: "none" }}
              >
                Lunedì - Venerdì: 6:30 - 21:45
              </li>
              <li
                className="w-fit text-2xl md:text-4xl px-7 text-gray-700 py-2"
                style={{ userSelect: "none" }}
              >
                Sabato: 9:00 - 19:00
              </li>
              <li className="w-fit md:pl-5 md:pt-10 md:w-120 text-gray-700 py-2">
                <Link
                  to="https://wa.me/3440898804?"
                  className="cursor-pointer group duration-800"
                  target="_blank"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="scale-80 md:scale-100 w-fit group-hover:scale-105 duration-300 flex-1 text-center text-3xl md:text-4xl flex items-center md:p-2">
                    <img
                      className="mr-2"
                      style={{ userSelect: "none" }}
                      src={Whatsapp}
                      height={50}
                      width={50}
                      object-fit:fill
                    />
                    334 089 8804
                  </li>
                </Link>
              </li>
              <li className="w-fit md:pl-5 text-2xl md:w-150 text-gray-700 py-2">
                <Link
                  to="https://www.instagram.com/air_sporting_club/"
                  className="cursor-pointer group duration-800 "
                  target="_blank"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li
                    className="scale-80 md:scale-100 w-fit group-hover:scale-105 duration-300  flex-1 text-center text-3xl md:text-4xl flex items-center md:p-2 "
                    style={{ userSelect: "none" }}
                  >
                    <img
                      className="-ml-2 md:ml-0 mr-2"
                      style={{ userSelect: "none" }}
                      src={Instagram}
                      height={50}
                      width={50}
                      object-fit:fill
                    />
                    Air Sporting Club
                  </li>
                </Link>
              </li>
              <li className="scale-80 md:scale-100 w-fit md:pl-5 text-2xl md:w-150 text-gray-700 py-2">
                <Link
                  to="https://www.facebook.com/air.olbia"
                  className="cursor-pointer group duration-800 "
                  target="_blank"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li
                    className="group-hover:scale-105 duration-300 flex-1 text-center text-3xl md:text-4xl flex items-center md:p-2"
                    style={{ userSelect: "none" }}
                  >
                    <img
                      className="-ml-2 md:ml-0 mr-2"
                      style={{ userSelect: "none" }}
                      src={Facebook}
                      height={50}
                      width={50}
                      object-fit:fill
                    />
                    Air Sporting Club
                  </li>
                </Link>
              </li>
            </ul>
            <ul className="ml-auto">
              <li
                className="w-fit text-5xl md:text-6xl px-6 -mt-50 md:mt-10"
                style={{ userSelect: "none" }}
              >
                Dove Siamo
              </li>
              <li className="md:hidden text-left ml-6 text-3xl mt-10">
                <h1>Ci trovi in </h1>
                <Link
                  to="https://maps.app.goo.gl/WzgCNn6QrJAep8Qw9"
                  className="cursor-pointer group duration-800 "
                  target="_blank"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <h1 className="underline decoration-dotted">
                    Via dei tornitori 5 Olbia
                  </h1>
                </Link>
              </li>
              <li className="hidden md:inline-flex px-7 text-gray-700 py-2 mt-10 ">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d646.3716415859909!2d9.507331909161351!3d40.90654893650742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d94addc7d48a15%3A0x5d6c803dee2f794d!2sAir%20Sporting%20Club%20Olbia%20-%20Palestra%20e%20Piscina!5e1!3m2!1sit!2sit!4v1798825364879!5m2!1sit!2sit"
                  width="600"
                  height="450"
                  loading="lazy"
                ></iframe>
              </li>
            </ul>

            {/* <Link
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
            </Link> */}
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
