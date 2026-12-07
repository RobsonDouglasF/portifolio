import p1_1 from '../assets/projetos/projeto1/login.png'
import p1_2 from '../assets/projetos/projeto1/dashboard.png'
import p1_3 from '../assets/projetos/projeto1/debitos.png'
import p1_4 from '../assets/projetos/projeto1/proventos.png'
import p1_5 from '../assets/projetos/projeto1/relatorio.png'
import p1_6 from '../assets/projetos/projeto1/relatorio1.png'

import p3_1 from '../assets/projetos/projeto3/consultar.png'
import p3_2 from '../assets/projetos/projeto3/adicionar.png'
import p3_3 from '../assets/projetos/projeto3/cadastrarcoop.png'
import p3_4 from '../assets/projetos/projeto3/cadastrarepi.png'

import p4_1 from '../assets/projetos/projeto4/github1.png'
import p4_2 from '../assets/projetos/projeto4/login.png'
import p4_3 from '../assets/projetos/projeto4/cadastro1.png'
import p4_4 from '../assets/projetos/projeto4/getcar.png'
import p4_5 from '../assets/projetos/projeto4/protegido.png'
import p4_6 from '../assets/projetos/projeto4/imagem.png'
import p4_7 from '../assets/projetos/projeto4/addfavorito.png'
import p4_8 from '../assets/projetos/projeto4/meufavorito.png'
import p4_9 from '../assets/projetos/projeto4/deploy.png'

export const projetos = [
    
    {
        id: 1,
        titulo: "Controle Financeiro",
        descricao: "Aplicação full stack para organizar receitas e despesas, controlar o saldo mensal e visualizar um resumo financeiro por meio de gráficos.",
        detalhes: "O sistema possui cadastro e login de usuários, com autenticação por token. Depois de entrar, é possível registrar, editar, consultar e excluir subsídios e comprovados. O dashboard apresenta totais do período, compara os dados com o mês anterior e exibe gráficos de proventos, subsídios e despesas por categoria. Os registros são associados ao usuário autenticado.",
        capa: p1_2 ,
        imagens: [p1_1, p1_2, p1_3, p1_4, p1_5, p1_6],
        tecnologias: 
            {
                frontend: ['React', 'Vite', 'TailwindCSS', 'React Router', 'Axios', 'Recharts', 'Lucide React'],
                backend: ['Node.js', 'Express'],
                outros: ['MySQL', 'JWT', 'BCryptjs']
            }
        ,
        link: 'https://github.com/RobsonDouglasF/controle-financeiro'
    },
    {
        id: 2,
        titulo: "Sistema Coop",
        descricao: "Sistema web desenvolvido para praticar JavaScript e Tailwind CSS, inspirado em processos do ambiente de trabalho do autor. Permite cadastrar cooperados e EPIs, registrar retiradas de equipamentos e consultar os registros.",
        detalhes: "Uma interface organiza as funções em áreas de consulta e cadastro. É possível adicionar cooperados com nome, matrícula e função; cadastrar EPIs com valor e tamanho; e registra a retirada de um EPI para um cooperado, informando quantidade e período. O sistema calcula o valor total pela quantidade, sugere o nome do cooperado a partir da matrícula e permite consultar os registros, pesquisar por nome, excluir itens e alterar o status entre “Pago” e “A pagar”.",
        capa: p3_1 ,
        imagens: [p3_1, p3_2, p3_3, p3_4],
        tecnologias: 
            {
                frontend: ['HTML', 'JavaScript', 'TailwindCSS'],
                backend: [],
                outros: []
            }
        ,
        link: 'https://github.com/RobsonDouglasF/SistemaCoop'
    },
    {
        id: 3,
        titulo: "API Carros",
        descricao: "API REST para anúncios de veículos. Permite criar contas e autenticar usuários, gerenciar anúncios de carros, enviar imagens e organizar uma lista de favoritos.",
        detalhes: "A API oferece cadastro e login com senha protegida por hash e autenticação JWT. Os usuários podem listar os anúncios disponíveis e consultar detalhes de um carro. Após entrar, você pode cadastrar anúncios, editar ou remover os próprios veículos, enviar imagens e visualizar seus anúncios e favoritos. As rotas de alteração e gerenciamento exigem autenticação; apenas o dono do anúncio pode editá-lo ou removê-lo.",
        capa: p4_1 ,
        imagens: [p4_1, p4_2, p4_3, p4_4, p4_5, p4_6, p4_7, p4_8, p4_9],
        tecnologias: 
            {
                frontend: [],
                backend: ['Node.js', 'Express'],
                outros: ['MySQL', 'JWT', 'BCryptjs', 'Multer', 'CORS', 'dotenv']
            }
        ,
        link: 'https://github.com/RobsonDouglasF/api-carros'
    }
]