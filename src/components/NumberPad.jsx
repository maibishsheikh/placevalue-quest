// src/components/NumberPad.jsx
import { useEffect } from 'react';
import { sounds } from '../utils/audio.js';

export default function NumberPad({ value, onChange, onSubmit, maxLength = 3 }) {
  const handleKey = (key) => {
    sounds.click();
    if (key === '⌫') {
      onChange(value.slice(0, -1));
    } else if (key === '✓') {
      if (value) onSubmit();
    } else {
      if (value.length < maxLength) onChange(value + key);
    }
  };

  // Physical keyboard support — digits, Backspace, Enter all work exactly
  // like tapping the on-screen pad.
  useEffect(() => {
    function handlePhysicalKey(e) {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleKey(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKey('⌫');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleKey('✓');
      }
    }
    window.addEventListener('keydown', handlePhysicalKey);
    return () => window.removeEventListener('keydown', handlePhysicalKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, maxLength]);

  const keys = ['1','2','3','4','5','6','7','8','9','⌫','0','✓'];
  const display = value ? Number(value).toLocaleString('en-US') : '?';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, width: '100%', maxWidth: 280 }}>
      <div className="num-display">{display}</div>
      <div className="number-pad">
        {keys.map((k) => (
          <button
            key={k}
            className={`num-key${k === '⌫' ? ' del' : ''}${k === '✓' ? ' submit' : ''}`}
            onClick={() => handleKey(k)}
            aria-label={k === '⌫' ? 'delete' : k === '✓' ? 'submit' : k}
          >
            {k}
          </button>
        ))}
      </div>
      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-body)' }}>
        💡 You can also type on your keyboard
      </div>
    </div>
  );
}
