import "./ReportsTable.css";

import { reportsTableData } from "../../../assets/Data/ReportsData";

const ReportsTable = () => {

    return (

        <div className="reports-table-container">

            <div className="reports-table-header">

                <div>

                    <h2>
                        Inventory Performance
                    </h2>

                    <p>
                        Product category analytics and waste report
                    </p>

                </div>

                <button>
                    Export CSV
                </button>

            </div>

            <table className="reports-table">

                <thead>

                    <tr>

                        <th>Category</th>

                        <th>Total Products</th>

                        <th>Expired</th>

                        <th>Saved</th>

                        <th>Waste %</th>

                        <th>Performance</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        reportsTableData.map((item) => (

                            <tr key={item.id}>

                                <td>

                                    <div className="category-info">

                                        <div className="category-icon">

                                            {item.category.charAt(0)}

                                        </div>

                                        <span>
                                            {item.category}
                                        </span>

                                    </div>

                                </td>

                                <td>
                                    {item.total}
                                </td>

                                <td>
                                    <span className="expired-count">
                                        {item.expired}
                                    </span>
                                </td>

                                <td>
                                    <span className="saved-count">
                                        {item.saved}
                                    </span>
                                </td>

                                <td>

                                    <span className="waste-badge">

                                        {item.waste}

                                    </span>

                                </td>

                                <td>

                                    <div className="performance-bar">

                                        <div
                                            className="performance-fill"
                                            style={{
                                                width:
                                                `${100 - parseInt(item.waste)}%`
                                            }}
                                        >

                                        </div>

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

export default ReportsTable;