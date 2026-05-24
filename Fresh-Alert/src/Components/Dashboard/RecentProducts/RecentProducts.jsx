import React from 'react'
import './RecentProducts.css'
import { ChevronRight } from 'lucide-react'
import { recentProducts } from '../../../assets/Data/Data'

const getStatusClass = (status) => {
    if (status === 'Active') return 'status status--active'
    if (status === 'Expiring') return 'status status--expiring'
    return 'status status--expired'
}

const RecentProducts = () => {
    return (
        <div className='recent-card'>

            {/* Header */}
            <div className='recent-card__header'>
                <h4>Recently Added Products</h4>
                <a href="#">
                    View All
                    <ChevronRight size={15} strokeWidth={2} />
                </a>
            </div>

            {/* Table */}
            <div className='recent-card__table-wrapper'>
                <table className='recent-table'>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Added On</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentProducts.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <div className='product-name-cell'>
                                        <div className='product-emoji'>🛒</div>
                                        <span>{item.name}</span>
                                    </div>
                                </td>
                                <td>{item.category}</td>
                                <td>{item.quantity}</td>
                                <td>{item.addedOn}</td>
                                <td>
                                    <span className={getStatusClass(item.status)}>
                                        {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default RecentProducts