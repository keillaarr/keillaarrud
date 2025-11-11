import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import keillaFoto from "../assets/keilla.jpg"; // ajuste o caminho se estiver em outra pasta

export default function PortfolioKeilla() {
  const depoimentos = [
    {
      texto:
        "Trabalhar com a Keilla foi uma experiência incrível. Ela entrega resultados rápidos e de qualidade!",
      autor: "João Silva, Cliente",
    },
    {
      texto:
        "Profissional dedicada e extremamente competente. Recomendo sem hesitar!",
      autor: "Maria Oliveira, Cliente",
    },
    {
      texto:
        "Sempre entrega soluções que simplificam o nosso trabalho. Excelente desenvolvedora!",
      autor: "Carlos Pereira, Cliente",
    },
  ];

  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndice((prev) => (prev + 1) % depoimentos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center px-4 md:px-0 max-w-4xl mx-auto space-y-24 min-h-screen py-12 bg-animated">
      {/* Boas-vindas */}
      <section className="mt-20">
        <h1 className="text-5xl font-bold mb-2 text-white hover:text-purple-300 transition-colors">
          Keilla Arruda - Desenvolvedora FullStack
        </h1>
        <p className="text-purple-300 mt-2 italic text-lg">
          “Transformando ideias em soluções simples, funcionais e cheias de propósito.”
        </p>
      </section>

      {/* Foto e Sobre mim */}
      <section
        id="sobre"
        className="bg-[#1C1531] rounded-xl p-8 shadow-md hover:shadow-lg hover:shadow-purple-500/30 transition"
      >
        <div className="flex justify-center mb-6">
          <img
            src={keillaFoto}
            alt="Foto de Keilla Arruda"
            className="w-32 h-32 rounded-full border-4 border-purple-500 shadow-lg animate-pulse"
          />
        </div>
        <h2 className="text-3xl font-semibold mb-6 text-purple-400 hover:text-purple-300 transition-colors">
          Sobre mim
        </h2>

        <div className="text-purple-100 space-y-4 leading-relaxed text-justify">
          <p>
            Olá! 👋 Sou <span className="font-semibold text-white">Keilla Arruda</span>,
            desenvolvedora <span className="font-semibold text-purple-300">Fullstack</span> 
            apaixonada por tecnologia, desafios e por transformar ideias em soluções funcionais e intuitivas.
          </p>

          <p>
            Comecei a trilhar meu caminho na programação há alguns anos, mas foi em
            <span className="font-semibold text-white"> meados de 2022 </span> que mergulhei de vez na área,
            trabalhando com <span className="font-semibold text-purple-300">Java</span> e
            <span className="font-semibold text-purple-300"> Spring Boot</span> — tecnologias que despertaram em mim
            uma verdadeira paixão pelo desenvolvimento backend e pela criação de aplicações robustas e bem estruturadas.
          </p>

          <p>
            Desde então, venho ampliando minha atuação e me aprofundando também no universo
            <span className="font-semibold text-white"> Fullstack</span>, com
            <span className="font-semibold text-purple-300"> React, Node.js, PHP</span> e bancos de dados como
            <span className="font-semibold text-white"> PostgreSQL, Oracle e SQL Server</span>.
          </p>

          <p>
            Acredito que desenvolver vai muito além de programar: é
            <span className="text-purple-300"> entender pessoas, resolver problemas reais e entregar experiências que simplifiquem o dia a dia.</span>
          </p>

          <p>
            Sigo estudando e evoluindo constantemente, buscando unir
            <span className="font-semibold text-white"> técnica, empatia e propósito</span> em cada projeto que construo —
            sempre com o desejo de entregar resultados que superem expectativas.
          </p>
        </div>
      </section>

      <hr className="border-t border-purple-800 opacity-30 w-1/2 mx-auto" />

      {/* Habilidades */}
      <section id="habilidades" className="bg-[#1C1531] rounded-xl p-8 shadow-md hover:shadow-lg hover:shadow-purple-500/30 transition">
        <h2 className="text-3xl font-semibold mb-6 text-purple-400 hover:text-purple-300 transition-colors">
          Habilidades
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-purple-200">
          <p>⚙️ Java (Spring Boot)</p>
          <p>🌐 React</p>
          <p>💾 PostgreSQL / Oracle / SQL Server</p>
          <p>🧠 Node.js</p>
          <p>📜 PHP</p>
          <p>🎨 Tailwind / CSS</p>
        </div>
      </section>

      <hr className="border-t border-purple-800 opacity-30 w-1/2 mx-auto" />

      {/* Trajetória */}
      <section id="trajetoria" className="bg-[#1C1531] rounded-xl p-8 shadow-md hover:shadow-lg hover:shadow-purple-500/30 transition">
        <h2 className="text-3xl font-semibold mb-6 text-purple-400 hover:text-purple-300 transition-colors">
          Minha trajetória
        </h2>
        <ul className="text-purple-200 space-y-3 text-left">
          <li>💻 <strong>2022:</strong> Iniciei com Java + Spring Boot no backend</li>
          <li>⚙️ <strong>2023:</strong> Aprofundei em PHP, React e Node.js</li>
          <li>🚀 <strong>2024–atual:</strong> Atuo como desenvolvedora Fullstack em projetos web e freelas</li>
        </ul>
      </section>

      <hr className="border-t border-purple-800 opacity-30 w-1/2 mx-auto" />

      {/* Projetos */}
      <section id="projetos" className="bg-[#1C1531] rounded-xl p-8 shadow-md hover:shadow-lg hover:shadow-purple-500/30 transition">
        <h2 className="text-3xl font-semibold mb-4 text-purple-400 hover:text-purple-300 transition-colors">
          Projetos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#241A3A] p-4 rounded-lg shadow hover:scale-105 transform transition hover:shadow-purple-500/30">
            <h3 className="text-xl font-bold mb-2 text-white">Projeto 1</h3>
            <p className="text-purple-200">Descrição curta do projeto 1.</p>
          </div>
          <div className="bg-[#241A3A] p-4 rounded-lg shadow hover:scale-105 transform transition hover:shadow-purple-500/30">
            <h3 className="text-xl font-bold mb-2 text-white">Projeto 2</h3>
            <p className="text-purple-200">Descrição curta do projeto 2.</p>
          </div>
        </div>
      </section>

      <hr className="border-t border-purple-800 opacity-30 w-1/2 mx-auto" />

      {/* Depoimentos */}
      <section id="depoimentos" className="bg-[#1C1531] rounded-xl p-8 shadow-md hover:shadow-lg hover:shadow-purple-500/30 transition">
        <h2 className="text-3xl font-semibold mb-6 text-purple-400 hover:text-purple-300 transition-colors">
          Depoimentos
        </h2>
        <div className="bg-[#241A3A] p-6 rounded-xl shadow">
          <p className="text-purple-200 italic">{depoimentos[indice].texto}</p>
          <p className="text-purple-400 mt-2 font-semibold">
            {depoimentos[indice].autor}
          </p>
        </div>
        <div className="flex justify-center mt-4 space-x-2">
          {depoimentos.map((_, i) => (
            <span
              key={i}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                i === indice ? "bg-purple-500" : "bg-purple-700 hover:bg-purple-500"
              }`}
              onClick={() => setIndice(i)}
            ></span>
          ))}
        </div>
      </section>

      <hr className="border-t border-purple-800 opacity-30 w-1/2 mx-auto" />

      {/* Contato */}
      <section id="contato" className="bg-[#1C1531] rounded-xl p-8 shadow-md mb-20 hover:shadow-lg hover:shadow-purple-500/30 transition">
        <h2 className="text-3xl font-semibold mb-4 text-purple-400 hover:text-purple-300 transition-colors">
          Contato
        </h2>
        <p className="text-purple-200 mb-4">
          Entre em contato comigo via email ou conecte-se nas minhas redes:
        </p>
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com/keillaarr" target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-white text-2xl transition">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/keillaarruda/" target="_blank" rel="noopener noreferrer" className="text-purple-500 hover:text-purple-300 text-2xl transition">
            <FaLinkedin />
          </a>
        </div>
        <a href="mailto:keillaarruda.dev@gmail.com" className="inline-block bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-500/30 transition">
          Enviar Email
        </a>
      </section>
    </div>
  );
}
