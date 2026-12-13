import { useState } from "react";
import ProductList from "../components/ProductList";
import ProductForm from "@/components/ProductForm";
import type { Product } from "./_app";
import styles from "../styles/Inventory.module.css"

export default function Inventory({ products, updateProduct, deleteProduct }: {
    products: Product[];
    updateProduct: (product: Product) => void;
    deleteProduct: (id: number) => void;
}) {

    const [ selectedId, setSelectedId] = useState<number | null>(null);

    //Find the selected product
    const selectedProduct = products.find((product) =>
    product.id === selectedId
);

//Save the updated product
function saveProduct(product: Product) {
    updateProduct(product);
    setSelectedId(null);
}



    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>
                View Inventory 
            </h2>

            <ProductList products={products} 
            editProduct={setSelectedId}
            deleteProduct={deleteProduct}
            />

            {selectedProduct && (

                <div className={styles.editSection}>
                <h2 className={styles.heading}>Update Product</h2>
        

            <ProductForm
            key={selectedProduct.id}
            product={selectedProduct}
            onSave={saveProduct}
            />

            <button onClick={() => setSelectedId(null)}>
                Cancel
            </button>
        </div>
    )}
   </div>
   
);
}