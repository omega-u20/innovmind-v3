import React, { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';

const MicromouseBg = () => {
  const [points, setPoints] = useState([]);

  useEffect(() => {
    const newPoints = [];
    for (let i = 0; i < 50; i++) {
      newPoints.push({
        x: `${Math.random() * 80 + 10}%`,
        y: `${Math.random() * 80 + 10}%`,
      });
    }
    setPoints(newPoints);
  }, []);

  // Helper to generate trailing particles indicating glowing exhaust
  // This perfectly solves trailing on corners so it doesn't swoop around incorrectly like a stick.
  // Negative animation delays ensure the particles are always precisely behind the mouse temporally.
  const renderTrails = (count, duration, className, color) => {
    return Array.from({ length: count }).map((_, j) => {
      const timeBehind = (j + 1) * 0.05;
      const delay = -(duration - timeBehind);
      const opacity = Math.max(0, 0.4 - (j * 0.025));
      const size = Math.max(2, 6 - (j * 0.3));
      return (
        <div
          key={`${className}-${j}`}
          className={className}
          style={{
            animationDelay: `${delay}s`,
            opacity: opacity,
            width: `${size}px`,
            height: `${size}px`,
            marginTop: `-${size / 2}px`,
            marginLeft: `-${size / 2}px`,
            background: color,
            boxShadow: `0 0 8px ${color}`
          }}
        />
      );
    });
  };

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: -3, pointerEvents: 'none', overflow: 'hidden' }}>

      {/* Background maze nodes */}
      {points.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', left: p.x, top: p.y, width: '3px', height: '3px',
          background: 'rgba(142,22,45,0.08)', borderRadius: '50%'
        }} />
      ))}

      {/* Micromouse 1 */}
      {renderTrails(15, 20, "mouse-particle mouse-1-anim", "var(--accent-1)")}
      <div className="cpu-mouse mouse-1-anim" style={{ animationDelay: '0s' }}>
        <Cpu size={24} color="var(--accent-1)" style={{ filter: 'drop-shadow(0 0 10px var(--accent-1))' }} />
      </div>

      {/* Micromouse 2 */}
      {renderTrails(15, 25, "mouse-particle mouse-2-anim", "var(--accent-2)")}
      <div className="cpu-mouse mouse-2-anim" style={{ animationDelay: '0s' }}>
        <Cpu size={20} color="var(--accent-2)" style={{ filter: 'drop-shadow(0 0 10px var(--accent-2))' }} />
      </div>

      {/* Micromouse 3 */}
      {renderTrails(15, 30, "mouse-particle mouse-3-anim", "var(--accent-3)")}
      <div className="cpu-mouse mouse-3-anim" style={{ animationDelay: '0s' }}>
        <Cpu size={18} color="var(--accent-3)" style={{ filter: 'drop-shadow(0 0 10px var(--accent-3))' }} />
      </div>

      <style>{`
                .cpu-mouse {
                    position: absolute;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 3;
                    margin-top: -12px;
                    margin-left: -12px;
                }

                .mouse-particle {
                    position: absolute;
                    border-radius: 50%;
                    z-index: 2;
                }

                /* ease-in-out gives physical acceleration and braking */
                .mouse-1-anim { animation: run1 20s infinite ease-in-out; }
                .mouse-2-anim { animation: run2 25s infinite ease-in-out; }
                .mouse-3-anim { animation: run3 30s infinite ease-in-out; }
                
                @keyframes run1 {
                    0%   { top: 15%; left: 15%; transform: rotate(0deg); }
                    22%  { top: 15%; left: 85%; transform: rotate(0deg); }
                    25%  { top: 15%; left: 85%; transform: rotate(90deg); }
                    47%  { top: 85%; left: 85%; transform: rotate(90deg); }
                    50%  { top: 85%; left: 85%; transform: rotate(180deg); }
                    72%  { top: 85%; left: 15%; transform: rotate(180deg); }
                    75%  { top: 85%; left: 15%; transform: rotate(270deg); }
                    97%  { top: 15%; left: 15%; transform: rotate(270deg); }
                    100% { top: 15%; left: 15%; transform: rotate(360deg); }
                }

                @keyframes run2 {
                    0%   { top: 80%; left: 80%; transform: rotate(180deg); }
                    21%  { top: 80%; left: 20%; transform: rotate(180deg); }
                    24%  { top: 80%; left: 20%; transform: rotate(270deg); }
                    45%  { top: 20%; left: 20%; transform: rotate(270deg); }
                    48%  { top: 20%; left: 20%; transform: rotate(360deg); }
                    58%  { top: 20%; left: 50%; transform: rotate(360deg); }
                    61%  { top: 20%; left: 50%; transform: rotate(450deg); }
                    71%  { top: 50%; left: 50%; transform: rotate(450deg); }
                    74%  { top: 50%; left: 50%; transform: rotate(360deg); }
                    83%  { top: 50%; left: 80%; transform: rotate(360deg); }
                    86%  { top: 50%; left: 80%; transform: rotate(450deg); }
                    97%  { top: 80%; left: 80%; transform: rotate(450deg); }
                    100% { top: 80%; left: 80%; transform: rotate(540deg); }
                }

                @keyframes run3 {
                    0%   { top: 30%; left: 80%; transform: rotate(180deg); }
                    21%  { top: 30%; left: 30%; transform: rotate(180deg); }
                    24%  { top: 30%; left: 30%; transform: rotate(90deg); }
                    36%  { top: 60%; left: 30%; transform: rotate(90deg); }
                    39%  { top: 60%; left: 30%; transform: rotate(0deg); }
                    51%  { top: 60%; left: 50%; transform: rotate(0deg); }
                    54%  { top: 60%; left: 50%; transform: rotate(90deg); }
                    64%  { top: 85%; left: 50%; transform: rotate(90deg); }
                    67%  { top: 85%; left: 50%; transform: rotate(0deg); }
                    79%  { top: 85%; left: 80%; transform: rotate(0deg); }
                    82%  { top: 85%; left: 80%; transform: rotate(-90deg); }
                    97%  { top: 30%; left: 80%; transform: rotate(-90deg); }
                    100% { top: 30%; left: 80%; transform: rotate(-180deg); }
                }
            `}</style>
    </div>
  );
};

export default MicromouseBg;
