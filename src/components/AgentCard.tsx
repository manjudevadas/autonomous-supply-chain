import { Bot, UserCog, PackageSearch, CircleDollarSign } from 'lucide-react';
import Card from './Card';
import './AgentCard.css';

export type AgentType = 'pi' | 'demand' | 'inventory' | 'finance';

interface AgentCardProps {
  type: AgentType;
  name: string;
  role: string;
  status: 'active' | 'idle' | 'processing';
  activeTasks?: number;
}

const agentConfig = {
  pi: { icon: Bot, color: 'primary' },
  demand: { icon: UserCog, color: 'secondary' },
  inventory: { icon: PackageSearch, color: 'accent' },
  finance: { icon: CircleDollarSign, color: 'warning' },
};

const AgentCard = ({ type, name, role, status, activeTasks = 0 }: AgentCardProps) => {
  const { icon: Icon, color } = agentConfig[type];

  return (
    <Card className="agent-card" interactive glow={color as any}>
      <div className="agent-header">
        <div className={`agent-avatar bg-${color}`}>
          <Icon size={24} />
        </div>
        <div className="agent-status-indicator">
          <span className={`status-dot ${status}`}></span>
          <span className="status-text">{status}</span>
        </div>
      </div>
      
      <div className="agent-info">
        <h3 className="agent-name">{name}</h3>
        <p className="agent-role">{role}</p>
      </div>

      {activeTasks > 0 && (
        <div className="agent-footer">
          <div className="task-badge">
            <span className="task-count">{activeTasks}</span>
            <span className="task-label">Active Tasks</span>
          </div>
        </div>
      )}
    </Card>
  );
};

export default AgentCard;
