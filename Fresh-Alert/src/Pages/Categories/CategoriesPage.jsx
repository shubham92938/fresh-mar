import "./CategoriesPage.css";

import CategoriesFilters from "../../Components/Categories/CategoriesFilters/CategoriesFilters";
import CategoriesTable from "../../Components/Categories/CategoriesTable/CategoriesTable";

const CategoriesPage = () => {

    return (

        <div className="categories-page">

            <div className="categories-header">

                <div>

                    <h1>
                        Categories
                    </h1>

                    <p>
                        Organize and manage your inventory categories
                    </p>

                </div>

            </div>

            <CategoriesFilters />

            <CategoriesTable />

            <div className="categories-pagination">

                <p>
                    Showing 1 to 5 of 12 categories
                </p>

                <div className="pagination-buttons">

                    <button>
                        Previous
                    </button>

                    <button className="active">
                        1
                    </button>

                    <button>
                        2
                    </button>

                    <button>
                        3
                    </button>

                    <button>
                        Next
                    </button>

                </div>

            </div>

        </div>

    )
}

export default CategoriesPage;