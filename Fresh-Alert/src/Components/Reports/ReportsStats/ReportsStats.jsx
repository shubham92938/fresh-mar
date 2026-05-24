import "./ReportsStats.css";
import { reportsStats } from "../../../assets/Data/ReportsData";

const ReportsStats = () => {

    return (
        <div className="reports-stats">

            {
                reportsStats.map((item) => (

                    <div className="reports-card" key={item.id}>

                        <h4>{item.title}</h4>

                        <h1>{item.value}</h1>

                    </div>
                ))
            }

        </div>
    )
}

export default ReportsStats;