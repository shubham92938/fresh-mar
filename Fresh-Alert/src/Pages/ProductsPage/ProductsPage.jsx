import "./ProductsPage.css";

import ProductStats from "../../Components/Products/ProductStats/ProductStats";
import ProductFilters from "../../Components/Products/ProductFilters/ProductFilters";
import ProductTable from "../../Components/Products/ProductTable/ProductTable";
import ProductPagination from "../../Components/Products/ProductPagination/ProductPagination";
import {Plus} from "lucide-react"

const ProductsPage = () => {

    return (
        <div className="products-page">

            <div className="products-header">

                <div id="Products_items">
                    <div>
                    <h1>Products</h1>
                    <p>Manage all your inventory products</p></div>
                    <div>
                    <button className="add-product-btn">
                <Plus size={18} />
                Add Product
            </button>
            </div>
             </div>

            </div>

            <ProductStats />

            <ProductFilters />

            <ProductTable />

            <ProductPagination />

        </div>
    )
}

export default ProductsPage;