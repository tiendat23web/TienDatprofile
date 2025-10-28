import { OrbitingCircles } from "../ui/orbiting-circles";
import C from "./iconProgram/C.dev";
import Reactjs from "./iconProgram/Reactjs";
import avatar from "@/assets/avatar.jpg";
import Typescrip from "./iconProgram/Typescrip";
import Tailwincss from "./iconProgram/Tailwincss";
import Nodejs from "./iconProgram/Nodejs";
import ChatGpt from "./iconProgram/ChatGpt";
import Html from "./iconProgram/Html";
import Css from "./iconProgram/Css";
import Js from "./iconProgram/Js";
import Vscode from "./iconProgram/Vscode";
import Reactrouter from "./iconProgram/React-router";
import Ant from "./iconProgram/Ant";
import Github from "./iconProgram/Github";
import Sass from "./iconProgram/Sass";
import Net from "./iconProgram/Net";
import Postman from "./iconProgram/Postman";
import Shadcn from "./iconProgram/Shadcn";
import { useEffect, useState } from "react";

function HeroSectionRight() {
  const [inMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="md:w-1/2 w-full flex items-center justify-center relative h-[900px]">
      <div className="flex items-center justify-center md:w-96 md:h-96 w-72 h-72 rounded-full bg-[#BFDBFE] shadow-[0_0_25px_5px_#60A5FA] relative">
        {/* Ảnh avatar chính */}
        <div className="md:w-105 md:h-100 w-72 h-72 rounded-full overflow-hidden flex items-center justify-center border-4 border-white shadow-lg">
          <img
            className="w-full h-full object-cover"
            src={avatar}
            alt="avatar"
          />
        </div>

        {/* Các icon xoay quanh ảnh */}
        <OrbitingCircles
          radius={inMobile ? 300 : 360}
          iconSize={95}
          className="text-white"
        >
          <Reactjs />
          <Typescrip />
          <Tailwincss />
          <Nodejs />
          <ChatGpt />
          <Html />
          <Css />
          <Js />
          <Vscode />
        </OrbitingCircles>

        <OrbitingCircles radius={inMobile ? 200 : 250} iconSize={50} reverse>
          <C />
          <Reactrouter />
          <Ant />
          <Github />
          <Sass />
          <Net />
          <Postman />
          <Shadcn />
        </OrbitingCircles>
      </div>
    </div>
  );
}

export default HeroSectionRight;
