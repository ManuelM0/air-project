//import { useState } from "react";
//import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "../components/Header";
// import BannerCard from "./BannerCard";
import { Link } from "react-router-dom";
import Banner from "../assets/Banner.png";
import Logo from "../assets/AIR.png";
import Footer from "./Footer";
//import Services from "../components/Services";
//import { Link } from "react-router-dom";

function Home() {
  return (
    <body className="h-screen md:w-full justify-center items-baseline gap-10">
      <Header></Header>
      <div className="h-100 md:h-250 bg-auto bg-position-[-80px] md:bg-position-[0] md:w-full bg-[url(./Assets/BannerMobile.png)] md:bg-[url(./Assets/Banner.png)] md:border-b">
        <img
          draggable="false"
          className="md:pt-50 md:pl-20 scale-80 md:scale-100"
          src={Logo}
          width={600}
          height={600}
        ></img>
        {/* <BannerCard></BannerCard> */}
      </div>

      <div className="scale-70 md:scale-80 w-screen -mt-100 md:mt-0 h-full flex md:gap-y-20 md:gap-x-60 flex-wrap md:grid-cols-2 relative">
        <div
          className="flex md:mr-auto relative w-fit h-[100rem] md:h-[80rem] rounded-2xl bg-gray-100"
          style={{ userSelect: "none" }}
        >
          <div className="x-max-200 mt-5 ml-5 mr-5 md:w-170 h-25 md:h-30 drop-shadow-2xl relative bg-white flex-wrap flex rounded-2xl">
            <h1 className="text-left pl-5 font-semibold pt-2 h-10  text-2xl md:text-4xl font-robotomono">
              Attività
            </h1>
            <h2 className="text-left mt-2 pl-5 font-semibold h-40 text-2xl md:text-4xl font-robotomono text-blue-600">
              Nuoto
            </h2>
            <ul className="md:mt-2 relative flex flex-wrap md:grid-cols-2 gap-x-10 gap-y-10">
              <li className="pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Nuoto Libero
                </h1>
                {/* <h2 className="text-left pl-5 font-semibold pt-4 h-fit text-2xl font-robotomono w-fit">
                  Lun-Mer-Ven 6:45 - 13:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl font-robotomono w-fit">
                  Mar-Gio 6:45 - 14:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl font-robotomono w-fit">
                  Sabato 10:30 - 13:00
                </h2> */}
              </li>
              <li className=" md:ml-auto pr-10 pb-10 h-20 w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Corso Adulti
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
                <h2 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl font-robotomono w-fit"></h2>
              </li>
              <li className="pr-10 pb-0 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Corso Bambini
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 pb-5 h-fit text-2xl font-robotomono w-fit">
                  Dai 4 anni
                </h2>
              </li>
              <li className="md:ml-auto pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Nuoto Baby
                </h1>
                <h2 className="text-left pl-5 font-semibold pt-4 h-10 text-2xl font-robotomono w-fit">
                  0 - 3 anni
                </h2>
              </li>
              <li className="pr-10 pb-10 h-20 w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  AcquaGym
                </h1>
              </li>
              <li className="md:ml-auto pr-10 pb-10 h-20 w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Hydrobike
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 w-fit text-2xl md:text-4xl font-robotomono text-blue-400 h-fit">
                  Nuoto Gestanti
                </h1>
                {/* <h2 className="text-left pl-5 font-semibold pt-4 h-fit text-2xl font-robotomono w-fit">
                  Martedì-Giovedì: 10:00
                </h2> */}
              </li>
              <li className="md:ml-auto pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Swim Training
                </h1>
                {/* <h2 className="text-left pl-5 font-semibold pt-4 h-fit text-2xl font-robotomono w-fit">
                  Martedì-Giovedì: 19:00
                </h2>
                <h2 className="text-left pl-5 font-semibold pt-4 h-fit text-2xl font-robotomono w-fit">
                  Sabato: 13:00
                </h2> */}
              </li>
              <li className="pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Nuoto Master
                </h1>
                {/* <h2 className="text-left pl-5 font-semibold pt-4 h-fit text-2xl font-robotomono w-fit">
                  Lunedì-Mercoledì-Venerdì: 13:15/19:30
                </h2> */}
              </li>
              <li className="md:ml-auto pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  Nuoto Agonistico
                </h1>
              </li>
              <li className="md:ml-auto pr-10 pb-10 h-fit w-90 md:w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-blue-400 w-fit">
                  idrokinesi Terapia
                </h1>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="md:pl-0 md:pr-0 flex mt-20 md:mt-0 md:ml-auto relative md:w-fit h-[100rem] md:h-[80rem] rounded-2xl bg-gray-100"
          style={{ userSelect: "none" }}
        >
          <div className="x-max-200 mt-5 ml-5 mr-5 md:w-170 h-25 drop-shadow-2xl relative bg-white flex-wrap flex md:flex-cols-2 rounded-2xl">
            <h1 className="text-left pl-5 font-semibold pt-2 h-10 text-2xl md:text-4xl font-robotomono">
              Attività
            </h1>
            <h2 className="text-left mt-2 pl-5 font-semibold h-40 text-2xl md:text-4xl font-robotomono text-orange-500">
              Terra
            </h2>
            <ul className="md:mt-2 relative flex flex-wrap gap-x-10 gap-y-10">
              <Link
                to="/air-project/salapesi"
                className=""
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <li className="pr-5 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                  <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                    Sala Pesi
                  </h1>
                  <h2 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-3xl font-robotomono w-fit">
                    Lun-Ven 6:30 - 21:45
                  </h2>
                  <h2 className="text-left pl-5 pb-5 font-semibold pt-2 h-fit text-2xl md:text-3xl font-robotomono w-fit">
                    Sabato 6:45 - 19:00
                  </h2>
                </li>
              </Link>
              <li className="pr-10 pb-10 h-20 w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Funzionale
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Pilates
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Yoga
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Piloga
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Total Body
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Ginnastica Posturale
                </h1>
              </li>
              <li className="x-max-200 w-full md:w-170 h-30 drop-shadow-2xl relative bg-white flex-wrap flex rounded-2xl">
                <h1 className="text-center pl-5 pr-5 font-semibold pt-2 h-10 text-2xl md:text-4xl font-robotomono">
                  Discipline
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Pilates/Yoga
                </h1>
              </li>
              <li className="pr-10 pb-10 h-fit w-80 drop-shadow-2xl relative bg-white flex flex-col rounded-2xl hover:scale-105 duration-400">
                <h1 className="text-left pl-5 font-semibold pt-2 h-fit text-2xl md:text-4xl font-robotomono text-orange-400 w-fit">
                  Brasilian Jujitsu
                </h1>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </body>
  );
}
export default Home;
