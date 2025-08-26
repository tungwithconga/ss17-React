import React, { useState } from 'react'

function Exercise02() {
 const [product] = useState({
        id:1,
        name:"Coca Cola",
        price :1000,
        quantity:10
    })
  return (
    <div>
      <h1>Product details</h1>
      <p>Id:{product.id}</p>
      <p>Name:{product.name}</p>
      <p>Price:{product.price}</p>
      <p>Quantity:{product.quantity}</p>
    </div>
  )
}

export default Exercise02
