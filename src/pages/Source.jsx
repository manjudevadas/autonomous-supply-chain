import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import VendorConnector from '../components/source/VendorConnector';
import UnstructuredDataFeed from '../components/source/UnstructuredDataFeed';

const Source = () => {
    return (
        <PageLayout title="Source: Procurement Hub">
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 'var(--spacing-lg)', height: '100%' }}>
                <VendorConnector />
                <UnstructuredDataFeed />
            </div>
        </PageLayout>
    );
};

export default Source;
