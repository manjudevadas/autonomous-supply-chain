import React from 'react';
import BrainstormCanvas from '../components/ideate/BrainstormCanvas';
import RonCassieAgent from '../components/ideate/RonCassieAgent';

const Ideate = () => {
    return (
        <div style={{ display: 'flex', gap: 'var(--spacing-lg)', height: '100%' }}>
            {/* Main Canvas */}
            <div style={{ flex: 3 }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '18px' }}>Brainstorming Canvas</h3>
                <BrainstormCanvas />
            </div>

            {/* Agent Sidebar */}
            <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '18px' }}>Agent Simulation</h3>
                <RonCassieAgent />
            </div>
        </div>
    );
};

export default Ideate;
