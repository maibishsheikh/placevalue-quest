// src/features/simulate/simulations/PlaceValueBuilder.jsx
//
// Learning goal: physically BUILD a number by placing digits into the
// correct place-value chart columns (Ten Thousands → Ones).
// Students tap a digit tile, then tap the column they think it belongs in;
// once all 5 digits are correctly seated, they answer a quick value question
// about the number they just built.

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';
import {
  genPlaceValueNumber, digitsOf5, PLACE_NAMES, PLACE_VALUES,
  formatNumber, pick, shuffleArray,
} from '../../../core/questions/questionBank.js';

const ROUNDS = 3;

function genRound() {
  const number = genPlaceValueNumber(1); // friendly: 5 distinct non-zero digits
  const digits = digitsOf5(number);
  const tray = shuffleArray(digits.map((d, i) => ({ digit: d, home: i, key: `${d}-${i}` })));
  const askIdx = pick([0, 1, 2, 3, 4]);
  const askDigit = digits[askIdx];
  const correctAnswer = askDigit * PLACE_VALUES[askIdx];
  const distractors = shuffleArray(
    PLACE_VALUES.filter((_, i) => i !== askIdx).map(pv => askDigit * pv)
  ).slice(0, 3);
  const options = shuffleArray([correctAnswer, ...distractors]);
  return { number, digits, tray, askIdx, askDigit, correctAnswer, options };
}

export default function PlaceValueBuilder({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [placed, setPlaced]       = useState([]);
  const [trayItems, setTrayItems] = useState([]);
  const [selectedTile, setSelectedTile] = useState(null);
  const [shakeCol, setShakeCol]   = useState(null);
  const [phase, setPhase]         = useState('building'); // 'building' | 'answering'
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s = genRound();
    setSetup(s);
    setPlaced(Array(5).fill(null));
    setTrayItems(s.tray);
    setSelectedTile(null);
    setShakeCol(null);
    setPhase('building');
    setSelected(null);
    setConfirmed(false);
  };

  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = selected === setup.correctAnswer;

  const handleTileSelect = (tile) => { sounds.click(); setSelectedTile(tile); };

  const handleColumnClick = (colIdx) => {
    if (!selectedTile || placed[colIdx] !== null) return;
    if (selectedTile.home === colIdx) {
      sounds.correct();
      const next = [...placed];
      next[colIdx] = selectedTile.digit;
      setPlaced(next);
      setTrayItems(prev => prev.filter(t => t.key !== selectedTile.key));
      setSelectedTile(null);
      if (next.every(v => v !== null)) {
        setTimeout(() => setPhase('answering'), 500);
      }
    } else {
      sounds.wrong();
      setShakeCol(colIdx);
      setTimeout(() => setShakeCol(null), 400);
    }
  };

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    if (isCorrect) { sounds.correct(); setScore(s => s + 1); } else { sounds.wrong(); }
  };

  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next);
    newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 8 }}>

      {/* Round header */}
      <div style={{ display: 'flex', justifyContent: 'space-between',
        fontSize: '0.76rem', color: 'var(--color-text-muted)',
        fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score} / {round}</span>
      </div>

      {/* Target number to build — always visible during the building phase */}
      {phase === 'building' && (
        <div style={{
          textAlign: 'center', background: 'linear-gradient(135deg, rgba(74,144,217,0.22), rgba(124,92,191,0.22))',
          border: '2px solid rgba(74,144,217,0.45)', borderRadius: 'var(--radius-lg)', padding: '10px 16px',
        }}>
          <div style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-display)',
            fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
            🎯 Build this number
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: '#fff', letterSpacing: '0.03em' }}>
            {formatNumber(setup.number)}
          </div>
        </div>
      )}

      {/* Instruction banner */}
      <div style={{
        background: 'rgba(124,92,191,0.14)', border: '1px solid rgba(124,92,191,0.3)',
        borderRadius: 'var(--radius-md)', padding: '8px 14px',
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem',
        textAlign: 'center',
      }}>
        {phase === 'building'
          ? `Tap a digit below, then tap the column it belongs in!`
          : `✅ Great build! Now answer this:`}
      </div>

      {/* Place value chart columns */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
        {PLACE_NAMES.map((name, i) => (
          <motion.button key={i}
            onClick={() => handleColumnClick(i)}
            animate={shakeCol === i ? { x: [0, -6, 6, -6, 0] } : { x: 0 }}
            transition={{ duration: 0.35 }}
            disabled={phase !== 'building'}
            style={{
              flex: 1, minHeight: 84, borderRadius: 'var(--radius-md)',
              background: placed[i] !== null ? 'rgba(255,193,7,0.16)' : 'rgba(255,255,255,0.04)',
              border: `2px solid ${placed[i] !== null ? 'rgba(255,193,7,0.5)' : 'rgba(255,255,255,0.12)'}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
              cursor: phase === 'building' ? 'pointer' : 'default',
            }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem',
              color: placed[i] !== null ? 'var(--gold)' : 'rgba(255,255,255,0.3)' }}>
              {placed[i] !== null ? placed[i] : '?'}
            </span>
            <span style={{ fontSize: '0.55rem', color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-display)', fontWeight: 700, textAlign: 'center' }}>
              {name}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Digit tray */}
      {phase === 'building' && (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', minHeight: 54 }}>
          <AnimatePresence>
            {trayItems.map(tile => (
              <motion.button key={tile.key}
                initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }}
                onClick={() => handleTileSelect(tile)}
                style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: selectedTile?.key === tile.key ? 'var(--gold)' : 'rgba(74,144,217,0.2)',
                  border: `2px solid ${selectedTile?.key === tile.key ? 'var(--gold)' : 'rgba(74,144,217,0.5)'}`,
                  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem',
                  color: selectedTile?.key === tile.key ? '#1a1a2e' : '#fff',
                }}>
                {tile.digit}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Answering phase */}
      {phase === 'answering' && (
        <>
          <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
            fontWeight: 800, fontSize: '1.3rem', color: 'var(--gold)' }}>
            {formatNumber(setup.number)}
          </div>
          <p style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
            fontWeight: 700, fontSize: '0.86rem', margin: '2px 0' }}>
            What is the value of the digit {setup.askDigit} in the {PLACE_NAMES[setup.askIdx]} place?
          </p>
          {!confirmed && (
            <>
              <div className="options-grid">
                {setup.options.map(opt => (
                  <button key={opt} className={`option-btn${selected === opt ? ' selected' : ''}`}
                    onClick={() => setSelected(opt)}>
                    {formatNumber(opt)}
                  </button>
                ))}
              </div>
              <Button variant="primary" size="sm" onClick={handleConfirm}
                disabled={!selected} style={{ width: '100%' }}>
                Confirm ✓
              </Button>
            </>
          )}
          {confirmed && (
            <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{
                padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
                background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
                border: `1.5px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '0.88rem', textAlign: 'center',
              }}>
                {isCorrect
                  ? `🎉 Yes! ${setup.askDigit} × ${formatNumber(PLACE_VALUES[setup.askIdx])} = ${formatNumber(setup.correctAnswer)}`
                  : `❌ It's ${formatNumber(setup.correctAnswer)} — ${setup.askDigit} sits in the ${PLACE_NAMES[setup.askIdx]} place.`}
              </div>
              <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
                {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
              </Button>
            </motion.div>
          )}
        </>
      )}

    </div>
  );
}
