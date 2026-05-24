import React from 'react';
import { ChevronRight } from 'lucide-react';
import { statsData } from '../../../assets/Data/Data';
import './StatsCards.css';

const StatCard = ({ Icon, name, value, subtitle, link, iconBg, iconColor, valueColor, subtitleColor, borderColor }) => {
    return (
        <div className="stat-card" style={{ borderColor }}>
            <div className="stat-card__top">
                <div className="stat-card__icon" style={{ background: iconBg }}>
                    <Icon size={22} color={iconColor} strokeWidth={2} />
                </div>
                <p className="stat-card__name">{name}</p>
            </div>

            <div className="stat-card__value" style={{ color: valueColor }}>
                {value}
            </div>

            <a href={link} className="stat-card__link" style={{ color: subtitleColor }}>
                {subtitle}
                <ChevronRight size={15} strokeWidth={2} />
            </a>
        </div>
    );
};

const StatsCards = () => {
    return (
        <div className="stats-grid">
            {statsData.map((item) => (
                <StatCard key={item.id} {...item} />
            ))}
        </div>
    );
};

export default StatsCards;