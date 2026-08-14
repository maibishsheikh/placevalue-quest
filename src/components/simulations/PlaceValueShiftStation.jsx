// src/components/simulations/PlaceValueShiftStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';
import { PLACE_NAMES, PLACE_SHORT, PLACE_VALUES, formatNumber } from '../../data/questionBank.js';

const MISSIONS = [
  {
    title: "Mission 1: The 10× Step Ladder",
    desc: "Shift the digit 7 all the way to Ten Thousands (70,000) and watch its value multiply by 10× at each step!",
    digit: 7,
    startCol: 4, // Ones
    goalCol: 0, // Ten thousands
    goalText: "Shift to Ten Thousands (70,000)",
  },
  {
    title: "Mission 2: Hundred-Fold Power",
    desc: "Start with 4 in Tens (40). Shift it left to Thousands (4,000) — that's 100× the value!",
    digit: 4,
    startCol: 3, // Tens
    goalCol: 1, // Thousands
    goalText: "Shift to Thousands (4,000)",
  },
  {
    title: "Mission 3: Target Value 90,000",
    desc: "Select digit 9 and shift it until its active worth reaches ninety thousand (90,000)!",
    digit: 9,
    startCol: 4,
    goalVal: 90000,
    goalText: "Reach Value: 90,000",
  },
];

export default function PlaceValueShiftStation({ onComplete, audioEnabled }) {
  const { sounds } = useAudio(audioEnabled);
  const [missionIdx, setMissionIdx] = useState(0);
  const [selectedDigit, setSelectedDigit] = useState(MISSIONS[0].digit);
  const [colIdx, setColIdx] = useState(MISSIONS[0].startCol);
  const [feedback, setFeedback] = useState('');
  const [missionDone, setMissionDone] = useState(false);

  const mission = MISSIONS[missionIdx];
  const activeValue = selectedDigit * PLACE_VALUES[colIdx];
  const multiplierFromOnes = PLACE_VALUES[colIdx];

  function shiftLeft() {
    if (colIdx <= 0) return;
    sounds.levelUp();
    const nextCol = colIdx - 1;
    setColIdx(nextCol);
    setFeedback(`🚀 Shifted LEFT (×10)! ${selectedDigit} × ${formatNumber(PLACE_VALUES[nextCol])} = ${formatNumber(selectedDigit * PLACE_VALUES[nextCol])}`);
    checkGoal(nextCol, selectedDigit, missionIdx);
  }

  function shiftRight() {
    if (colIdx >= 4) return;
    sounds.click();
    const nextCol = colIdx + 1;
    setColIdx(nextCol);
    setFeedback(`Shifted RIGHT (÷10): ${selectedDigit} × ${formatNumber(PLACE_VALUES[nextCol])} = ${formatNumber(selectedDigit * PLACE_VALUES[nextCol])}`);
    checkGoal(nextCol, selectedDigit, missionIdx);
  }

  function checkGoal(curCol, digit, mIdx) {
    const m = MISSIONS[mIdx];
    const curVal = digit * PLACE_VALUES[curCol];
    if (m.goalCol !== undefined && curCol === m.goalCol && digit === m.digit) {
      sounds.correct();
      setFeedback(`🎉 Goal reached! In ${PLACE_NAMES[curCol]}, digit ${digit} is worth ${formatNumber(curVal)}!`);
      setMissionDone(true);
    } else if (m.goalVal !== undefined && curVal === m.goalVal) {
      sounds.correct();
      setFeedback(`🎉 Goal reached! Active worth is ${formatNumber(curVal)}!`);
      setMissionDone(true);
    } else {
      setMissionDone(false);
    }
  }

  function nextMission() {
    if (!missionDone) return;
    setFeedback('');
    setMissionDone(false);
    if (missionIdx < MISSIONS.length - 1) {
      const nextIdx = missionIdx + 1;
      setMissionIdx(nextIdx);
      setSelectedDigit(MISSIONS[nextIdx].digit);
      setColIdx(MISSIONS[nextIdx].startCol);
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
          <span>⚡</span> Lab B · 10× Multiplier Gear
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

      {/* Main Interactive Board */}
      <div className="station-interactive-board">
        {/* Digit Selector */}
        <div className="shifter-digit-picker">
          <span className="shifter-picker-label">Select Digit:</span>
          {[2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
            <button
              key={d}
              className={`shifter-digit-btn ${selectedDigit === d ? 'active' : ''}`}
              onClick={() => {
                sounds.click();
                setSelectedDigit(d);
                checkGoal(colIdx, d, missionIdx);
              }}
            >
              {d}
            </button>
          ))}
          <span className="shifter-goal-badge">
            Goal: <strong>{mission.goalText}</strong>
          </span>
        </div>

        {/* Shifter Track Columns */}
        <div className="shifter-track">
          {PLACE_NAMES.map((name, i) => {
            const isActive = i === colIdx;
            return (
              <div
                key={i}
                className={`shifter-slot ${isActive ? 'active' : ''}`}
                onClick={() => {
                  sounds.click();
                  setColIdx(i);
                  checkGoal(i, selectedDigit, missionIdx);
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="shifter-col-title">
                  {PLACE_SHORT[i]}
                </div>

                {isActive ? (
                  <div className="digit-hero-tile">
                    {selectedDigit}
                  </div>
                ) : (
                  <div className="digit-empty-slot">
                    ·
                  </div>
                )}

                <div className="shifter-value-tag">
                  {isActive ? formatNumber(activeValue) : `×${formatNumber(PLACE_VALUES[i])}`}
                </div>
              </div>
            );
          })}
        </div>

        {/* Multiplier Gear HUD */}
        <div className="shifter-gear-hud">
          <button
            className="btn-primary shifter-nav-btn"
            onClick={shiftLeft}
            disabled={colIdx === 0}
          >
            ← Shift Left (×10)
          </button>

          <div className="shifter-power-info">
            <span className="power-label">Power vs Ones Place:</span>
            <span className="power-value">
              {formatNumber(multiplierFromOnes)}× greater
            </span>
          </div>

          <button
            className="btn-outline shifter-nav-btn"
            onClick={shiftRight}
            disabled={colIdx === 4}
          >
            Shift Right (÷10) →
          </button>
        </div>

        {/* Live Feedback */}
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
            ? (missionIdx < MISSIONS.length - 1 ? "✨ Next Mission →" : "🎉 Complete Station B ✓")
            : `🔒 Complete the shift goal above to proceed`}
        </button>
      </div>
    </div>
  );
}
