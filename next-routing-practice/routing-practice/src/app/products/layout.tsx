import React from 'react'

function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
        <h3>ProductLayout</h3>
    {children}
    </div>
  )
}

export default ProductLayout