import "./CategoriesFilters.css";

import {
    Search,
    Plus,
    Filter,
} from "lucide-react";

const CategoriesFilters = () => {

    return (

        <div className="categories-filters">

            <div className="filters-left">

                <div className="search-box">

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search categories..."
                    />

                </div>

            </div>

            <div className="filters-right">

                <button className="filter-btn">

                    <Filter size={18} />

                    Filters

                </button>

                <button className="add-btn">

                    <Plus size={18} />

                    Add Category

                </button>

            </div>

        </div>

    )
}

export default CategoriesFilters;