// src/components/simulations/ExpandedAccordionStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { formatNumber } from '../../data/questionBank.js';

const MISSIONS = [
  {
    type: 'accordion',
    title: "Mission 1: Explode & Compress",
    desc: "Tap '💥 Explode into Expanded Form' to unfold 58,294 into its 5 place-value parts!",
    number: 58294,
    parts: [50000, 8000, 200, 90, 4],
    goalText: "Tap Explode button below",
  },
  {
    type: 'puzzle',
    title: "Mission 2: Find the Missing Expanded Part",
    desc: "Which card completes the equation: 80,000 + [ ? ] + 300 + 90 + 1 = 85,391?",
    number: 85391,
    equation: "80,000 + [ ? ] + 300 + 90 + 1 = 85,391",
    correct: 5000,
    options: [500, 5000, 50000, 50],
    goalText: "Select the correct missing card",
  },
  {
    type: 'puzzle',
    title: "Mission 3: Zero Placeholder Challenge",
    desc: "In 47,082, there are 0 hundreds. Which card is missing in 40,000 + 7,000 + [ ? ] + 2?",
    number: 47082,
    equation: "40,000 + 7,000 + [ ? ] + 2 = 47,082",
    correct: 80,
    options: [800, 80, 8, 8000],
    goalText: "Select the missing card",
  },
];

export default function ExpandedAccordionStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [missionIdx, setMissionIdx] = useState(0);
  const [isExploded, setIsExploded] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [missionDone, setMissionDone] = useState(false);

  const mission = MISSIONS[missionIdx];

  function handleToggleExplode() {
    sounds.streak();
    const next = !isExploded;
    setIsExploded(next);
    if (next) {
      sounds.correct();
      setFeedback('💥 Super! 58,294 unfolded into 50,000 + 8,000 + 200 + 90 + 4!');
      setMissionDone(true);
    }
  }

  function handleSelectOption(opt) {
    sounds.click();
    setSelectedOpt(opt);
    if (opt === mission.correct) {
      sounds.correct();
      setFeedback(`🎉 Correct! ${formatNumber(opt)} completes the expanded form!`);
      setMissionDone(true);
    } else {
      sounds.wrong();
      setFeedback(`❌ Not quite! Look carefully at which place value column is empty.`);
      setMissionDone(false);
    }
  }

  function nextMission() {
    if (!missionDone) return;
    setFeedback('');
    setMissionDone(false);
    setSelectedOpt(null);
    setIsExploded(false);
    if (missionIdx < MISSIONS.length - 1) {
      setMissionIdx(missionIdx + 1);
    } else {
      sounds.badge();
      onComplete();
    }
  }

  return (
    <div className="station-box anim-fade-in">
      {/* Header Bar */}
      <div className="station-header-bar">
        <div className="station-badge-tag">
          <span>🧩</span> Lab C · Number Accordion & Expanded Form
        </div>
        <div className="station-task-goal">
          {mission.title} ({missionIdx + 1}/{MISSIONS.length})
        </div>
      </div>

      {/* Catchy Mission Description */}
      <div className="station-mission-banner">
        <span className="mission-goal-icon">🎯</span>
        <p className="station-mission-desc">{mission.desc}</p>
      </div>

      {/* Main Interactive Area */}
      <div className="station-interactive-board">
        {mission.type === 'accordion' ? (
          <div className="accordion-interactive-wrap">
            {/* Animated Accordion Row */}
            <div className="accordion-cards-row">
              {!isExploded ? (
                <div className="accordion-card-chip standard-number anim-bounce-in">
                  {formatNumber(mission.number)}
                </div>
              ) : (
                mission.parts.map((p, i) => (
                  <React.Fragment key={i}>
                    <div className="accordion-card-chip exploded anim-slide-up">
                      {formatNumber(p)}
                    </div>
                    {i < mission.parts.length - 1 && (
                      <span className="accordion-plus-sign">+</span>
                    )}
                  </React.Fragment>
                ))
              )}
            </div>

            {/* Toggle Action Button */}
            <button className="btn-primary accordion-toggle-btn" onClick={handleToggleExplode}>
              {isExploded ? "🗜️ Compress / Standard Form" : "💥 Explode into Expanded Form!"}
            </button>
          </div>
        ) : (
          <div className="accordion-interactive-wrap">
            {/* Equation Header */}
            <div className="accordion-equation-card">
              {mission.equation}
            </div>

            {/* Options Chips */}
            <div className="accordion-options-grid">
              {mission.options.map((opt) => {
                const isSelected = selectedOpt === opt;
                const isCorrect = isSelected && opt === mission.correct;
                const isWrong = isSelected && opt !== mission.correct;
                return (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(opt)}
                    className={`accordion-opt-card ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''} ${isSelected ? 'selected' : ''}`}
                  >
                    {formatNumber(opt)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Feedback Display */}
        {feedback && (
          <div className="station-feedback-msg anim-slide-up">
            {feedback}
          </div>
        )}
      </div>

      {/* Action Footer with Activity Lock */}
      <div className="station-footer-action">
        <button
          className={missionDone ? "btn-green station-action-btn anim-bounce-in" : "btn-outline station-action-btn locked"}
          onClick={nextMission}
          disabled={!missionDone}
        >
          {missionDone
            ? (missionIdx < MISSIONS.length - 1 ? "✨ Next Mission →" : "🎉 Complete Station C ✓")
            : `🔒 Solve the mission above to proceed`}
        </button>
      </div>
    </div>
  );
}
