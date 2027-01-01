import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo_no_bg.png";

function Header() {
  const [today, setDate] = React.useState(new Date());
  const Day = new Date().getDate();
  const Month = new Date().getMonth;
  const Hours = new Date().getHours();
  const Minutes = new Date().getMinutes();
  const Seconds = new Date().getSeconds();
  var apertura = "";
  var aperturaColor = "";
  const tempo = new Date(
    Date.UTC(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      3,
      0,
      0,
    ),
  );

  const options = {
    weekday: "long",
    day: "numeric",
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setDate(new Date());
    }, 1000);
  });

  if (Hours < 7 || Hours > 20) {
    apertura = "Siamo Chiusi!";
  } else apertura = "Siamo Aperti!";

  return (
    <header className="header">
      <nav className="navbar">
        <div className="navbar-container " style={{ userSelect: "none" }}>
          <ul className="flex items-center md:gap-20 p-5 md:flex-row bg-white font-bold w-screen md:w-full h-25 md:h-30 shadow font-robotomono md:fixed shrink basis-auto justify-baseline z-30">
            <li className="transition-all relative ml-2 hidden md:inline-flex">
              <img
                draggable="false"
                src={logo}
                height={150}
                width={150}
                object-fit:fill
              />
            </li>
            <Link
              to="/air-project"
              className=" -m-5 cursor-pointer w-20 h-30 group  duration-800 "
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <li className="pl-10 md:pl-0 group-hover:scale-110 duration-400 flex-1 text-center text-2xl">
                Home
              </li>
            </Link>
            <Link
              to="/air-project/servizi"
              className=" -m-5 cursor-pointer  w-40 h-30 group  duration-800 "
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <li className=" hidden md:inline-flex group-hover:scale-110 duration-300 flex-1 text-center text-2xl">
                Attività
              </li>
            </Link>
            {/* <li
              className="-m-5 w-23 h-12 group absolute ml-[82%] align-middle text-center"
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              {tempo.toLocaleDateString("it-IT", options)} {Hours}:{Minutes}
            </li> */}

            {/* <li
              className="apertura w-fit h-12 group rounded-3xl border-2  flex content-end text-center {aperturaColor}"
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              {apertura}
            </li> */}

            <Link
              to="/air-project/contatti"
              className=" -m-5 cursor-pointer w-50 h-12 group rounded-3xl border-2 hover:bg-black hover:text-white hover:border-black relative ml-auto mr-0.5 duration-800 "
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <li className="flex-1 text-center text-2xl">Contattaci</li>
            </Link>
          </ul>
        </div>
      </nav>
      {/* <hr></hr> */}
    </header>
  );
}

export default Header;
