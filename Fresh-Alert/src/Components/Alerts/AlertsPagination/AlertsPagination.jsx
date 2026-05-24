import "./AlertsPagination.css";

const AlertsPagination = () => {

    return (
        <div className="alerts-pagination">

            <div className="pagination-left">

                <p>
                    Showing 1 to 7 of 52 alerts
                </p>

            </div>

            <div className="pagination-right">

                <select>

                    <option>
                        10 per page
                    </option>

                    <option>
                        20 per page
                    </option>

                </select>

                <div className="pages">

                    <button>{"<"}</button>

                    <button className="active">
                        1
                    </button>

                    <button>2</button>

                    <button>3</button>

                    <button>4</button>

                    <button>{">"}</button>

                </div>

            </div>

        </div>
    )
}

export default AlertsPagination;