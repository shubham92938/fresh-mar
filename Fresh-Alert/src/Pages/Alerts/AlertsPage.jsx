import "./AlertsPage.css";

import AlertsStats from "../../Components/Alerts/AlertsStats/AlertsStats";
import AlertsTable from "../../Components/Alerts/AlertsTable/AlertsTable";
import AlertsFilters from "../../Components/Alerts/AlertsFilters/AlertsFilters";
import AlertsPagination from "../../Components/Alerts/AlertsPagination/AlertsPagination";

const AlertsPage = () => {

    return (
        <div className="alerts-page">

            <div className="alerts-header">

                <div>
                    <h1>Alerts</h1>

                    <p>
                        Stay on top of expiring and expired items.
                    </p>
                </div>

            </div>

            <AlertsStats />

            <div className="alerts-tabs">

                <button className="tab active">
                    All Alerts
                </button>

                <button className="tab">
                    Expiring Today (12)
                </button>

                <button className="tab">
                    1-3 Days (20)
                </button>

                <button className="tab">
                    4-7 Days (15)
                </button>

                <button className="tab">
                    Expired (5)
                </button>

            </div>

          <AlertsFilters />

<AlertsTable />

<AlertsPagination />
            
            <div className="alert-footer">

                <p>
                    💡 Tip: Enable notifications in settings to get timely alerts on expiry.
                </p>

                <button>
                    Go to Settings
                </button>

            </div>

        </div>
    )
}

export default AlertsPage;