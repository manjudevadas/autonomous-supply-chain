import React from 'react';
import TestScripting from '../components/test/TestScripting';
import FeedbackDashboard from '../components/test/FeedbackDashboard';

const Test = () => {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)', height: '100%' }}>
            {/* Left: Test Generation */}
            <div>
                <TestScripting />
            </div>

            {/* Right: Feedback Loop */}
            <div>
                <FeedbackDashboard />
            </div>
        </div>
    );
};

export default Test;
