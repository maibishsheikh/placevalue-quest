// src/features/simulate/simulations/ExpandedFormSentence.jsx
//
// Learning goal: rebuild a number from its expanded form by filling in the
// one missing place-value term, using the extended NumberPad (up to 5 digits).

import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import { sounds } from '../../../utils/audio.js';
import {
  genPlaceValueNumber, digitsOf5, PLACE_VALUES, PLACE_NAMES,
  formatNumber, randInt,
} from '../../../core/questions/questionBank.js';

const ROUNDS = 3;

function genRound() {
  const number = genPlaceValueNumber(1); // friendly: 5 distinct non-zero digits
  const digits = digitsOf5(number);
  const missingIdx = randInt(0, 4);
  const answer = digits[missingIdx] * PLACE_VALUES[missingIdx];
  return { number, digits, missingIdx, answer };
}

export default function ExpandedFormSentence({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [value, setValue]         = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => { setSetup(genRound()); setValue(''); setConfirmed(false); };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const isCorrect = Number(value) === setup.answer;
  const { digits, missingIdx, number } = setup;

  const handleSubmit = () => {
    if (!value || confirmed) return;
    setConfirmed(true);
    if (isCorrect) { sounds.correct(); setScore((s) => s + 1); } else { sounds.wrong(); }
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">Fill in the missing part!</p>

      <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: 8, textAlign: 'center' }}>
        💡 Think: the missing part is in the {PLACE_NAMES[missingIdx]} place.
      </p>

      {/* Expanded-form sentence */}
      <div className="number-sentence" style={{ flexWrap: 'wrap' }}>
        <span className="ns-num">{formatNumber(number)}</span>
        <span className="ns-op">=</span>
        {digits.map((d, i) => (
          <React.Fragment key={i}>
            {i === missingIdx
              ? <span className="ns-blank">{value ? formatNumber(Number(value)) : '?'}</span>
              : <span className="ns-num" style={{ opacity: d === 0 ? 0.35 : 1 }}>{formatNumber(d * PLACE_VALUES[i])}</span>}
            {i < 4 && <span className="ns-op">+</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Number pad (hidden after confirm) — extended to 5 digits for ten-thousands terms */}
      {!confirmed && <NumberPad value={value} onChange={setValue} onSubmit={handleSubmit} maxLength={5} />}

      {/* Action — always at bottom */}
      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleSubmit} disabled={!value} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div style={{
              padding: '8px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! You rebuilt the number!' : `❌ Answer: ${formatNumber(setup.answer)}`}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
