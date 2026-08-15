// src/components/phases/SimulatePhase.jsx
import React, { useEffect, useRef } from 'react';
import './SimulatePhase.css';
import PlaceValueManipulativesStation from '../simulations/PlaceValueManipulativesStation.jsx';
import PlaceValueShiftStation from '../simulations/PlaceValueShiftStation.jsx';
import ExpandedAccordionStation from '../simulations/ExpandedAccordionStation.jsx';
import NumberLineRoundStation from '../simulations/NumberLineRoundStation.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { simStationIntro } from '../../utils/narration.js';

const STATIONS = [
  { id: 0, label: 'A', name: 'Manipulatives Lab', icon: '🪙', desc: 'Virtual base-10 chips & regrouping' },
  { id: 1, label: 'B', name: '10× Multiplier Gear', icon: '⚡', desc: 'Discover place value shifts' },
  { id: 2, label: 'C', name: 'Number Accordion', icon: '🧩', desc: 'Explode into expanded form' },
  { id: 3, label: 'D', name: 'Rounding Coaster', icon: '🎢', desc: 'Number line hill rounding law' },
];

export default function SimulatePhase({ state, dispatch }) {
  const { narrate, stopAll } = useAudio(state.audioEnabled);
  const prevStation = useRef(-1);

  const s = state.currentSimStation || 0;

  useEffect(() => {
    if (prevStation.current !== s) {
      prevStation.current = s;
      stopAll();
      setTimeout(() => narrate(simStationIntro(s)), 400);
    }
  }, [s, narrate, stopAll]);

  useEffect(() => {
    return () => stopAll();
  }, [stopAll]);

  function handleStationComplete(stationIdx) {
    stopAll();
    dispatch({ type: 'COMPLETE_SIM_STATION', payload: stationIdx });
    if (stationIdx < 3) {
      setTimeout(() => dispatch({ type: 'ADVANCE_SIM_STATION' }), 600);
    } else {
      setTimeout(() => dispatch({ type: 'SET_PHASE', payload: 'play' }), 900);
    }
  }

  function goToPrev() {
    stopAll();
    dispatch({ type: 'PREV_SIM_STATION' });
  }

  function goToNext() {
    stopAll();
    dispatch({ type: 'ADVANCE_SIM_STATION' });
  }

  return (
    <div className="sim-wrap">
      <div className="sim-card glass-card">
        {/* Stations Tab Bar */}
        <div className="sim-tabs" role="tablist">
          {STATIONS.map((st) => (
            <button
              key={st.id}
              role="tab"
              aria-selected={s === st.id}
              className={`sim-tab ${s === st.id ? 'active' : ''} ${state.simStationsComplete[st.id] ? 'done' : ''}`}
              onClick={() => {
                if (st.id > s && !state.simStationsComplete[s]) return;
                stopAll();
                if (st.id > s) {
                  for (let i = 0; i < st.id - s; i++) dispatch({ type: 'ADVANCE_SIM_STATION' });
                } else if (st.id < s) {
                  for (let i = 0; i < s - st.id; i++) dispatch({ type: 'PREV_SIM_STATION' });
                }
              }}
              aria-label={`Station ${st.label}: ${st.name}`}
              disabled={st.id > s && !state.simStationsComplete[s]}
            >
              <span className="tab-icon">{state.simStationsComplete[st.id] ? '✅' : st.icon}</span>
              <span className="tab-name">{st.name}</span>
            </button>
          ))}
        </div>

        {/* Station Content Area — scrolls internally so it can never push the
            footer buttons below the visible screen. */}
        <div className="sim-scroll-body">
          <div className="sim-station-area" role="tabpanel" key={s}>
            {s === 0 && <PlaceValueManipulativesStation onComplete={() => handleStationComplete(0)} audioEnabled={state.audioEnabled} />}
            {s === 1 && <PlaceValueShiftStation onComplete={() => handleStationComplete(1)} audioEnabled={state.audioEnabled} />}
            {s === 2 && <ExpandedAccordionStation onComplete={() => handleStationComplete(2)} audioEnabled={state.audioEnabled} />}
            {s === 3 && <NumberLineRoundStation onComplete={() => handleStationComplete(3)} audioEnabled={state.audioEnabled} />}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="sim-footer">
          <button className="btn-outline" onClick={goToPrev} disabled={s === 0}>
            ← Previous Lab
          </button>
          <div className="sim-progress-dots">
            {STATIONS.map((st) => (
              <span
                key={st.id}
                className={`sim-dot ${s === st.id ? 'active' : ''} ${state.simStationsComplete[st.id] ? 'done' : ''}`}
              />
            ))}
          </div>
          {s < 3 ? (
            <button
              className={state.simStationsComplete[s] ? "btn-primary" : "btn-outline"}
              onClick={goToNext}
              disabled={!state.simStationsComplete[s]}
            >
              Next Lab →
            </button>
          ) : state.simStationsComplete[3] ? (
            <button
              className="btn-primary"
              onClick={() => {
                stopAll();
                dispatch({ type: 'SET_PHASE', payload: 'play' });
              }}
            >
              Start Practicing! 🎮
            </button>
          ) : (
            <button className="btn-outline" disabled>
              Next Lab →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
