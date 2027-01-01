import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

function SalaPesi() {
  return (
    <body className="h-screen justify-center items-baseline  gap-10 sm:grid-cols-3 overflow-x-hidden font-robotomono">
      <Header></Header>
      <div className="w-screen h-100">
        <div className="relative bg-cover h-full bg-[url(./Assets/gymcardMobile.png)]">
          {" "}
          <div className="absolute w-50 mt-35 ml-25 border-8 border-white font-bold z-10  text-center text-3xl backdrop-blur-sm p-3 text-white">
            SALA PESI
          </div>
        </div>
        <ul className="relative p-10">
          <li className="py-2 text-orange-500 text-3xl">Sala Pesi</li>
          <li className="py-2 border-l-2 border-amber-500 pl-2">
            Un percorso di allenamento individuale e su misura, pensato per
            raggiungere i tuoi obiettivi in modo efficace e sicuro.
          </li>
        </ul>
        <ul className="relative p-10">
          <li className="py-2 text-orange-500 text-2xl">Benefici</li>
          <li className="py-2 border-l-2 pl-2">
            Allenamento personalizzato secondo obiettivi e capacità
          </li>
          <li className="py-2 border-l-2 border-amber-500 pl-2">
            Migliora forza, resistenza, tono muscolare e mobilità
          </li>
          <li className="py-2 border-l-2 pl-2">
            Favorisce consapevolezza corporea e postura corretta
          </li>
          <li className="py-2 border-l-2 border-amber-500 pl-2">
            Monitoraggio costante e supporto motivazionale
          </li>
          <li className="py-2 border-l-2 pl-2">
            Risultati più rapidi ed efficaci grazie al programma su misura
          </li>
        </ul>
        <ul className="relative p-10">
          <li className="py-2 text-orange-500 text-3xl">Orari</li>
          <li className="py-2 border-l-2 border-amber-500 pl-2">
            Lunedì-Venerdì: 6:45 - 21:45
          </li>
          <li className="py-2 border-l-2 b-l pl-2">Sabato: 8:45 - 19:00</li>
        </ul>
      </div>
    </body>
  );
}
export default SalaPesi;
