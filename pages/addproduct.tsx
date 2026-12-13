import ProductForm from "../components/ProductForm"
import type { Product } from "./_app";
import styles from "../styles/Inventory.module.css";

export default function AddProductPage({ addProduct }: {
    addProduct: (product: Product) => void
})


{
return (
    <div className={styles.container}>

        <h2 className={styles.heading}>
            Add New Product
        </h2>

        <ProductForm onSave ={addProduct}/>

    </div>
);
 
}