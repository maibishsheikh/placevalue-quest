// src/components/phases/WonderPhase.jsx
import React, { useEffect } from 'react';
import './WonderPhase.css';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { wonderNarration } from '../../utils/narration.js';

const PARTICLES = ['10,000', '1,000', '100', '10', '1', 'TTh', 'Th', 'H', 'T', 'O', '✨', '⭐', '🎡', '🎟️', '🦉'];

export default function WonderPhase({ state, dispatch }) {
  const { narrate, stopAll } = useAudio(state.audioEnabled);

  useEffect(() => {
    const segs = wonderNarration();
    narrate(segs);
    return () => stopAll();
  }, [narrate, stopAll]);

  function handleInvestigate() {
    stopAll();
    dispatch({ type: 'COMPLETE_PHASE', payload: 'wonder' });
    dispatch({ type: 'SET_PHASE', payload: 'story' });
  }

  return (
    <div className="wonder-wrap">
      {/* Floating particles */}
      <div className="wonder-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="wonder-particle"
            style={{
              left: `${5 + (i * 9.5) % 90}%`,
              top: `${5 + (i * 7.5) % 80}%`,
              animationDelay: `${i * 0.6}s`,
              fontSize: `${1.1 + (i % 3) * 0.35}rem`,
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div className="wonder-content anim-slide-up">
        {/* Main hook card */}
        <div className="wonder-card glass-card">
          <div className="wonder-stadium-icon" aria-hidden="true">🎡</div>
          <h1 className="wonder-title headline">The Big Mystery!</h1>

          <div className="wonder-number-display">
            <span className="wonder-num">
              <strong className="wonder-num-hero">47,382</strong> ➔ <span className="wonder-num-expand">40,000 + 7,000 + 300 + 80 + 2</span>
            </span>
          </div>

          <div className="wonder-question-card">
            <p className="wonder-q">
              If a sunny fun fair welcomes <strong className="wonder-em">47,382 visitors</strong> today…
            </p>
            <p className="wonder-q">
              Which digit tells you there are <span className="wonder-highlight">7 groups of one thousand people</span>, and how does each spot decide a digit's power?
            </p>
          </div>

          {/* Mascot speech */}
          <div className="wonder-mascot-row">
            <Mascot
              mood="curious"
              message="Let's investigate how each spot in a number holds 10 times the value of the spot to its right!"
              size="sm"
            />
          </div>

          {/* Main Call to Action Button - guaranteed visible & prominent */}
          <div className="wonder-cta-row">
            <button
              id="wonder-investigate-btn"
              className="btn-primary wonder-cta-btn"
              onClick={handleInvestigate}
            >
              🔍 Let's Investigate!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
