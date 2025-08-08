import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { PiHouseBold, PiUserFill } from "react-icons/pi";
import { MdSettings, MdMenu, MdClose } from "react-icons/md";
import Aula01 from "./Aula01";
import Aula02 from "./Aula02";
import Aula03 from "./Aula03";
export default function Principal() {
  const [menuAberto, setMenuAberto] = useState(false);
  return (
    <div className="flex h-screen font-sans">
      {/* Sidebar Responsivo */}
      <section
        className={`fixed z-30 inset-y-0 left-0 transform w-64 bg-gray-900 text-white p-4 transition-transform duration-300
                ease-in-out md:relative md:translate-x-0
                ${menuAberto ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="text-xl font-bold">Menu</span>
          <button className="md:hidden" onClick={() => setMenuAberto(false)}>
            <MdClose className="w-5 h-5" />
          </button>
        </div>
        <nav className="space-y-4">
          <Link
            to="/Aula01"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-4 p-2 rounded hover:bg-gray-700"
          >
            <PiHouseBold /> <span>Aula01</span>
          </Link>
          <Link
            to="/Aula02"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-4 p-2 rounded hover:bg-gray-700"
          >
            <PiHouseBold /> <span>Aula02</span>
          </Link>
          <Link
            to="/Aula03"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-4 p-2 rounded hover:bg-gray-700"
          >
            <PiHouseBold /> <span>Aula03</span>
          </Link>
        </nav>
      </section>

      {/* overflow no projeto */}
      <section className="flex-1 p-6 bg-gray-100 text-black w-full overflow-auto">
        <header>
            <button className="text-gray-900 md:hidden" onClick={() => setMenuAberto(!menuAberto)}>
                <MdMenu className="w-6 h-6" />
            </button>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Aula01 />} />
            <Route path="/Aula01" element={<Aula01 />} />
            <Route path="/Aula02" element={<Aula02 />} />
            <Route path="/Aula03" element={<Aula03 />} />
          </Routes>
        </main>
      </section>
    </div>
  );
}
