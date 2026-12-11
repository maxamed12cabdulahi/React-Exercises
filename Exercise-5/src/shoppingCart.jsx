
import { useState } from "react";

const ShoppingCart = () => {
    const [products, setProducts] = useState([]);
    const [productName, setProductName] = useState("");
    const [productPrice, setProductPrice] = useState("");

    const handleAddProduct = () => {
        if (productName.trim() !== "" && productPrice.trim() !== "") {
            const newProduct = {
                id: crypto.randomUUID(),
                name: productName.trim(),
                price: parseFloat(productPrice.trim()),
                quantity: 1
            };
            setProducts([...products, newProduct]);
            setProductName("");
            setProductPrice("");
        }
    };

    const incrementQuantity = (productId) => {
        setProducts(products.map(product => 
            product.id === productId ? { ...product, quantity: product.quantity + 1 } : product
        ));
    }

    const decrementQuantity = (productId) => {
        setProducts(products.map(product => 
            product.id === productId && product.quantity > 1 ? { ...product, quantity: product.quantity - 1 } : product
        ));

        setProducts(updateProducts) 
    }

    const removeProduct = (id) => {
        setProducts(products.filter((product) => product.id !== id));
        setProducts(updateProducts)
    }

    const totalPrice = products.reduce((total, product) => total + product.price * product.quantity, 0);

    return (
        <div>
            <h1>Shopping Cart</h1>
            <div>
                <h2>Add Product</h2>
                <input
                    type="text"
                    value={productName}
                    onChange ={(e)=> setProductName(e.target.value)}
                    placeholder="Product Name"
                />
                <input
                    type="number"
                    main="0"
                    step="0.01"
                    value={productPrice}
                    onChange={(e) => setProductPrice(e.target.value)}
                    placeholder="Product Price"
                />
                <button onClick={handleAddProduct}>Add Product</button>
            </div>

            {products.length > 0 ? (
                <div>
                    <h2>Products In Cart</h2>
                    <ul>
                        {products.map((product) => (
                            <li key={product.id}>
                                <span>{product.name}</span>
                                <span>${product.price.toFixed(2)}</span>
                                <div> 
                                    quantity
                                    <button onClick={() => decrementQuantity(product.id)}>-</button>
                                    product.quantity
                                    <button onClick={() => incrementQuantity(product.id)}>+</button>
                                </div>
                                <button onClick={() => removeProduct(product.id)}>Remove</button>
                            </li>
                        ))}

                    </ul>
                    <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
                </div>

            ) : (
                <p>Your cart is empty.</p>
            )}
        </div>
    );
}

export default ShoppingCart;

