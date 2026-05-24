import "./ReportsPage.css";

import ReportsStats from "../../Components/Reports/ReportsStats/ReportsStats";
import ReportsCharts from "../../Components/Reports/ReportsCharts/ReportsCharts";
import ReportsTable from "../../Components/Reports/ReportsTable/ReportsTable";

const ReportsPage = () => {

    return (
        <div className="reports-page">

            <div className="reports-header">

                <div>

                    <h1>
                        Reports & Analytics
                    </h1>

                    <p>
                        Insights about product expiry and inventory trends.
                    </p>

                </div>

                <button>
                    Export Report
                </button>

            </div>

            <ReportsStats />

            <ReportsCharts />
            <ReportsTable/>

        </div>
    )
}

export default ReportsPage;