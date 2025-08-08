import React, { useState } from "react";
import { IoAccessibilitySharp,IoLanguage ,IoSettings,IoLogOut,IoLogoWhatsapp } from "react-icons/io5";
function Aula03() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-slate-800 mb-4">
        trabalando com icones e criando menu sidebar
      </h1>
      <p>
<IoAccessibilitySharp className="inline w-10 h-10"/>
<IoLanguage  className="inline w-10 h-10"/>
<IoSettings  className="inline w-10 h-10"/>
<IoLogOut  className="inline w-10 h-10"/>
<IoLogoWhatsapp  className="inline w-10 h-10"/>
      </p>
    </div>
  );
}

export default Aula03;
