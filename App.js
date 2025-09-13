import React, { useState } from "react";
import { motion } from "framer-motion";
import "./index.css";

const QUESTIONS = [
  {
    id: 1,
    category: "Materiales",
    question: "Recibiste un lote que se ve humedecido. ¿Qué acción inicial es la más correcta?",
    choices: [
      "Aceptar y producir rápido para cumplir pedidos",
      "Aislar el lote y notificar al control de calidad",
      "Mezclar con lote seco para compensar",
      "Desechar inmediatamente todo el material"
    ],
    answer: 1,
    points: 10
  },
  {
    id: 2,
    category: "Medición",
    question: "Un calibre muestra variaciones entre mediciones. ¿Qué corresponde primero?",
    choices: [
      "Recalibrar inmediatamente sin registrar",
      "Registrar el hallazgo y aislar el instrumento para calibración",
      "Ignorar si la diferencia es pequeña",
      "Pedir a otro operario que mida"
    ],
    answer: 1,
    points: 10
  },
  {
    id: 3,
    category: "Mano de obra",
    question: "Observás que un operario comete el mismo error varias veces. ¿Cuál es la mejor primera acción?",
    choices: [
      "Sancionarlo inmediatamente",
      "Observar y conversar para entender la causa",
      "Reemplazarlo por otro operario",
      "Subir la velocidad de línea para compensar pérdida"
    ],
    answer: 1,
    points: 10
  },
  {
    id: 4,
    category: "Métodos",
    question: "Las instrucciones de trabajo están desactualizadas. ¿Qué deberías hacer?",
    choices: [
      "Continuar trabajando y actualizar después",
      "Notificar a supervisión y actualizar las instrucciones antes de seguir",
      "Pedir a los operarios que improvisen",
      "Eliminar las instrucciones y trabajar por memoria"
    ],
    answer: 1,
    points: 10
  },
  {
    id: 5,
    category: "Maquinaria",
    question: "Detectás ruidos extraños en una máquina crítica. ¿Qué acción inicial es correcta?",
    choices: [
      "Aumentar la velocidad para ver si mejora",
      "Detenerla y revisar mantenimiento preventivo",
      "Ignorar hasta que falle completamente",
      "Pedir a otro operario que la atienda sin registrar"
    ],
    answer: 1,
    points: 10
  }
];

function ProgressBar({ value, max }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="progress">
      <div className="progress-fill" style={{ width: pct + '%' }}>{pct}%</div>
    </div>
  );
}

export default function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState({});
  const [showResult, setShowResult] = useState(false);

  const q = QUESTIONS[index];

  function handleChoice(i) {
    if (answered[q.id]) return;
    const correct = i === q.answer;
    setAnswered((a) => ({ ...a, [q.id]: correct }));
    if (correct) setScore((s) => s + q.points);
    // small delay to show feedback, then next
    setTimeout(() => {
      if (index < QUESTIONS.length - 1) {
        setIndex(index + 1);
      } else {
        setShowResult(true);
      }
    }, 700);
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setAnswered({});
    setShowResult(false);
  }

  // visual pieces unlocked count
  const unlocked = Object.keys(answered).filter(k => answered[k]).length;

  return (
    <div className="app">
      <header className="top">
        <h1>Ishikawa Quiz</h1>
        <div className="sub">Aprendé Ishikawa respondiendo quizzes rápidos</div>
      </header>

      <main className="main">
        {!showResult ? (
          <motion.div key={q.id} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="card">
            <div className="card-head">
              <div className="problem">Problema: Productos con fallas</div>
              <ProgressBar value={Object.keys(answered).length} max={QUESTIONS.length} />
            </div>

            <div className="question">{q.question}</div>
            <div className="choices">
              {q.choices.map((c, i) => {
                const disabled = !!answered[q.id];
                const isCorrect = answered[q.id] && i === q.answer;
                const isWrong = answered[q.id] && i !== q.answer && i === (answered[q.id] === false && i === i);
                return (
                  <button
                    key={i}
                    className={`choice ${disabled ? (i===q.answer ? 'correct' : 'disabled') : ''}`}
                    onClick={() => handleChoice(i)}
                    disabled={disabled}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div className="footer">
              <div className="score">Puntaje: <strong>{score}</strong></div>
              <div className="unlocked">Categorías desbloqueadas: <strong>{unlocked}</strong></div>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className="result-card">
            <h2>¡Resultado!</h2>
            <p>Tu puntaje final: <strong>{score}</strong></p>
            <p>Categorías correctamente resueltas: <strong>{unlocked} / {QUESTIONS.length}</strong></p>
            <div className="fish-wrap">
              <div className="fish">🐟</div>
              <div className="fish-note">Cada 🐟 representa una categoría desbloqueada.</div>
            </div>
            <div className="actions">
              <button className="btn" onClick={restart}>Jugar de nuevo</button>
            </div>
          </motion.div>
        )}
      </main>

      <footer className="foot">
        <div>Diseñado para móvil • Toca las opciones para responder</div>
      </footer>
    </div>
  );
}
