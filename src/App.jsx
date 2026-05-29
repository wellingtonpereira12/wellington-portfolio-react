import { useEffect } from 'react';
import './index.css';

function App() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">WP.</div>
          <ul className="nav-links">
            <li><a href="#sobre" onClick={(e) => { e.preventDefault(); scrollToSection('sobre'); }}>Sobre</a></li>
            <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Habilidades</a></li>
            <li><a href="#experiencia" onClick={(e) => { e.preventDefault(); scrollToSection('experiencia'); }}>Experiência</a></li>
            <li><a href="#contato" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }}>Contato</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <section id="hero" className="hero fade-in">
          <div className="hero-content">
            <h1 className="glitch-text">Wellington Pereira</h1>
            <h2 className="gradient-text">Desenvolvedor Full Stack | Node.js • Delphi • PLSQL • React</h2>
            <p className="hero-desc">
              Criando soluções eficientes, escaláveis e aplicativos de alta performance. 
              De Blumenau, Santa Catarina para o mundo. 
            </p>
            <div className="hero-actions">
              <a href="#contato" onClick={(e) => { e.preventDefault(); scrollToSection('contato'); }} className="btn primary-btn">Vamos Conversar</a>
              <a href="https://www.linkedin.com/in/wellington-pereira-9ba108106" target="_blank" rel="noreferrer" className="btn secondary-btn">LinkedIn</a>
            </div>
          </div>
        </section>

        <section id="sobre" className="glass-section fade-in">
          <h3 className="section-title">Sobre Mim</h3>
          <p>
            Minha jornada tecnológica gira em torno do desenvolvimento de aplicativos eficientes. 
            Com uma forte base em desenvolvimento de sistemas (formado pela Estácio), atuo tanto 
            no backend quanto no frontend, entregando soluções completas.
          </p>
          <p>
            Além da minha experiência corporativa, tenho grande paixão por projetos pessoais complexos,
            como o ecossistema <strong>PokeElite</strong>, desenvolvendo o Launcher, Backend e interfaces.
          </p>
        </section>

        <section id="skills" className="skills-section fade-in">
          <h3 className="section-title">Principais Competências</h3>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">⚡</div>
              <h4>Backend & APIs</h4>
              <p>Node.js, TypeScript, JavaScript</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🗄️</div>
              <h4>Banco de Dados</h4>
              <p>Oracle, PL/SQL, PostgreSQL</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🖥️</div>
              <h4>Sistemas Legados & Desktop</h4>
              <p>Delphi (7, XE3, XE6)</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">✨</div>
              <h4>Frontend</h4>
              <p>React</p>
            </div>
          </div>
        </section>

        <section id="experiencia" className="timeline-section fade-in">
          <h3 className="section-title">Experiência Profissional</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <h4>Software Developer</h4>
                <h5>Senior Sistemas</h5>
                <span className="date">Janeiro 2026 - Presente</span>
                <p>Desenvolvimento e manutenção de sistemas corporativos de alto nível.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <h4>Desenvolvedor de Sistemas</h4>
                <h5>Grupo Posthaus</h5>
                <span className="date">Janeiro 2022 - Janeiro 2026</span>
                <p>Atuação em análise e desenvolvimento de sistemas internos.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <h4>Aux. Performance de Processo</h4>
                <h5>Grupo Posthaus</h5>
                <span className="date">Março 2012 - Janeiro 2022</span>
                <p>Auditoria de estoque, análise e contagem de SKUs, otimização de processos.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <h4>Militar</h4>
                <h5>Exército Brasileiro</h5>
                <span className="date">Fevereiro 2014 - Março 2015</span>
                <p>Disciplina, trabalho em equipe e resiliência.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contato" className="contact-section glass-section fade-in">
          <h3 className="section-title">Contato</h3>
          <div className="contact-info">
            <div className="contact-item">
              <span className="icon">📧</span>
              <a href="mailto:wellingtonpereiradeveloper@gmail.com">wellingtonpereiradeveloper@gmail.com</a>
            </div>
            <div className="contact-item">
              <span className="icon">📱</span>
              <span>(47) 9 8486-2476</span>
            </div>
            <div className="contact-item">
              <span className="icon">📍</span>
              <span>Blumenau, Santa Catarina, Brasil</span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Wellington Pereira. Desenvolvido em React.</p>
      </footer>
    </>
  );
}

export default App;
