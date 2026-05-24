import React from 'react'
import './ExpiryOverview.css'
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from 'chart.js'
import { expiryChartData } from '../../../assets/Data/Data'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const ExpiryOverview = () => {

    const data = {
        labels: expiryChartData.map((item) => item.period),
        datasets: [
            {
                label: 'Expiring',
                data: expiryChartData.map((item) => item.expiring),
                backgroundColor: '#f97316',
                borderRadius: 4,
                borderSkipped: false,
            },
            {
                label: 'Expired',
                data: expiryChartData.map((item) => item.expired),
                backgroundColor: '#ef4444',
                borderRadius: 4,
                borderSkipped: false,
            },
        ],
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 800,
        },
        plugins: {
            legend: {
                display: true,
                position: 'top',
                align: 'end',
                labels: {
                    boxWidth: 10,
                    boxHeight: 10,
                    borderRadius: 5,
                    useBorderRadius: true,
                    font: { size: 12 },
                    color: '#6b7280',
                    padding: 16,
                },
            },
            tooltip: {
                callbacks: {
                    label: (context) => ` ${context.dataset.label}: ${context.parsed.y}`,
                },
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { size: 11 }, color: '#9ca3af' },
            },
            y: {
                beginAtZero: true,
                grid: { color: '#f3f4f6' },
                ticks: {
                    stepSize: 10,
                    font: { size: 11 },
                    color: '#9ca3af',
                },
            },
        },
    }

    return (
        <div className='expiry-overview-card'>

            {/* Header */}
            <div className='expiry-overview__header'>
                <div>
                    <h4>Expiry Overview</h4>
                    <span>(This Month)</span>
                </div>
                <a href="#">View Report</a>
            </div>

            {/* Bar Chart */}
            <div className='expiry-overview__chart'>
                <Bar data={data} options={options} />
            </div>

        </div>
    )
}

export default ExpiryOverview