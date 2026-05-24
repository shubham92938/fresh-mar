import "./AlertsTable.css";
import { alertsTableData } from "../../../assets/Data/AlertsData";
import { MoreVertical } from "lucide-react";

const AlertsTable = () => {

    return (
        <div className="alerts-table-container">

            <table className="alerts-table">

                <thead>

                    <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Expiry Date</th>
                        <th>Status</th>
                        <th>Alert</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        alertsTableData.map((item) => (

                            <tr key={item.id}>

                                <td>

                                    <div className="alert-product">

                                        <span className="emoji">
                                            {item.emoji}
                                        </span>

                                        <div>
                                            <h4>{item.product}</h4>
                                            <p>{item.brand}</p>
                                        </div>

                                    </div>

                                </td>

                                <td>{item.category}</td>

                                <td>{item.quantity}</td>

                                <td>
                                    <div>
                                        <p>{item.expiryDate}</p>
                                        <span>{item.expiryLabel}</span>
                                    </div>
                                </td>

                                <td>
                                    <span className={`status ${item.status}`}>
                                        {item.status}
                                    </span>
                                </td>

                                <td>{item.alert}</td>

                                <td>

                                    <div className="table-actions">

                                        <button className="view-btn">
                                            View Product
                                        </button>

                                        <button className="more-btn">
                                            <MoreVertical size={18}/>
                                        </button>

                                    </div>

                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    )
}

export default AlertsTable;