import "./ProductStats.css";
import { productStats } from "../../../assets/Data/ProductsData";

const ProductStats = () => {
    return (
        <div className="product-stats">

            {
                productStats.map((item) => (
                    <div className="stats-card" key={item.id}>

                        <h4>{item.title}</h4>

                        <h1>{item.value}</h1>

                    </div>
                ))
            }

        </div>
    )
}

export default ProductStats;