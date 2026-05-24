import React from 'react'
import './welcomeHeader.css'
const welcomeHeader = () => {
  return (
    <div className='welcome-header'>
        <div>
            <h1>
                Hi, Tanjiro! 👋
            </h1>

            <p>
                Here's what's happening with your
                store today.
            </p>
        </div>
         <button>
            + Add Product
         </button>
    </div>
  )
}

export default welcomeHeader


 