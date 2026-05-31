export default function Welcome({ onContinue }) {
  return (
    <div className="screen welcome-screen">
      <div className="welcome-deco">🏛️</div>
      <h1 className="welcome-title">
        Hola, <span className="name-highlight">Vera!</span> 👋
      </h1>
      <p className="welcome-subtitle">
        Prepara't per repassar<br />
        <strong>L'Edat Antiga</strong>
      </p>
      <div className="welcome-facts">
        <div className="fact-chip">⚔️ Romans</div>
        <div className="fact-chip">🛡️ Ibers</div>
        <div className="fact-chip">📜 Escriptura</div>
        <div className="fact-chip">🏺 Àmfores</div>
        <div className="fact-chip">🦁 Gladiadors</div>
        <div className="fact-chip">⚡ Júpiter</div>
      </div>
      <p className="welcome-info">
        Tens <strong>55 preguntes</strong> de tipus test i de completar frases,<br />
        totes basades en els teus apunts!
      </p>
      <button className="btn btn-primary btn-big" onClick={onContinue}>
        Comencem! 🚀
      </button>
    </div>
  )
}
