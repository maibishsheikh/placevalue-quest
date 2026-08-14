// src/components/simulations/PlaceValueManipulativesStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { PLACE_NAMES, PLACE_SHORT, PLACE_VALUES, formatNumber } from '../../data/questionBank.js';

const CHIP_COLORS = [
  '#f97316', // TTh: orange
  '#a855f7', // Th: purple
  '#3b82f6', // H: blue
  '#22c55e', // T: green
  '#eab308', // O: yellow
];

const MISSIONS = [
  {
    title: "Mission 1: Build the Target Number (25,314)",
    desc: "Use the (+) and (-) buttons in each column to place chips until your total matches 25,314!",
    target: [2, 5, 3, 1, 4],
    targetNum: 25314,
    startCounts: [0, 0, 0, 0, 0],
    stepTip: "Place: 2 Ten Thousands, 5 Thousands, 3 Hundreds, 1 Ten, 4 Ones",
  },
  {
    title: "Mission 2: Place Value Modifier (+3,000 & +5)",
    desc: "Starting from 13,240, add 3 chips to Thousands (+3,000) and 5 chips to Ones (+5) to build the new number 16,245!",
    target: [1, 6, 2, 4, 5],
    targetNum: 16245,
    startCounts: [1, 3, 2, 4, 0],
    stepTip: "Click (+) 3 times in Thousands column, and (+) 5 times in Ones column!",
  },
  {
    title: "Mission 3: Zero Placeholder Master (50,706)",
    desc: "Build the number Fifty Thousand, Seven Hundred Six (50,706)! Leave columns with 0 place value at 0 chips!",
    target: [5, 0, 7, 0, 6],
    targetNum: 50706,
    startCounts: [0, 0, 0, 0, 0],
    stepTip: "Place: 5 in Ten Thousands (50,000), 7 in Hundreds (700), and 6 in Ones (6)",
  },
];

export default function PlaceValueManipulativesStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [missionIdx, setMissionIdx] = useState(0);
  const [counts, setCounts] = useState(MISSIONS[0].startCounts);
  const [feedback, setFeedback] = useState('');
  const [missionDone, setMissionDone] = useState(false);

  const mission = MISSIONS[missionIdx];
  const currentTotal = counts.reduce((sum, count, i) => sum + count * PLACE_VALUES[i], 0);

  function addChip(colIdx) {
    if (counts[colIdx] >= 9) return;
    sounds.click();
    const next = [...counts];
    next[colIdx] += 1;
    setCounts(next);
    checkSuccess(next, missionIdx);
  }

  function removeChip(colIdx) {
    if (counts[colIdx] <= 0) return;
    sounds.click();
    const next = [...counts];
    next[colIdx] -= 1;
    setCounts(next);
    checkSuccess(next, missionIdx);
  }

  function checkSuccess(curCounts, mIdx) {
    const m = MISSIONS[mIdx];
    if (m.target) {
      const match = m.target.every((val, i) => curCounts[i] === val);
      if (match) {
        sounds.correct();
        setFeedback(
          mIdx === 1
            ? '🎉 Excellent! You added 3 Thousands (+3,000) and 5 Ones (+5) to make 16,245!'
            : mIdx === 2
            ? '🎉 Mastered! You correctly built 50,706 with 0 Thousands and 0 Tens!'
            : '🎉 Target number matched perfectly!'
        );
        setMissionDone(true);
      } else {
        setMissionDone(false);
      }
    }
  }

  function nextMission() {
    if (!missionDone) return;
    setFeedback('');
    setMissionDone(false);
    if (missionIdx < MISSIONS.length - 1) {
      const nextIdx = missionIdx + 1;
      setMissionIdx(nextIdx);
      setCounts(MISSIONS[nextIdx].startCounts);
    } else {
      sounds.badge();
      onComplete();
    }
  }

  return (
    <div className="station-box anim-fade-in">
      {/* Header bar */}
      <div className="station-header-bar">
        <div className="station-badge-tag">
          <span>🪙</span> Lab A · Manipulatives & Places
        </div>
        <div className="station-task-goal">
          {mission.title} ({missionIdx + 1}/{MISSIONS.length})
        </div>
      </div>

      {/* Catchy Mission Description & Step Tip */}
      <div className="station-mission-banner">
        <span className="mission-goal-icon">🎯</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <p className="station-mission-desc">{mission.desc}</p>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', color: '#fcd34d' }}>
            💡 Hint: {mission.stepTip}
          </span>
        </div>
      </div>

      {/* Main Interactive Place Value Board */}
      <div className="station-interactive-board">
        {/* Live Total Display */}
        <div className="station-total-row">
          <span className="station-total-label">Current Total:</span>
          <span className="station-total-num">
            {formatNumber(currentTotal)}
          </span>
          <span className="station-target-badge">
            Target Goal: <strong>{formatNumber(mission.targetNum)}</strong>
          </span>
        </div>

        {/* 5 Place Columns */}
        <div className="pv-columns-grid">
          {PLACE_NAMES.map((name, i) => {
            const count = counts[i];
            const targetCount = mission.target[i];
            const isMatch = count === targetCount;

            return (
              <div key={i} className={`pv-column-card ${isMatch ? 'highlighted' : ''}`}>
                <div className="pv-col-header">
                  <span className="pv-col-title">{name}</span>
                  <span className="pv-col-short">{PLACE_SHORT[i]}</span>
                </div>

                {/* Disc stack */}
                <div className="pv-disc-stack">
                  {[...Array(count)].map((_, cIdx) => (
                    <div
                      key={cIdx}
                      className="pv-chip"
                      style={{ background: CHIP_COLORS[i] }}
                      title={`${formatNumber(PLACE_VALUES[i])}`}
                    >
                      {PLACE_SHORT[i]}
                    </div>
                  ))}
                </div>

                {/* Column controls */}
                <div className="pv-col-ctrls-wrap">
                  <span className="pv-col-count-num" style={{ color: isMatch ? '#a7f3d0' : '#fff' }}>
                    {count} {isMatch && '✓'}
                  </span>
                  <div className="pv-col-ctrls">
                    <button
                      className="pv-btn-circle minus"
                      onClick={() => removeChip(i)}
                      disabled={count === 0}
                      aria-label={`Remove ${name} chip`}
                    >
                      -
                    </button>
                    <button
                      className="pv-btn-circle plus"
                      onClick={() => addChip(i)}
                      disabled={count >= 9}
                      aria-label={`Add ${name} chip`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feedback message */}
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
            ? (missionIdx < MISSIONS.length - 1 ? "✨ Next Mission →" : "🎉 Complete Station A ✓")
            : `🔒 Match Target (${formatNumber(mission.targetNum)}) to proceed`}
        </button>
      </div>
    </div>
  );
}
