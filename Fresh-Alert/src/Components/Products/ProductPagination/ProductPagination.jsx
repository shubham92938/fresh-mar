import "./ProductPagination.css";

const ProductPagination = () => {

    return (
        <div className="product-pagination">

            <button className="pagination-btn">
                Previous
            </button>

            <div className="pagination-numbers">

                <button className="page active">
                    1
                </button>

                <button className="page">
                    2
                </button>

                <button className="page">
                    3
                </button>

            </div>

            <button className="pagination-btn">
                Next
            </button>

        </div>
    )
}

export default ProductPagination;