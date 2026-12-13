import { useState, useEffect } from "react";
import type {Product } from "../pages/_app";
import styles from "../styles/Inventory.module.css";

export default function ProductForm({ onSave, product }: {
    onSave: (product: Product) => void;
    product?: Product;

}) {

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [message, setMessage] = useState("");


    //Display existing product details  when editing
    useEffect(() => {
        if (product) {
            setName(product.name);
            setCategory(product.category);
            setPrice(String(product.price));
            setQuantity(String(product.quantity));
        }
    }, [product]);


    function handleSubmit() {
        
    
    //Valiadate and save the product details
     if (name === "" || category === "" || price === "" || quantity === "") {
        setMessage("Please complete all field");

         } else if (!isFinite(Number(price)) || Number(price) <= 0 || Number(quantity) < 0) {
        setMessage("Please enter a valid price and quantity");
    
    
    } else {
        onSave({
            id: product ? product.id : Date.now(),
            name: name,
            category: category,
            price: Number(price),
            quantity: Number(quantity)

        });

   

        // Clear the form after adding the product
        if (!product) {
            setName("");
            setCategory("");
            setPrice("");
            setQuantity("");
            setMessage("Product added successfully");
        }
    }
}

    return (
        <div>

            <form className={styles.form}
            onSubmit={(event) => {
                event.preventDefault()
                handleSubmit();
                }}>

                <label className="font-bold">Product Name:</label>

                <input
                id="productName"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}/>

                <label>
                    Category:
                    <input type="text"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}/>
                </label>

                <label>
                    Price ($):
                    <input type="text"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}/>
                </label>

                <label>
                    Quantity:
                    <input type="number"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}/>
                </label>

                <button 
                type="submit">

                    {product ? "Update Product" : "Add Product"}

                </button>

                {message && <p style={{color: "red" }}>{message}</p>}
                

      

            </form>

            

        </div>
    )
}