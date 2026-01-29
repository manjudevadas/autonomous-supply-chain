import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import SentimentAnalysis from '../components/support/SentimentAnalysis';

const Support = () => {
    return (
        <PageLayout title="Support: Sentiment & Tickets">
            <SentimentAnalysis />
        </PageLayout>
    );
};

export default Support;
