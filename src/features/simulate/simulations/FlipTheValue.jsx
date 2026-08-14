// src/features/simulate/simulations/FlipTheValue.jsx
//
// Learning goal: see that the SAME digit means different things depending on
// where it sits. Three-phase flow per round:
//   1. KNOW IT   — display the full number with its place value chart
//   2. FIND IT   — "which digit is in the ___ place?" with 4 option buttons
//   3. EXPAND    — reveal the complete expanded-form breakdown

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import PlaceValueChart from '../../../components/PlaceValueChart.jsx';
import { sounds } from '../../../utils/audio.js';
import {
  genPlaceValueNumber, digitsOf5, PLACE_NAMES, PLACE_VALUES,
  formatNumber, randInt, shuffleArray,
} from '../../../core/questions/questionBank.js';

const ROUNDS = 3;

function genRound() {
  const number = genPlaceValueNumber(1);
  const digits = digitsOf5(number);
  const placeIdx = randInt(0, 4);
  const answer = digits[placeIdx];
  const otherDigits = [...new Set(digits.filter((d, i) => i !== placeIdx))];
  const distractors = [...otherDigits];
  while (distractors.length < 3) {
    const d = randInt(0, 9);
    if (d !== answer && !distractors.includes(d)) distractors.push(d);
  }
  const options = shuffleArray([answer, ...distractors.slice(0, 3)]);
  return { number, digits, placeIdx, answer, options };
}

export default function FlipTheValue({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [step, setStep]           = useState('know'); // 'know' | 'find' | 'expand'
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    setSetup(genRound());
    setStep('know');
    setSelected(null);
    setConfirmed(false);
  };

  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = selected === setup.answer;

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
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 10 }}>

      {/* Round header */}
      <div style={{ display: 'flex', justifyContent: 'space-between',
        fontSize: '0.76rem', color: 'var(--color-text-muted)',
        fontFamily: 'var(--font-display)', fontWeight: 700, flexShrink: 0 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score} / {round}</span>
      </div>

      {/* STEP 1: KNOW IT */}
      {step === 'know' && (
        <AnimatePresence mode="wait">
          <motion.div key="know" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
              fontWeight: 700, fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)' }}>
              🦉 First, look closely at this number:
            </div>
            <div style={{
              background: 'linear-gradient(135deg, rgba(74,144,217,0.22), rgba(124,92,191,0.22))',
              border: '2px solid rgba(74,144,217,0.45)',
              borderRadius: 'var(--radius-lg)', padding: '18px 20px', textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: '2.1rem', color: '#fff', letterSpacing: '0.03em' }}>
                {formatNumber(setup.number)}
              </div>
              <div style={{ marginTop: 10 }}>
                <PlaceValueChart digits={setup.digits} highlightIndex={-1} />
              </div>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-md)',
              padding: '10px 14px', fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)',
              fontFamily: 'var(--font-display)', fontWeight: 600, textAlign: 'center',
            }}>
              Every digit lives in its own column — and that column decides its value!
            </div>
            <Button variant="primary" size="sm" onClick={() => setStep('find')} style={{ width: '100%' }}>
              Got it! Now flip it 🔁
            </Button>
          </motion.div>
        </AnimatePresence>
      )}

      {/* STEP 2: FIND IT */}
      {step === 'find' && (
        <AnimatePresence mode="wait">
          <motion.div key="find" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

            <div style={{
              background: 'rgba(74,144,217,0.1)', border: '1px solid rgba(74,144,217,0.25)',
              borderRadius: 'var(--radius-md)', padding: '7px 14px',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem',
              color: 'rgba(255,255,255,0.55)', textAlign: 'center',
            }}>
              🔢 You know: {formatNumber(setup.number)}
            </div>

            <div style={{ textAlign: 'center', fontSize: '1.2rem' }}>🔁 Now flip it!</div>

            <div style={{
              background: 'linear-gradient(135deg, rgba(255,138,80,0.18), rgba(255,193,7,0.14))',
              border: '2px solid rgba(255,138,80,0.45)',
              borderRadius: 'var(--radius-lg)', padding: '16px 20px', textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-display)', fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
                🔍 Which Digit?
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', color: '#fff' }}>
                Which digit is in the {PLACE_NAMES[setup.placeIdx]} place?
              </div>
            </div>

            <div className="options-grid">
              {setup.options.map(opt => (
                <button
                  key={opt}
                  className={`option-btn${
                    confirmed
                      ? opt === setup.answer ? ' correct' : opt === selected ? ' wrong' : ' disabled'
                      : selected === opt ? ' selected' : ''
                  }`}
                  onClick={() => { if (!confirmed) setSelected(opt); }}
                  disabled={confirmed}
                >
                  {opt}
                </button>
              ))}
            </div>

            {!confirmed && (
              <Button variant="primary" size="sm" onClick={handleConfirm}
                disabled={!selected} style={{ width: '100%' }}>
                Check ✓
              </Button>
            )}

            {confirmed && (
              <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{
                  padding: '9px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
                  background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
                  border: `1.5px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: '0.88rem', textAlign: 'center',
                }}>
                  {isCorrect
                    ? `🎉 Correct! The digit ${setup.answer} is in the ${PLACE_NAMES[setup.placeIdx]} place.`
                    : `❌ It's ${setup.answer} — check the ${PLACE_NAMES[setup.placeIdx]} column.`}
                </div>
                <Button variant="outline" size="sm" onClick={() => setStep('expand')} style={{ width: '100%' }}>
                  See the full breakdown 🧩
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* STEP 3: EXPAND REVEAL */}
      {step === 'expand' && (
        <AnimatePresence mode="wait">
          <motion.div key="expand" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)',
              fontWeight: 700, fontSize: '0.88rem', color: 'rgba(255,255,255,0.65)' }}>
              🦉 One number → five place values!
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 'var(--radius-md)', padding: '12px 16px',
            }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-display)', fontWeight: 700,
                letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
                🧩 Full Expanded Form
              </div>
              {setup.digits.map((d, i) => (
                d > 0 && (
                  <div key={i} style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: '0.98rem', padding: '4px 0',
                    color: i === setup.placeIdx ? 'var(--gold)' : 'rgba(255,255,255,0.75)',
                    borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span>{PLACE_NAMES[i]}: {d} × {formatNumber(PLACE_VALUES[i])}</span>
                    <span>{formatNumber(d * PLACE_VALUES[i])}</span>
                  </div>
                )
              ))}
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.15)',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem',
                textAlign: 'center', color: 'var(--gold)' }}>
                = {formatNumber(setup.number)}
              </div>
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </motion.div>
        </AnimatePresence>
      )}

    </div>
  );
}
