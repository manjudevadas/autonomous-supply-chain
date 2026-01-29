import React from 'react';
import PageLayout from '../components/layout/PageLayout';
import MasterLedgerView from '../components/plan/MasterLedgerView';

const Plan = () => {
    return (
        <PageLayout title="Plan: Master Ledger">
            <MasterLedgerView />
        </PageLayout>
    );
};

export default Plan;
