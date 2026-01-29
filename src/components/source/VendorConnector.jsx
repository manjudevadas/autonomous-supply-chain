import React from 'react';

const ConnectorItem = ({ name, type, status, lastSync }) => (
    <div className="glass-panel glass-panel-hover" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}>
        {/* Logo Placeholder */}
        <div style={{
            width: '48px', height: '48px', borderRadius: '8px',
            background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '10px', fontWeight: 700, textAlign: 'center'
        }}>
            {name.substring(0, 3).toUpperCase()}
        </div>

        <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 4px', fontSize: '14px' }}>{name}</h4>
            <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{type} • {lastSync}</div>
        </div>

        <div style={{ textAlign: 'right' }}>
            <div style={{
                display: 'inline-block', padding: '4px 8px', borderRadius: '12px', fontSize: '10px',
                background: status === 'Active' ? 'rgba(0,255,148,0.2)' : 'rgba(255,184,0,0.2)',
                color: status === 'Active' ? 'var(--color-success)' : 'var(--color-warning)'
            }}>
                ● {status}
            </div>
        </div>
    </div>
);

const VendorConnector = () => {
    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-lg)', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ margin: 0 }}>Enterprise Connectors</h3>
                <button style={{ background: 'var(--color-accent-primary)', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>+ Add Source</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <ConnectorItem name="SAP S/4HANA" type="ERP Core" status="Active" lastSync="2 mins ago" />
                <ConnectorItem name="Oracle NetSuite" type="Financials" status="Active" lastSync="5 mins ago" />
                <ConnectorItem name="Salesforce CRM" type="Sales Cloud" status="Active" lastSync="12 mins ago" />
                <ConnectorItem name="Google Ads" type="Marketing" status="Active" lastSync="1 hour ago" />
                <ConnectorItem name="Coupa" type="Procurement" status="Issues" lastSync="4 hours ago" />
            </div>

            <div style={{ marginTop: '24px', padding: '12px', background: 'rgba(112, 0, 255, 0.15)', borderRadius: '8px', border: '1px solid var(--color-accent-secondary)' }}>
                <h5 style={{ margin: '0 0 8px', color: 'var(--color-accent-secondary)' }}>✨ Agent Insight</h5>
                <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.4 }}>
                    Discrepancy detected between <strong>SAP</strong> inventory and <strong>Salesforce</strong> orders for SKU-902. Recommendation: Initiaite cycle count in NA region.
                </p>
            </div>
        </div>
    );
};

export default VendorConnector;
