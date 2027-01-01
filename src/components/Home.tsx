//import { useState } from "react";
//import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "../components/Header";
import BannerCard from "./BannerCard";
import { Link } from "react-router-dom";
import Banner from "../Assets/Banner.png";
import Logo from "../Assets/AIR.png";
//import Services from "../components/Services";
//import { Link } from "react-router-dom";

function Home() {
  return (
    <body className="h-screen md:w-full justify-center items-baseline gap-10 overflow-x-hidden">
      <Header></Header>
      <div className=" h-100 md:h-250 bg-auto bg-position-[-80px] md:bg-position-[0] md:w-full bg-[url(./Assets/BannerMobile.png)] md:bg-[url(./Assets/Banner.png)] md:border-b md:bg-cover">
        <img
          draggable="false"
          className="md:pt-50 md:pl-20 scale-80 md:scale-100"
          src={Logo}
          width={600}
          height={600}
        ></img>
        {/* <BannerCard></BannerCard> */}
      </div>

      <div className="scale-80 md:scale-80 w-screen -mt-150 md:mt-0 flex md:gap-y-20 md:gap-x-60 flex-wrap md:grid-cols-2 relative">
        <div
          className="flex scale-80 md:scale-100 -ml-20 md:ml-0  gap-y-200 relative w-fit h-600 mt-10 rounded-2xl bg-gray-100"
          style={{ userSelect: "none" }}
        >
          <div className="x-max-200 mt-5 ml-5 mr-5 md:w-200 h-40 drop-shadow-2xl relative bg-white flex-wrap flex md:flex-cols-2 rounded-2xl">
            <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono">
              Attività
            </h1>
            <h2 className="text-left mt-2 pl-5 font-semibold h-40 text-4xl font-robotomono text-blue-600">
              Nuoto
            </h2>
            <ul className="mt-20 md:mt-30 relative flex flex-wrap md:grid-cols-2 gap-x-10 gap-y-10">
              <li className=" pr-10 h-fit w-fit drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-blue-400 w-fit">
                  Nuoto Libero
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 h-10 text-2xl font-robotomono w-fit">
                  Lun-Mer-Ven 6:45 - 13:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit">
                  Mar-Gio 6:45 - 14:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit">
                  Sabato 10:30 - 13:00
                </h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800 "
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-88 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-blue-400 w-fit">
                  Corso Adulti
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800 "
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-fit drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-blue-400 w-fit">
                  Corso Bambini
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 h-10 text-2xl font-robotomono w-fit">
                  Sopra i 4 anni
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800 "
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-104 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-blue-400 w-fit">
                  Nuoto Baby
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 h-10 text-2xl font-robotomono w-fit">
                  0 - 3 anni
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-7 h-fit w-120 md:w-fit drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-blue-400 w-fit">
                  AcquaGym
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 h-10 text-2xl font-robotomono w-fit">
                  Lun-Mer-Ven
                </h2>
                <h2 className="text-left pl-5  pt-2 h-10 text-2xl font-robotomono w-fit">
                  Acqua Bassa 9:00/10:00/19:00
                </h2>
                <h2 className="text-left pl-5  pt-2 h-10 text-2xl font-robotomono w-fit">
                  Acqua Alta 11:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit">
                  Mar-Gio
                </h2>
                <h2 className="text-left pl-5  pt-2 h-10 text-2xl font-robotomono w-fit">
                  Acqua Bassa 15:30/19:00
                </h2>
                <h2 className="text-left pl-5  pt-2 h-10 text-2xl font-robotomono w-fit">
                  Acqua Alta 9:00
                </h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-fit drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-blue-400 w-fit">
                  Hydrobike
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 h-10 text-2xl font-robotomono w-fit">
                  Lun-Mer-Ven 13:40
                </h2>

                <h2 className="text-left pl-5  pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5  pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        {/*  */}
        {/*  */}
        {/*  */}
        {/*  */}
        {/*  */}

        <div
          className="flex scale-80 md:scale-100 -ml-20 md:ml-0 md:gap-x-40 gap-y-200 relative w-fit h-600 mt-10 rounded-2xl bg-gray-100"
          style={{ userSelect: "none" }}
        >
          <div className="x-max-200 mt-5 ml-5 mr-5 md:w-200 h-40 drop-shadow-2xl relative bg-white flex-wrap flex md:flex-cols-2 rounded-2xl">
            <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono">
              Attività
            </h1>
            <h2 className="text-left mt-2 pl-5 font-semibold h-40 content text-4xl font-robotomono text-orange-500">
              Terra
            </h2>
            <ul className="mt-20 md:mt-30 relative flex flex-wrap gap-x-10 gap-y-10">
              <li className="pr-10 h-fit w-fit drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-orange-400 w-fit">
                  Sala Pesi
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit">
                  Lun-Ven 6:30 - 21:45
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit">
                  Sabato 6:45 - 19:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/salapesi"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800 "
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-102 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-orange-400 w-fit">
                  Funzionale
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800 "
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-fit drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-orange-400 w-fit">
                  Pilates
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800 "
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
              <li className="pr-10 h-fit w-89 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl  duration-400 hover:scale-105 ">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-4xl font-robotomono text-orange-400 w-fit">
                  Yoga
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <Link
                  to="/air-project/contatti"
                  className="mr-2 mb-5 cursor-pointer w-30 h-15 group rounded-2xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto duration-800"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                  }}
                >
                  <li className="flex-1 text-center text-4xl">Info</li>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </body>
  );
}
export default Home;
