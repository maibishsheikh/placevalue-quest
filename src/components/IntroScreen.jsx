// src/components/IntroScreen.jsx
import React from 'react';
import './IntroScreen.css';
import { generateSessionQuestions } from '../utils/shuffle.js';
import questionBank from '../data/questionBank.js';

const JOURNEY = [
  { num: '01', icon: '🔍', label: 'Wonder',   desc: 'The Big Mystery' },
  { num: '02', icon: '📖', label: 'Story',    desc: 'Fair Countdown' },
  { num: '03', icon: '🧪', label: 'Simulate', desc: '4 interactive labs' },
  { num: '04', icon: '🎮', label: 'Practice', desc: '10 worlds & bosses' },
  { num: '05', icon: '📓', label: 'Reflect',  desc: 'Scorecard' },
];

export default function IntroScreen({ state, dispatch }) {
  const hasSaved = state?.phaseComplete && Object.values(state.phaseComplete).some(Boolean);

  function startFresh() {
    dispatch({ type: 'LOAD_QUESTIONS', payload: generateSessionQuestions(questionBank) });
    dispatch({ type: 'SET_PHASE', payload: 'wonder' });
  }

  function resumeSession() {
    dispatch({ type: 'SET_PHASE', payload: state.savedPhase || 'wonder' });
  }

  return (
    <div className="intro-wrap">
      {/* Top Badge */}
      <div className="intro-top-badge">
        ✨ Curriculum · Place Value & Numbers to 100,000 (Grade 5)
      </div>

      {/* Main Title */}
      <h1 className="intro-title">
        <span className="text-orange">Place Value</span> <span className="text-white">Quest</span>
      </h1>
      <h2 className="intro-subtitle">Master Digits, Values, 10× Place Shifts & Rounding</h2>

      {/* Mascot Row */}
      <div className="intro-mascot-row">
        <div className="intro-mascot-circle">🦉</div>
        <div className="intro-speech-bubble">
          Hi! I'm Pip the Owl. Ready to unlock the power of digits & 10× place shifts? 🎡🎟️
        </div>
      </div>

      {/* Primary Action Button (Directly visible in first frame) */}
      <div className="intro-ctas">
        <button className="btn-primary intro-cta-main" onClick={startFresh}>
          🚀 Begin Your Journey!
        </button>
        {hasSaved && (
          <button className="btn-outline" onClick={resumeSession}>
            ↩ Resume Session
          </button>
        )}
      </div>

      {/* Journey Card */}
      <div className="journey-card">
        <div className="journey-card-title">LEARNING JOURNEY · TAP ANY PHASE TO START</div>

        <div className="journey-row-compact">
          {JOURNEY.map((j) => (
            <div
              key={j.num}
              className="journey-step-item-compact"
              onClick={() => dispatch({ type: 'SET_PHASE', payload: j.label.toLowerCase() === 'practice' ? 'play' : j.label.toLowerCase() })}
              role="button"
              tabIndex={0}
              title={`Click to open ${j.label} phase`}
            >
              <span className="journey-icon-circle">{j.icon}</span>
              <div className="journey-text-col">
                <span className="journey-item-title">{j.label}</span>
                <span className="journey-item-desc">{j.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Feature Badges */}
      <div className="intro-bottom-cards">
        <div className="bottom-card">
          <div className="bottom-card-icon" style={{ color: '#ff6b6b' }}>🎯</div>
          <div>100 Questions & Bosses</div>
        </div>
        <div className="bottom-card">
          <div className="bottom-card-icon" style={{ color: '#feca57' }}>⚡</div>
          <div>10× Multiplier Gear</div>
        </div>
        <div className="bottom-card">
          <div className="bottom-card-icon" style={{ color: '#66bb6a' }}>✨</div>
          <div>Badges & XP</div>
        </div>
      </div>
    </div>
  );
}
