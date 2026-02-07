import React from 'react'

const Product = ({title,image}) => {
  return (
    <div class="productPage">
      <div>{title}</div>
      <img src={image} alt="hi there image not found!!"/>
    </div>
  )
}

export default Product
