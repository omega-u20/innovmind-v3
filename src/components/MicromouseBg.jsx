import React from 'react';

const MicromouseBg = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -3, pointerEvents: 'none', overflow: 'hidden' }}>

            {/* Micromouse 1 */}
            <div style={{
                position: 'absolute',
                width: '12px', height: '12px',
                background: 'var(--accent-1)',
                boxShadow: '0 0 15px var(--accent-1), 0 0 30px var(--accent-3)',
                borderRadius: '50%',
                animation: 'mouseRun1 20s infinite linear'
            }} />

            {/* Micromouse 2 */}
            <div style={{
                position: 'absolute',
                width: '8px', height: '8px',
                background: 'var(--accent-2)',
                boxShadow: '0 0 10px var(--accent-2), 0 0 20px var(--accent-1)',
                borderRadius: '50%',
                animation: 'mouseRun2 25s infinite linear reverse'
            }} />

            {/* Micromouse 3 */}
            <div style={{
                position: 'absolute',
                width: '10px', height: '10px',
                background: 'var(--accent-3)',
                boxShadow: '0 0 15px var(--accent-3), 0 0 25px var(--accent-1)',
                borderRadius: '50%',
                animation: 'mouseRun3 30s infinite linear'
            }} />

            <style>{`
        @keyframes mouseRun1 {
          0% { top: 0%; left: 10%; transform: rotate(90deg); }
          10% { top: 20%; left: 10%; transform: rotate(90deg); }
          11% { transform: rotate(0deg); }
          20% { top: 20%; left: 40%; transform: rotate(0deg); }
          21% { transform: rotate(90deg); }
          30% { top: 50%; left: 40%; transform: rotate(90deg); }
          31% { transform: rotate(0deg); }
          40% { top: 50%; left: 80%; transform: rotate(0deg); }
          41% { transform: rotate(90deg); }
          50% { top: 80%; left: 80%; transform: rotate(90deg); }
          51% { transform: rotate(180deg); }
          60% { top: 80%; left: 50%; transform: rotate(180deg); }
          61% { transform: rotate(-90deg); }
          70% { top: 40%; left: 50%; transform: rotate(-90deg); }
          71% { transform: rotate(180deg); }
          80% { top: 40%; left: 20%; transform: rotate(180deg); }
          81% { transform: rotate(-90deg); }
          90% { top: 0%; left: 20%; transform: rotate(-90deg); }
          91% { transform: rotate(180deg); }
          100% { top: 0%; left: 10%; transform: rotate(180deg); }
        }

        @keyframes mouseRun2 {
          0% { top: 80%; left: 90%; }
          15% { top: 80%; left: 60%; }
          30% { top: 20%; left: 60%; }
          45% { top: 20%; left: 30%; }
          60% { top: 90%; left: 30%; }
          75% { top: 90%; left: 10%; }
          90% { top: 10%; left: 10%; }
          100% { top: 80%; left: 90%; }
        }

        @keyframes mouseRun3 {
          0% { top: 50%; left: 0%; }
          12% { top: 50%; left: 30%; }
          25% { top: 20%; left: 30%; }
          37% { top: 20%; left: 80%; }
          50% { top: 60%; left: 80%; }
          62% { top: 60%; left: 50%; }
          75% { top: 90%; left: 50%; }
          87% { top: 90%; left: 0%; }
          100% { top: 50%; left: 0%; }
        }
      `}</style>
        </div>
    );
};

export default MicromouseBg;
