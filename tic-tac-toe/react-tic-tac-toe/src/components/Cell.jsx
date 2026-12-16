import React from 'react'

const Cell = ({ cell, id }) => {
   return (
      <div className="squar" id={id}>{id}</div>
   )
}

export default Cell