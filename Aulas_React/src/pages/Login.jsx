import React from "react";
import { useNavigate } from "react-router-dom";
import { Routes, Route, Link } from "react-router-dom";
import { PiHouseBold, PiUserFill } from "react-icons/pi";
import { MdSettings, MdMenu, MdClose } from "react-icons/md";
import Aula03 from "./Aula03";
import Aula02 from "./Aula02";
import Aula01 from "./Aula01";

export default function Login() {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = React.useState(false);

  return (
    <div className="flex h-screen font-sans">
   <h1>Login</h1>
   <button>entrar</button>
    </div>
  );
}
