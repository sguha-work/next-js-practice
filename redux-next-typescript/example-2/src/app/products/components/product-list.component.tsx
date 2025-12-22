"use client"
import { useAppDispatch, useAppSelector } from "@/app/redux/redux.hooks";
import { useEffect } from "react";
import { fetchAllProducts } from "@/app/redux/product/product.thunk";
function ProductListComponent() {
    const dispatch = useAppDispatch()
    const { items, loading, error } = useAppSelector((state) => state.products)

    useEffect(() => {
        dispatch(fetchAllProducts())
    }, [dispatch])

    if (loading) {
        return <div style={{ padding: '20px' }}>Loading...</div>
    }

    if (error) {
        return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>
    }
    return (
        <div><table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                </tr>
            </thead>
            <tbody>
                {items.map((product) => (
                    <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.title}</td>
                        <td>{product.brand}</td>
                        <td>{product.category}</td>
                        <td>${product.price}</td>
                        <td>{product.stock}</td>
                        <td>{product.rating}</td>
                    </tr>
                ))}
            </tbody>
        </table></div>
    )
}

export default ProductListComponent