import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import VisualFactory from '../components/make/VisualFactory';

const Make = () => {
    return (
        <PageLayout title="Make: Production Scheduler">
            <VisualFactory />
        </PageLayout>
    );
};

export default Make;
