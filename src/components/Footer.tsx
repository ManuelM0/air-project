import { Link } from "react-router-dom";
import Instagram from "../assets/Instagram.png";
import Facebook from "../assets/Facebook.png";
import Whatsapp from "../assets/Whatsapp.png";
import Mail from "../assets/Mail.png";

function Footer() {
  return (
    <footer className="flex items-center bg-white font-bold w-full font-robotomono border-t">
      <ul className="md:pb-5">
        <li className="flex pb-5 pl-5 pt-5 md:text-3xl">Contattaci</li>
        <li className="scale-80 md:scale-100 md:pl-5 md:pb-2 flex md:text-2xl">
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
            <img
              className="mr-2"
              style={{ userSelect: "none" }}
              src={Whatsapp}
              height={30}
              width={30}
              object-fit:fill
            />
            334 089 8804
          </Link>
        </li>
        <li className="scale-80 md:scale-100 md:pl-5 md:pb-2 flex md:text-2xl">
          <Link
            to="https://www.facebook.com/air.olbia"
            className="cursor-pointer group duration-800"
            target="_blank"
            style={{
              display: "flex",
              alignItems: "center",
              flexDirection: "row",
            }}
          >
            <img
              className="mr-2"
              style={{ userSelect: "none" }}
              src={Mail}
              height={30}
              width={30}
              object-fit:fill
            />
            tabelleair@gmail.com
          </Link>
        </li>
        <li className="scale-80 md:scale-100 md:pl-5 md:pb-2 flex">
          <Link
            to="https://www.instagram.com/air_sporting_club/"
            className="cursor-pointer group duration-800"
            target="_blank"
            style={{
              display: "flex",
              alignItems: "center",
              flexDirection: "row",
            }}
          >
            <img
              className="mr-2"
              style={{ userSelect: "none" }}
              src={Instagram}
              height={30}
              width={30}
              object-fit:fill
            />
          </Link>
        </li>
        <li className="scale-80 md:scale-100 md:pl-5 md:pb-2 flex">
          <Link
            to="https://www.facebook.com/air.olbia"
            className="cursor-pointer group duration-800"
            target="_blank"
            style={{
              display: "flex",
              alignItems: "center",
              flexDirection: "row",
            }}
          >
            <img
              className="mr-2"
              style={{ userSelect: "none" }}
              src={Facebook}
              height={30}
              width={30}
              object-fit:fill
            />
          </Link>
        </li>
      </ul>
      <ul className="md:ml-auto">
        <li className="w-fit flex mt-5 md:-mt-13 pb-5 pl-5 md:mr-20 md:text-2xl text-sm">
          Palinsesto
        </li>
        <li className="w-fit flex pb-5 pl-5 md:mr-20 md:text-2xl text-sm">
          Lavora con noi
        </li>
        <Link
          to="/air-project/privacypolicy"
          className="cursor-pointer group duration-800"
          target="_blank"
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <li className="w-fit flex mt-5 md:-mt-2 pb-5 pl-5 md:mr-20 md:text-2xl text-sm">
            Informativa sulla privacy
          </li>
        </Link>
      </ul>
    </footer>
  );
}

export default Footer;
