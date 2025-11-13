import React from 'react';
 import './faculdades.css'
export default function HomePage() {
  return (
    <section
     className="main">
      <section>
        <h1 className="title">FATEC - Itapetininga</h1>
 
        <video
          src="/Videofatec2.mp4"
          className="video"
          controls
          aria-label="Vídeo institucional da FATEC Itapetininga"
        >
          Seu navegador não suporta o elemento de vídeo.
        </video>
 
        <p className="description">
          A FATEC Itapetininga é uma instituição de ensino superior voltada para
          a formação tecnológica e profissional. Oferece cursos voltados ao
          mercado de trabalho, com laboratórios modernos e oportunidades de
          estágio e pesquisa.
        </p>
 
        <h2 className="section-title">📘 Cursos Oferecidos</h2>
 
        <div className="table-wrapper">
          <table className="courses-table">
            <thead>
              <tr>
                <th>Curso</th>
                <th>Período</th>
                <th>Duração</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Agronegócio</td>
                <td>Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Comércio Exterior</td>
                <td>Manhã e Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Análise e Desenvolvimento de Sistemas</td>
                <td>Manhã e Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Gestão da Produção Industrial</td>
                <td>Noite</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Gestão Ambiental</td>
                <td>Manhã</td>
                <td>6 Semestres</td>
              </tr>
              <tr>
                <td>Gestão Empresarial - EAD</td>
                <td>Online</td>
                <td>6 Semestres</td>
              </tr>
            </tbody>
          </table>
        </div>
 
        <a
          href="https://www.fatecitapetininga.edu.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="official-link"
        >
          🌐 Acessar Site Oficial
        </a>
      </section>
    </section>
  );
}
 