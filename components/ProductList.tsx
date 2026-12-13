import { useState } from "react";
import type { Product } from "../pages/_app";
import styles from "../styles/Inventory.module.css";


export default function ProductList({ products, editProduct, deleteProduct }: {

    products: Product[];
    editProduct: (id: number) => void;
    deleteProduct: (id: number) => void;


})   {
    const [show, setShow] = useState(true);
    const [search, setSearch] = useState("");

    //Seach product ny name
    const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
);


    return (

        <div>
            
            <div className={styles.listHeader}>
                
                <h2>
                    Product List

                </h2>

                <button 
                onClick={() => setShow(!show)}>
               

                    {show ? "Hide" : "Show"}

                </button>
            </div>


            {show && (
                <div>
                    
                    <input
                    type="text"
                    placeholder="Search by product name"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}/>

                {filteredProducts.length === 0 ? (
                    <p>No Products Available</p>
                ) : (

                    filteredProducts.map((product) => (

                        <div key={product.id} className={styles.product}>
                            <h3>{product.name}</h3>
                            <p>Category: {product.category}</p>
                            <p>Price: ${product.price.toFixed(2)}</p>
                            <p>Quantity: {product.quantity}</p>


                            <p className={product.quantity === 0 ? styles.outOfStock : 
                                product.quantity <= 5 ? styles.lowStock : styles.inStock}>
                                
                                {product.quantity === 0 ? "Out of Stock" : 
                                product.quantity <= 5 ? "Low Stock" : "In Stock"}</p>

                                <button onClick={() => editProduct(product.id)}>
                                    Edit
                                </button>

                                <button className={styles.delete}
                                onClick={() => deleteProduct(product.id)}>
                                    Delete
                                </button>
                                </div>
                    
                    ))
                )}

            

        

        </div>

            )}

        </div>

    );
}

