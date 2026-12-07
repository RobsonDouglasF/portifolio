import fotoPerfil from "./assets/Perfil.jpeg";
import { DiReact } from "react-icons/di";
import { BsMortarboardFill } from "react-icons/bs";
import { GrDocumentText } from "react-icons/gr";
import CardSobreMim from "./componentes/CardSobreMim";
import { FaLaptopCode, FaWhatsapp } from "react-icons/fa6";
import { FaTruckFast } from "react-icons/fa6";
import { IoBagCheck } from "react-icons/io5";
import CardHabilidades from "./componentes/CardHabilidades";
import { DiHtml5 } from "react-icons/di";
import { GrAdd } from "react-icons/gr";
import { DiCss3 } from "react-icons/di";
import { BsJavascript } from "react-icons/bs";
import { BsTypescript } from "react-icons/bs";
import { GrNode } from "react-icons/gr";
import { CgDatabase } from "react-icons/cg";
import { FaDatabase } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { SiTailwindcss } from "react-icons/si";
import { BsGithub } from "react-icons/bs";
import CardProjetos from "./componentes/CardProjetos";
import { LuMail } from "react-icons/lu";
import { ImLinkedin2 } from "react-icons/im";
import { projetos } from "./projetos/projetos";
import { useState } from "react";
import Modal from "./componentes/ModalProjeto";

function App() {
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);

  return (
    <div className="bg-white text-gray-900 ">
      <header className="sticky top-0 z-40 bg-white flex px-20 py-3 items-center border-b border-b-gray-100 gap-5 shadow-2xl">
        <div className="flex flex-1 gap-2 ">
          <div className="flex items-center bg-blue-500 p-2 rounded-md text-white text-sm font-semibold">
            RD
          </div>
          <div className="flex flex-col">
            <h2 className=" text-sm font-bold ">Robson Douglas</h2>
            <p className="text-gray-500 text-xs">Fullstack em formação</p>
          </div>
        </div>
        <div className="flex justify-between  gap-10 text-xs font-bold text-gray-400">
          <a
            href="#inicio"
            className="cursor-pointer  hover:text-blue-400 hover:border-b-blue-400 hover:border-b"
          >
            Inicio
          </a>
          <a
            href="#sobre"
            className="cursor-pointer  hover:text-blue-400 hover:border-b-blue-400 hover:border-b"
          >
            Sobre
          </a>
          <a
            href="#habilidades"
            className="cursor-pointer  hover:text-blue-400 hover:border-b-blue-400 hover:border-b"
          >
            Habilidades
          </a>
          <a
            href="#projetos"
            className="cursor-pointer  hover:text-blue-400 hover:border-b-blue-400 hover:border-b"
          >
            Projetos
          </a>
          <a
            href="#contatos"
            className="cursor-pointer  hover:text-blue-400 hover:border-b-blue-400 hover:border-b"
          >
            Contato
          </a>
        </div>
        <div className="border border-gray-300 py-1 px-2 rounded-md text-xs font-semibold shadow cursor-pointer hover:border-gray-500">
          <a
            href="./public/Curriculo2026.pdf"
            download="./public/Curriculo2026.pdf"
            className="flex items-center gap-1 cursor-pointer"
          >
            <GrDocumentText />
            Baixar CV
          </a>
        </div>
      </header>
      <section id="inicio" className=" py-10 px-20 shadow ">
        <div className="flex flex-col gap-5 ">
          <div className="">
            <h2 className="bg-blue-100 text-blue-600 text-xs font-mediun w-fit px-4 py-1 rounded-xl">
              Aberto a oportunidades
            </h2>
          </div>
          <div className=" flex justify-between">
            <div className=" flex flex-col gap-5 flex-1">
              <div className="flex flex-col gap-5">
                <h1 className="text-7xl font-bold">
                  Olá, eu sou <h1 className="text-cyan-500">Robson Douglas</h1>
                </h1>
                <h3 className="font-semibold text-gray-700 text-2xl">
                  Desenvolvedor Fullstack em Formação
                </h3>
                <p className=" text-gray-400 font-semibold">
                  ADS - FAESA - Backgound em Logistica | Buscando vaga Junior
                  Frontend/Backend
                </p>
                <p className=" text-gray-400 font-semibold text-sm">
                  Finalizando ADS na FAESA e migrando da logistica para a
                  tecnologia <br /> com uma transição planejada. Construo
                  aplicações web com React, <br /> Node.js e APIs RESTful
                </p>
              </div>
              <div className="flex gap-2 text-xs font-bold">
                <a
                  href="#projetos"
                  className="shadow px-6 py-3.5 rounded-lg bg-cyan-500 text-white font-semibold text-[15px] hover:bg-cyan-600"
                >
                  Ver Projetos
                </a>
                <a
                  href="#contatos"
                  className="shadow px-6 py-3.5 rounded-lg bg-white border border-gray-300 text-gray-900 font-semibold text-[15px] hover:border-gray-400"
                >
                  Entrar em contato
                </a>
              </div>
            </div>
            <div className="flex-1 justify-center flex items-center ">
              <div className="flex items-center justify-center bg-cyan-100 rounded-full w-100 h-100 relative shadow">
                <div className="flex absolute bg-white rounded-xl py-2 px-3 items-center gap-2 left-1 top-10 shadow-2xl border border-blue-300">
                  <div className="w-8 h-8 bg-cyan-100 flex items-center justify-center rounded">
                    <BsMortarboardFill color="blue" />
                  </div>
                  <div className="">
                    <h3 className="font-bold text-xs">ADS - FAESA</h3>
                    <p className="text-gray-400 text-xs">Ultimo semestre</p>
                  </div>
                </div>
                <div className="flex absolute bg-white rounded-xl py-2 px-3 items-center gap-2 right-1 bottom-10 shadow-2xl border border-blue-300">
                  <div className="w-8 h-8 bg-cyan-100 flex items-center justify-center rounded">
                    <DiReact size={20} color="blue" />
                  </div>
                  <div className="">
                    <h3 className="font-bold text-xs">React + Node.js</h3>
                    <p className="text-gray-400 text-xs">Stack principal</p>
                  </div>
                </div>
                <div className="bg-blue-200 border-4 border-white rounded-full w-85 h-85 items-center flex justify-center ">
                  <img
                    src={fotoPerfil}
                    alt="Incluir foto"
                    className="rounded-full w-85 h-85 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between shadow font-bold text-sm border border-gray-300 rounded-sm">
            <div className="border-r flex-1 border-gray-300  p-2 ">
              <h1>2026</h1>
              <p className="text-xs text-gray-400">Conclusão em ADS</p>
            </div>
            <div className="border-r flex-1 border-gray-300  p-2 ">
              <h1>11</h1>
              <p className="text-xs text-gray-400">Tecnologias na stack</p>
            </div>
            <div className="border-r flex-1 border-gray-300  p-2 ">
              <h1>Full Stack</h1>
              <p className="text-xs text-gray-400">Formação B7WEB</p>
            </div>
            <div className=" flex-1   p-2">
              <h1>Serra, ES</h1>
              <p className="text-xs text-gray-400">Remoto ou Presencial</p>
            </div>
          </div>
        </div>
      </section>
      <section id="sobre" className="bg-gray-50 px-20 py-20 flex gap-20 shadow">
        <div className=" flex-1 flex flex-col gap-8">
          <h2 className="text-cyan-500 text-xs font-semibold">SOBRE MIM</h2>
          <h1 className="font-bold text-3xl">
            Experiência em logística, foco em desenvolvimento web
          </h1>
          <p className="text-sm text-gray-500">
            Estou no ultimo semestre de Analise e Desenvolvimento de Sistemas na
            FAESA. Minha transição de carreira foi estruturada a partir de uma
            trajetoria solida em logistica, onde atuei com gestão de equipes e
            processos operacionais.
          </p>
          <p className="text-sm text-gray-500">
            Hoje dedico meu tempo ao desenvolvimento web: crio interfaces em
            React, APIs RESTful com Node.js e Express, e trabalho com banco de
            dados relacionais e nao relacionais.
          </p>
        </div>
        <div className=" flex-1 flex flex-col gap-3">
          <CardSobreMim
            icone={<BsMortarboardFill color="blue" />}
            titulo="Analise e Desenvolvimento de Sistemas"
            subtitulo="FAESA - ultimo semestre, conclusão em 2026"
          />
          <CardSobreMim
            icone={<FaLaptopCode color="blue" />}
            titulo="Formação Full Stack"
            subtitulo="B7WEB - frontend, backend e banco de dados"
          />
          <CardSobreMim
            icone={<FaTruckFast color="blue" />}
            titulo="Supervisor Operacional em Transportes"
            subtitulo="Logistica - liderança, processos e resolução de problemas"
          />
          <CardSobreMim
            icone={<IoBagCheck color="blue" />}
            titulo="Proximo passo"
            subtitulo="Vaga de Desenvolvedor Junior - Frontend ou Backend"
          />
        </div>
      </section>
      <section
        id="habilidades"
        className="flex flex-col items-center p-20 gap-10 shadow "
      >
        <div className="text-center flex flex-col gap-5 max-w-130">
          <h3 className="text-cyan-500 text-xs font-semibold">HABILIDADES</h3>
          <h1 className="font-bold text-3xl">Tecnologias com que trabalho</h1>
          <p className="text-sm text-gray-500">
            Ferramentas que uso nos projetos da faculdade, do curso Full Stack e
            nos estudos pessoais.
          </p>
        </div>
        <div className="grid grid-cols-6 gap-4">
          <CardHabilidades
            icone={<DiHtml5 color="red" />}
            cor="bg-red-50"
            titulo="HTML5"
            subtitulo="Estrutura"
          />
          <CardHabilidades
            icone={<DiCss3 color="blue" />}
            cor="bg-blue-50"
            titulo="CSS3"
            subtitulo="Estilo"
          />
          <CardHabilidades
            icone={<BsJavascript color="pink" />}
            cor="bg-pink-50"
            titulo="JavaScript"
            subtitulo="Linguagem"
          />
          <CardHabilidades
            icone={<BsTypescript color="blue" />}
            cor="bg-blue-50"
            titulo="TypeScript"
            subtitulo="Tipagem"
          />
          <CardHabilidades
            icone={<DiReact size={30} color="cyan" />}
            cor="bg-cyan-50"
            titulo="React"
            subtitulo="Interfaces"
          />
          <CardHabilidades
            icone={<GrNode color="green" />}
            cor="bg-green-50"
            titulo="Node.js"
            subtitulo="Runtime"
          />
          <CardHabilidades
            icone={<CgDatabase color="gray" />}
            cor="bg-gray-50"
            titulo="Express"
            subtitulo="APIs REST"
          />
          <CardHabilidades
            icone={<FaDatabase color="blue" />}
            cor="bg-blue-50"
            titulo="MySQL"
            subtitulo="Relacional"
          />
          <CardHabilidades
            icone={<SiMongodb color="#034F3B" />}
            cor="bg-green-50"
            titulo="MongoDB"
            subtitulo="NoSQL"
          />
          <CardHabilidades
            icone={<SiTailwindcss color="#37BC7D" />}
            cor="bg-green-50"
            titulo="TailwindCSS"
            subtitulo="Utilitarios"
          />
          <CardHabilidades
            icone={<BsGithub color="#FF6467" />}
            cor="bg-red-50"
            titulo="Git/GitHub"
            subtitulo="Versionamento"
          />
          <CardHabilidades
            icone={<GrAdd color="#0eaef8" />}
            cor="bg-cyan-50"
            titulo={
              <span className="text-blue-600">
                Sempre
                <br />
                aprendendo
              </span>
            }
            subtitulo="Proxima tecnologia"
          />
        </div>
      </section>
      <section
        id="projetos"
        className="p-20 shadow bg-gray-50 flex flex-col gap-10"
      >
        <div className="flex justify-between">
          <div className="flex flex-col gap-3">
            <h2 className="text-cyan-500 text-xs font-semibold">PROJETOS</h2>
            <h1 className="font-bold text-3xl">Trabalhos recentes</h1>
            <p className="text-sm text-gray-500">
              Uma seleção de projetos que mostram minha evolução no frontend e
              no backend.
            </p>
          </div>
          <div className="flex items-end">
            <a
              href="https://github.com/robsondouglasf"
              target="_blank"
              className="text-blue-400 text-xs font-semibold cursor-pointer hover:text-blue-600"
            >
              Ver todos no GitHub
            </a>
          </div>
        </div>
        <div className="justify-between flex gap-3">
          {projetos.map((p) => (
            <CardProjetos
              key={p.id}
              click={() => setProjetoSelecionado(p)}
              capa={p.capa}
              titulo={p.titulo}
              descricao={p.descricao}
              tecnologias={p.tecnologias}
              link={p.link}
            />
          ))}
        </div>
      </section>
      <section id="contatos" className="p-20 ">
        <div className="flex bg-cyan-100 p-10 rounded-xl shadow">
          <div className="flex flex-col flex-1 gap-3">
            <h1 className="font-bold text-xl">Vamos trabalhar juntos?</h1>
            <p className="text-gray-500 text-xs">
              {
                <span>
                  Procuro minha primeira vaga como Desenvolvedor Junior. Envie{" "}
                  <br /> uma mensagem - respondo em ate um dia util.
                </span>
              }
            </p>
          </div>
          <div className="flex flex-col flex-1  gap-3 text-gray-500 text-xs items-end">
            <div className="flex items-center gap-2">
              <div>
                <LuMail />
              </div>
              <a
                href="mailto:Robsondouglasf@outlook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Robsondouglasf@outlook.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <ImLinkedin2 />
              </div>
              <a
                href="https://linkedin.com/in/robsondouglas"
                target="_blank"
                rel="noopener noreferrer"
              >
                Linkedin.com/in/robsondouglas
              </a>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <BsGithub />
              </div>
              <a
                href="https://github.com/robsondouglasf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Github.com/robsondouglasf
              </a>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <FaWhatsapp />
              </div>
              <a
                href="https://wa.me/55027998007812"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className="px-20 py-5 border border-gray-200 shadow flex justify-between">
        <div className="flex gap-3 text-xs text-gray-400 items-center">
          <div className="bg-blue-400 text-white flex items-center justify-center font-bold rounded-xl w-8 h-8">
            RD
          </div>
          <p>© 2026 Robson Douglas. Todos os direitos reservados</p>
        </div>
        <div className="flex gap-5 items-center">
          <a
            href="mailto:Robsondouglasf@outlook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LuMail />
          </a>
          <a
            href="https://linkedin.com/in/robsondouglas"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ImLinkedin2 />
          </a>
          <a
            href="https://github.com/robsondouglasf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsGithub />
          </a>
        </div>
      </footer>

      {projetoSelecionado && (
        <Modal
          projeto={projetoSelecionado}
          fechar={() => setProjetoSelecionado(null)}
        />
      )}
    </div>
  );
}

export default App;
