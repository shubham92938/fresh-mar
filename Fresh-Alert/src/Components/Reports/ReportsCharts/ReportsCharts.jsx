import "./ReportsCharts.css";

import {
    Line,
    Doughnut,
    Bar,
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    BarElement,
    Tooltip,
    Legend
);

const ReportsCharts = () => {

    const lineData = {
        labels: [
            "1-5 May",
            "6-10 May",
            "11-15 May",
            "16-20 May",
            "21-25 May",
            "26-31 May",
        ],

        datasets: [
            {
                label: "Expiring Soon",
                data: [32, 38, 28, 36, 32, 41],
                borderColor: "#f97316",
                backgroundColor: "#f97316",
                tension: 0.4,
            },

            {
                label: "Expired",
                data: [5, 7, 6, 6, 6, 10],
                borderColor: "#ef4444",
                backgroundColor: "#ef4444",
                tension: 0.4,
            },

            {
                label: "Saved",
                data: [15, 18, 13, 18, 16, 24],
                borderColor: "#16a34a",
                backgroundColor: "#16a34a",
                tension: 0.4,
            },
        ],
    };

    const doughnutData = {
        labels: [
            "Dairy",
            "Fruits",
            "Bakery",
            "Beverages",
            "Others",
        ],

        datasets: [
            {
                data: [40, 32, 24, 16, 13],

                backgroundColor: [
                    "#2563eb",
                    "#16a34a",
                    "#f97316",
                    "#7c3aed",
                    "#9ca3af",
                ],

                borderWidth: 0,
            },
        ],
    };

    const barData = {
        labels: [
            "1-5 May",
            "6-10 May",
            "11-15 May",
            "16-20 May",
            "21-25 May",
            "26-31 May",
        ],

        datasets: [
            {
                label: "Waste",
                data: [500, 450, 300, 620, 590, 900],
                backgroundColor: "#ef4444",
                borderRadius: 6,
            },

            {
                label: "Savings",
                data: [900, 1200, 650, 1150, 980, 1400],
                backgroundColor: "#16a34a",
                borderRadius: 6,
            },
        ],
    };

    return (

        <div className="reports-charts-wrapper">

            <div className="top-grid">

                <div className="chart-card line-card">

                    <div className="card-header">

                        <h3>
                            Expiry Overview
                        </h3>

                    </div>

                    <Line data={lineData} />

                </div>

                <div className="chart-card donut-card">

                    <div className="card-header">

                        <h3>
                            Top Categories by Expiry
                        </h3>

                    </div>

                    <Doughnut data={doughnutData} />

                </div>

            </div>

            <div className="bottom-grid">

                <div className="chart-card waste-card">

                    <div className="card-header">

                        <h3>
                            Waste vs Savings
                        </h3>

                    </div>

                    <Bar data={barData} />

                </div>

            </div>

        </div>

    )
}

export default ReportsCharts;