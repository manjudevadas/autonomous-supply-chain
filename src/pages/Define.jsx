import React from 'react';
import ProblemStatementGenerator from '../components/define/ProblemStatementGenerator';
import ViewNavigator from '../components/define/ViewNavigator';

const Define = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', height: '100%' }}>
            {/* Top Section: Define the Problem */}
            <div style={{ flexShrink: 0 }}>
                <ProblemStatementGenerator />
            </div>

            {/* Bottom Section: Validate via Views */}
            <div style={{ flex: 1, minHeight: '0' }}>
                <h3 style={{ margin: '0 0 var(--spacing-md)', fontSize: '18px' }}>Validate Problem Context</h3>
                <ViewNavigator />
            </div>
        </div>
    );
};

export default Define;
