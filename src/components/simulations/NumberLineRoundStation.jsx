// src/components/simulations/NumberLineRoundStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { formatNumber } from '../../data/questionBank.js';

const MISSIONS = [
  {
    title: "Mission 1: Rounding UP (≥ 5)",
    desc: "Test 84,650 rounded to the nearest thousand. The hundreds digit is 6 (≥ 5), so launch the coaster over the crest to 85,000!",
    number: 84650,
    place: 1000,
    lower: 84000,
    upper: 85000,
    mid: 84500,
    roundsUp: true,
  },
  {
    title: "Mission 2: Rounding DOWN (< 5)",
    desc: "Test 63,240 rounded to the nearest thousand. The hundreds digit is 2 (< 5), so watch the cart roll back down to 63,000!",
    number: 63240,
    place: 1000,
    lower: 63000,
    upper: 64000,
    mid: 63500,
    roundsUp: false,
  },
  {
    title: "Mission 3: Boundary Crest to 100,000!",
    desc: "Test 99,600 rounded to the nearest thousand. Launch the coaster over the top all the way into 100,000!",
    number: 99600,
    place: 1000,
    lower: 99000,
    upper: 100000,
    mid: 99500,
    roundsUp: true,
  },
];

export default function NumberLineRoundStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [missionIdx, setMissionIdx] = useState(0);
  const [cartState, setCartState] = useState('start'); // 'start' | 'launching' | 'done'
  const [feedback, setFeedback] = useState('');
  const [missionDone, setMissionDone] = useState(false);

  const mission = MISSIONS[missionIdx];

  function launchCart() {
    if (cartState === 'launching' || cartState === 'done') return;
    sounds.streak();
    setCartState('launching');
    setTimeout(() => {
      setCartState('done');
      if (mission.roundsUp) {
        sounds.levelUp();
        setFeedback(`🚀 Coaster crossed the crest (≥ 5)! ${formatNumber(mission.number)} rounds UP to ${formatNumber(mission.upper)}!`);
      } else {
        sounds.wrong();
        setFeedback(`🛑 Cart couldn't cross the crest (< 5)! ${formatNumber(mission.number)} rounds DOWN to ${formatNumber(mission.lower)}!`);
      }
      setMissionDone(true);
    }, 850);
  }

  function nextMission() {
    if (!missionDone) return;
    setFeedback('');
    setMissionDone(false);
    setCartState('start');
    if (missionIdx < MISSIONS.length - 1) {
      setMissionIdx(missionIdx + 1);
    } else {
      sounds.badge();
      onComplete();
    }
  }

  let cartPct = 15;
  if (cartState === 'start') {
    cartPct = mission.roundsUp ? 56 : 38;
  } else if (cartState === 'launching' || cartState === 'done') {
    cartPct = mission.roundsUp ? 92 : 8;
  }

  return (
    <div className="station-box anim-fade-in">
      {/* Header Bar */}
      <div className="station-header-bar">
        <div className="station-badge-tag">
          <span>🎢</span> Lab D · Rounding Coaster & Hill Law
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

      {/* Main Interactive Stage */}
      <div className="station-interactive-board">
        {/* Target Indicator Card */}
        <div className="station-total-row">
          <span className="station-total-label">Number to Round:</span>
          <span className="station-total-num">
            {formatNumber(mission.number)}
          </span>
          <span className="station-target-badge">
            Nearest <strong>1,000</strong>
          </span>
        </div>

        {/* Coaster Hill Visual Stage */}
        <div className="coaster-stage">
          <svg className="coaster-hill-svg" viewBox="0 0 500 130" preserveAspectRatio="none">
            <path
              d="M 20 105 Q 250 20 480 105"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="4"
              strokeDasharray="6 4"
            />
            <line x1="250" y1="30" x2="250" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeDasharray="3 3" />
          </svg>

          {/* Coaster Cart */}
          <div
            className="coaster-cart"
            style={{
              left: `${cartPct}%`,
              top: cartState === 'start' ? '32%' : '65%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            🛒
          </div>

          {/* Markers */}
          <div className="coaster-marker-lower">
            ⬇️ Down: {formatNumber(mission.lower)}
          </div>
          <div className="coaster-marker-crest">
            ⛰️ Crest: {formatNumber(mission.mid)} (≥ 5)
          </div>
          <div className="coaster-marker-upper">
            ⬆️ Up: {formatNumber(mission.upper)}
          </div>
        </div>

        {/* Launch Button */}
        <div className="coaster-launch-wrap">
          <button
            className="btn-primary coaster-launch-btn"
            onClick={launchCart}
            disabled={cartState !== 'start'}
          >
            {cartState === 'start' ? "🎢 Launch Rounding Coaster!" : "Coaster Test Finished"}
          </button>
        </div>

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
            ? (missionIdx < MISSIONS.length - 1 ? "✨ Next Mission →" : "🎉 Complete Station D ✓")
            : `🔒 Launch the coaster above to proceed`}
        </button>
      </div>
    </div>
  );
}
