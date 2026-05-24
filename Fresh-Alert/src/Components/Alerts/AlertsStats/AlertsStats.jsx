import "./AlertsStats.css";
import { alertsStats } from "../../../assets/Data/AlertsData";
import React from "react";
const AlertsStats = () => {

    return (
        <div className="alerts-stats">

            {
                alertsStats.map((item) => (

                    <div className={`alerts-card ${item.status}`} key={item.id}>

                        <h4>{item.title}</h4>

                        <h1>{item.value}</h1>

                        <p>{item.subtitle}</p>

                    </div>
                ))
            }

        </div>
    )
}

export default AlertsStats;