import "./CategoriesTable.css";

import { categoriesData } from "../../../assets/Data/CategoriesData";

import {
    MoreVertical,
    Pencil,
    Trash2,
} from "lucide-react";

const CategoriesTable = () => {

    return (

        <div className="categories-table-container">

            <table className="categories-table">

                <thead>

                    <tr>

                        <th>
                            Category
                        </th>

                        <th>
                            Total Products
                        </th>

                        <th>
                            Expiring Soon
                        </th>

                        <th>
                            Expired
                        </th>

                        <th>
                            Status
                        </th>

                        <th>
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        categoriesData.map((item) => (

                            <tr key={item.id}>

                                <td>

                                    <div className="category-info">

                                        <div className="category-icon">

                                            {item.emoji}

                                        </div>

                                        <div className="category-details">

                                            <h4>
                                                {item.category}
                                            </h4>

                                            <p>
                                                {item.description}
                                            </p>

                                        </div>

                                    </div>

                                </td>

                                <td>
                                    {item.totalProducts}
                                </td>

                                <td>

                                    <span className="expiring-badge">

                                        {item.expiringSoon}

                                    </span>

                                </td>

                                <td>

                                    <span className="expired-badge">

                                        {item.expired}

                                    </span>

                                </td>

                                <td>

                                    <span className="status-badge">

                                        {item.status}

                                    </span>

                                </td>

                                <td>

                                    <div className="action-buttons">

                                        <button>

                                            <Pencil size={16} />

                                        </button>

                                        <button>

                                            <Trash2 size={16} />

                                        </button>

                                        <button>

                                            <MoreVertical size={16} />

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

export default CategoriesTable;