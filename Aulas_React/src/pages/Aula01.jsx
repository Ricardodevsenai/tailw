import React, { useState } from "react";

function Aula01() {
  const [Tamanhofonte, setTamanhoFonte] = useState("text-base");
  const [Corfonte, setCorFonte] = useState("text-black");

  return (
    <div>
      <h1 className="text-4xl font-bold text-white text-center">
        Tailwind CSS funcionando
      </h1>
      <h2 className="text-3xl font-bold mb-4 text-slate-800">
        1. demonstração interativa do tamanho das fontes
      </h2>
      <div className="mb-8 p-4 bg-slate-200 rounded">
        <p
          className={`${Tamanhofonte} ${Corfonte} bg-white p-2 rounded transition-all duration-300`}
        >
          texto de exemplo : {Tamanhofonte}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTamanhoFonte("text-xs")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-xs
          </button>
          <button
            onClick={() => setTamanhoFonte("text-sm")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-sm
          </button>
          <button
            onClick={() => setTamanhoFonte("text-base")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-base
          </button>
          <button
            onClick={() => setTamanhoFonte("text-lg")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-lg
          </button>
          <button
            onClick={() => setTamanhoFonte("text-xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-2xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-2xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-3xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-3xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-4xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-4xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-5xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-5xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-6xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-6xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-7xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-7xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-8xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-8xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-9xl")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-9xl
          </button>
          <button
            onClick={() => setTamanhoFonte("text-[10px]")}
            className="px-3 py-1 bg-sky-500 text-white rounded"
          >
            text-[value]
          </button>
        </div>
        <h3>cores da fonte</h3>
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            onClick={() => setCorFonte("text-black")}
            className="px-3 py-1 bg-black text-white rounded"
          >
            text-black
          </button>
          <button
            onClick={() => setCorFonte("text-red-500")}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            text-red
          </button>
          <button
            onClick={() => setCorFonte("text-orange-500")}
            className="px-3 py-1 bg-orange-500 text-white rounded"
          >
            text-orange
          </button>
          <button
            onClick={() => setCorFonte("text-yellow-500")}
            className="px-3 py-1 bg-yellow-500 text-white rounded"
          >
            text-yellow
          </button>
          <button
            onClick={() => setCorFonte("text-lime-500")}
            className="px-3 py-1 bg-lime-500 text-white rounded"
          >
            text-lime
          </button>
          <button
            onClick={() => setCorFonte("text-green-500")}
            className="px-3 py-1 bg-green-500 text-white rounded"
          >
            text-green
          </button>
          <button
            onClick={() => setCorFonte("text-emerald-500")}
            className="px-3 py-1 bg-emerald-500 text-white rounded"
          >
            text-emerald
          </button>
          <button
            onClick={() => setCorFonte("text-blue-500")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            text-blue
          </button>
          <button
            onClick={() => setCorFonte("text-pink-500")}
            className="px-3 py-1 bg-pink-500 text-white rounded"
          >
            text-pink
          </button>
        </div>
      </div>
    </div>
  );
}

export default Aula01;
