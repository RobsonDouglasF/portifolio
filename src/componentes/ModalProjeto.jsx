import { useState } from "react";
import { BsGithub } from "react-icons/bs";
import { GrFormClose } from "react-icons/gr";
import { SlArrowLeft } from "react-icons/sl";

export default function Modal({ fechar, projeto }) {
  const [imagemAtiva, setImagemAtiva] = useState(0);
  const imagens = projeto.imagens?.length ? projeto.imagens : [projeto.capa];
  const total = imagens.length;

  const anterior = () => setImagemAtiva((i) => (i - 1 + total) % total);
  const proxima = () => setImagemAtiva((i) => (i + 1) % total);

  const listaTecs = [
    ...projeto.tecnologias.frontend,
    ...projeto.tecnologias.backend,
    ...projeto.tecnologias.outros,
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-gray-900/60 flex justify-center items-center p-4"
      onClick={fechar}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-300 shadow-2xl border border-gray-100 p-8 relative flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={fechar}
          className="absolute top-3 right-3 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center z-20 cursor-pointer hover:border-gray-400"
        >
          <GrFormClose size={20} />
        </button>

        <div className="bg-amber-200 max-h-100 relative flex justify-center items-center overflow-hidden">
          <img
            src={imagens[imagemAtiva]}
            alt={projeto.titulo}
            className="h-full object-cover"
          />
          <div className="absolute flex justify-between w-full px-2">
            <button
              onClick={anterior}
              className="cursor-pointer text-green-600"
            >
              <SlArrowLeft size={30} />
            </button>
            <button
              onClick={proxima}
              className="cursor-pointer text-green-600 -scale-x-100"
            >
              <SlArrowLeft size={30} />
            </button>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {listaTecs.map((tec) => (
            <p
              key={tec}
              className="whitespace-nowrap text-xs text-blue-400 font-semibold bg-cyan-50 py-1 px-3 rounded-full"
            >
              {tec}
            </p>
          ))}
        </div>
        <h2 className="font-bold text-2xl">{projeto.titulo}</h2>
        <p className="text-sm text-gray-500">{projeto.descricao}</p>
        <p className="text-sm text-gray-500">{projeto.detalhes}</p>        
        <a
          href={projeto.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold py-2.5 px-5 rounded-lg hover:bg-gray-700 cursor-pointer w-fit"
        >
          <BsGithub />
          Ver no GitHub
        </a>
      </div>
    </div>
  );
}
