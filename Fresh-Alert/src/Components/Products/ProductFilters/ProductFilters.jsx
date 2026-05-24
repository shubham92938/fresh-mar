import "./ProductFilters.css";
import { Search, Plus, Filter, RefreshCcwIcon } from "lucide-react";

const ProductFilters = () => {
    return (
        <div className="product-filters">

            <div className="filters-left">

                <div className="search-box-product">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search products..."
                    />
                </div>

                <select>
                    <option>All Categories</option>
                    <option>Dairy</option>
                    <option>Bakery</option>
                    <option>Fruits</option>
                </select>

                <select>
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Expired</option>
                    <option>Expiring Soon</option>
                </select>

                <button className="btn"><Filter size={20} />Filter</button>
                t<button className="btn"><RefreshCcwIcon size={20} />Reset</button>

            </div>

            

        </div>
    )
}

export default ProductFilters;