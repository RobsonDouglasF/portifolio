import { BsGithub } from "react-icons/bs";
import { TbSquarePlus } from "react-icons/tb";

export default function CardProjetos({
  capa,
  titulo,
  descricao,
  tecnologias,
  click,
  link,
}) {
  const tecnologia = [];
  for (let i = 0; i < 3; i++) {
    tecnologia.push(
      tecnologias.frontend[i],
      tecnologias.backend[i],
      tecnologias.outros[i],
    );
  }
  const principais = tecnologia.filter(Boolean).slice(0, 3);
  return (
    <div className="w-105 h-115 bg-white shadow rounded-lg flex flex-col gap-2 overflow-hidden">
      <div className=" flex-2 cursor-pointer ">
        <img
          onClick={click}
          className="object-cover h-full "
          src={capa}
          alt="foto aqui"
        />
      </div>
      <div className="flex-1 p-5 flex flex-col gap-3">
        <h1 className="font-bold">{titulo}</h1>
        <p className="text-gray-400 text-sm line-clamp-3">{descricao}</p>
        <div className="flex gap-3 text-xs text-blue-400 font-semibold">
          {principais.map((tec) => (
            <p key={tec} className="bg-cyan-50 py-1 px-3 rounded-full">
              {tec}
            </p>
          ))}
        </div>
      </div>
      <div className="flex-1 flex gap-10 items-center px-5">
        <button
          onClick={click}
          className="flex gap-1 items-center text-blue-400 text-xs font-semibold cursor-pointer hover:text-blue-600"
        >
          <TbSquarePlus />
          Ver mais
        </button>
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-1 items-center text-xs cursor-pointer font-semibold text-gray-600 hover:text-gray-400"
          href={link}
        >
          <BsGithub /> Codigo
        </a>
      </div>
    </div>
  );
}
