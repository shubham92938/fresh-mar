import "./AlertsFilters.css";
import { Funnel } from "lucide-react";

const AlertsFilters = () => {

    return (
        <div className="alerts-filters">

            <button className="filter-btn">
                <Funnel size={18}/>
                Filter
            </button>

            <select>

                <option>
                    Sort: Expiry Date (Soonest)
                </option>

                <option>
                    Expiry Date (Latest)
                </option>

                <option>
                    Product Name
                </option>

            </select>

        </div>
    )
}

export default AlertsFilters;