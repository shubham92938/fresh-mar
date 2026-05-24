import React from 'react'
import './AlertsSummary.css'
import { Clock, CalendarCheck, ChevronRight } from 'lucide-react'
import { alertsSummary } from '../../../assets/Data/Data'
 
const getIcon = (id) => {
    if (id === 4) return CalendarCheck
    return Clock
}

const AlertsSummary = () => {
    return (
        <div className='alert-card'>

            
            <div className='alert-card__header'>
                <h4>Alerts Summary</h4>
                <a href="#">
                    View All
                    <ChevronRight size={15} strokeWidth={2} />
                </a>
            </div>

             
            <div className='alert-card__list'>
                {alertsSummary.map((item) => {
                    const Icon = getIcon(item.id)
                    return (
                        <div className='alert-row' key={item.id}>

                            
                            <div className='alert-row__icon' style={{ background: item.color + '1a' }}>
                                <Icon size={18} color={item.color} strokeWidth={2} />
                            </div>

                             
                            <p className='alert-row__label'>{item.label}</p>

                            
                            <div className='alert-row__right'>
                                <span className='alert-row__count' style={{ color: item.color }}>
                                    {item.count}
                                </span>
                                <ChevronRight size={16} strokeWidth={2} color='#9ca3af' />
                            </div>

                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default AlertsSummary