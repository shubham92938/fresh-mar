import React from 'react'
import './TopCategories.css'
import { PieChart, Pie, Cell, Tooltip } from 'recharts'
import { categoriesData, wasteStats } from '../../../assets/Data/Data'

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className='custom-tooltip'>
                <p className='tooltip-label'>{payload[0].payload.label}</p>
                <p className='tooltip-value'>{payload[0].value}%</p>
            </div>
        )
    }
    return null
}

const TopCategories = () => {
    return (
        <div className='topcategories-card'>
 
            <div className='topcategories__header'>
                <h4>Top Categories by Expiry</h4>
            </div>

            {/* Donut + Legend */}
            <div className='topcategories__chart-row'>

                
                <PieChart width={170} height={160} style={{overflow:'visible'}}>
                    <Pie
                        data={categoriesData}
                        cx={80}
                        cy={80}
                        innerRadius={35}
                        outerRadius={70}
                        dataKey="percentage"
                        strokeWidth={2}
                        isAnimationActive={true}
                        animationBegin={0}
                        animationDuration={800}
                        hoverOffset= {4}
                    >
                        {categoriesData.map((entry) => (
                            <Cell key={entry.id} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                </PieChart>

                
                <div className='topcategories__legend'>
                    {categoriesData.map((item) => (
                        <div className='legend-item' key={item.id}>
                            <span className='legend-dot' style={{ background: item.color }}></span>
                            <span className='legend-label'>{item.label}</span>
                            <span className='legend-percent'>{item.percentage}%</span>
                        </div>
                    ))}
                </div>

            </div>

            {/* Waste + Saved boxes */}
            <div className='topcategories__stats'>

                <div className='stat-box stat-box--waste'>
                    <p className='stat-box__title'>Total Waste (Est.)</p>
                    <p className='stat-box__value stat-box__value--waste'>{wasteStats.totalWaste}</p>
                </div>

                <div className='stat-box stat-box--saved'>
                    <p className='stat-box__title'>Amount Saved (Est.)</p>
                    <p className='stat-box__value stat-box__value--saved'>{wasteStats.amountSaved}</p>
                </div>

            </div>

        </div>
    )
}

export default TopCategories