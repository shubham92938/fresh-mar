import React from 'react'
import './ExpireCard.css'
import { ChevronRight } from 'lucide-react';
import {expiringSoon} from '../../../assets/Data/Data'
const ExpireCard = () => {
  return (
    <div className='Main-card'>
        <div id='content'> 
        <h4>Expiring Soon</h4>
        <a href="#">View All   <span id='span'><ChevronRight size={15} strokeWidth={2} /></span></a>
         </div>
        <div id='mainProduct'>
            {expiringSoon.map((item)=>{
                return (
                    <div className='products' key={item.id}>
                         <div className="img-contain">
                           <h1>🍎</h1>
                         </div>
                         <div id='items'>
                            <h5>
                                {item.name}
                            </h5>
                            <h6>
                                {item.expiry}
                            </h6>
                            <h6>
                                {item.unitsLeft}
                            </h6>
                         </div>
                         <div>
                            <div id='expiresIn'>
                                {item.expiresIn}
                            </div>
                         </div>
                    </div>
                )
            })}
             
        </div>
    </div>
  )
}

export default ExpireCard