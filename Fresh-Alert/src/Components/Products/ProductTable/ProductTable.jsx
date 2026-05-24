import "./ProductTable.css";
import { productsTableData } from "../../../assets/Data/ProductsData";
import { MoreHorizontal } from "lucide-react";

const ProductTable = () => {

    return (
        <div className="product-table-container">

            <table className="product-table">

                <thead>
                    <tr>
                        <th>
                            <input type="checkbox" />
                        </th>

                        <th>Product</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Expiry</th>
                        <th>Status</th>
                        <th>Supplier</th>
                        <th>Added</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        productsTableData.map((product) => (

                            <tr key={product.id}>

                                <td>
                                    <input type="checkbox" />
                                </td>

                                <td>
                                    <div className="product-info">

                                        <span className="product-emoji">
                                            {product.emoji}
                                        </span>

                                        <div>
                                            <h4>{product.name}</h4>
                                        </div>

                                    </div>
                                </td>

                                <td>{product.category}</td>

                                <td>{product.quantity}</td>

                                <td>
                                    <div className="expiry-info">
                                        <p>{product.expiryDate}</p>
                                        <span>{product.expiryLabel}</span>
                                    </div>
                                </td>

                                <td>
                                    <span className={`status ${product.status}`}>
                                        {product.status}
                                    </span>
                                </td>

                                <td>{product.supplier}</td>

                                <td>{product.addedOn}</td>

                                <td>
                                    <button className="action-btn">
                                        <MoreHorizontal size={18}/>
                                    </button>
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    )
}

export default ProductTable;