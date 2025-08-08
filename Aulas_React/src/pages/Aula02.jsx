import React, { useState } from "react";
import Botao from "../components/Botao";

function Aula02() {
  const [Corfundo, setCorFundo] = useState("bg-white");
  const [gradiente, setGradiente] = useState("bg-gradient-to-r");
  const [Tamanhofundo, setTamanhoFundo] = useState("");
  const [Posicaofundo, setPosicaoFundo] = useState("");
  const [Repeticaofundo, setRepeticaoFundo] = useState("");
  const [Alinhamentohorizontal, setAlinhamentoHorizontal] = useState("");
  const [Alinhamentovertical, setAlinhamentoVertical] = useState("");

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4 text-slate-800">
        2. Background gradiente e imagens
      </h2>
      <div className="mb-8 p-4 bg-slate-200 rounded">
        <p>Use pg-* para cores solidas </p>
        <div className={`${Corfundo} p-4`}>{Corfundo}</div>
        <h3>cores de fundo</h3>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao funcao={setCorFundo} classe={"bg-white"} />
          <Botao funcao={setCorFundo} classe={"bg-black"} />
          <Botao funcao={setCorFundo} classe={"bg-blue-500"} />
          <Botao funcao={setCorFundo} classe={"bg-red-500"} />
        </div>
        <div className={`${gradiente} p-4`}>{gradiente}</div>
        <h3>gradiente interativo</h3>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao
            funcao={setGradiente}
            classe={"bg-gradient-to-r from-blue-500 to-purple-600"}
          />
          <Botao
            funcao={setGradiente}
            classe={"bg-gradient-to-r from-green-400 to-blue-500"}
          />
          <Botao
            funcao={setGradiente}
            classe={"bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500"}
          />
        </div>
        <h3>imagens de fundo e seus controles</h3>
        <div
          className={`h-80 bg-white bg-[url('https://picsum.photos/150')] ${Tamanhofundo} ${Posicaofundo} ${Repeticaofundo}`}
        ></div>
        <h4>Tamanho</h4>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao funcao={setTamanhoFundo} classe={"bg-cover"} />
          <Botao funcao={setTamanhoFundo} classe={"bg-contain"} />
          <Botao funcao={setTamanhoFundo} classe={"bg-auto"} />
        </div>
        <h4>Posição</h4>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao funcao={setPosicaoFundo} classe={"bg-center"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-right-top"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-left-top"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-bottom"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-right-bottom"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-left-bottom"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-left"} />
          <Botao funcao={setPosicaoFundo} classe={"bg-right"} />
        </div>
        <h4>Repetição</h4>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao funcao={setRepeticaoFundo} classe={"bg-no-repeat"} />
          <Botao funcao={setRepeticaoFundo} classe={"bg-repeat"} />
          <Botao funcao={setRepeticaoFundo} classe={"bg-repeat-x"} />
          <Botao funcao={setRepeticaoFundo} classe={"bg-repeat-y"} />
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-4 text-slate-800">
        3. Layout e espaçamento
      </h2>
      <div className="mb-8 p-4 bg-slate-200 rounded">
        <p>classes para criar layuots flexiveis</p>
        <div
          className={`flex ${Alinhamentohorizontal} ${Alinhamentovertical} bg-white h-50`}
        >
          <div className="bg-blue-500 text-white p-4">Item 1</div>
          <div className="bg-red-500 text-white p-4">Item 2</div>
          <div className="bg-green-500 text-white p-4">Item 3</div>
        </div>
        <h3>Alinhamento horizontal</h3>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao funcao={setAlinhamentoHorizontal} classe={"justify-start"} />
          <Botao funcao={setAlinhamentoHorizontal} classe={"justify-center"} />
          <Botao funcao={setAlinhamentoHorizontal} classe={"justify-end"} />
          <Botao funcao={setAlinhamentoHorizontal} classe={"justify-between"} />
          <Botao funcao={setAlinhamentoHorizontal} classe={"justify-around"} />
          <Botao funcao={setAlinhamentoHorizontal} classe={"justify-evenly"} />
        </div>
        <h3>Alinhamento vertical</h3>
        <div className="flex flex-wrap gap-2 mt-4">
          <Botao funcao={setAlinhamentoVertical} classe={"items-start"} />
          <Botao funcao={setAlinhamentoVertical} classe={"items-center"} />
          <Botao funcao={setAlinhamentoVertical} classe={"items-end"} />
          <Botao funcao={setAlinhamentoVertical} classe={"items-baseline"} />
          <Botao funcao={setAlinhamentoVertical} classe={"items-stretch"} />
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-4 text-slate-800">
        4. Responsividade
      </h2>
      <div className="mb-8 p-4 bg-slate-200 rounded">
        <p className="mb-6">
          Use prefixos como sm:, lg:, xl: para aplicar estilos em diferentes
          tamanhos de Telas. O tailwind é mobile-first
        </p>{" "}
        <div className="flex flex-col md:flex-col gap-4">
          <div className="p-4 bg-violet-300 sm:bg-amber-600 md:bg-yellow-500 lg:bg-black text-white">
            Item 1
          </div>
          <div className="p-4 bg-violet-500 text-white">Item 2</div>
          <div className="p-4 bg-violet-700 text-white">Item 3</div>
        </div>
      </div>
    </div>
  );
}

export default Aula02;
