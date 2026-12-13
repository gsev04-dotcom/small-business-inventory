import { useState } from "react";
import type { Product } from "./_app";
import styles from "../styles/Inventory.module.css";

export default function Home({ products }: { products: Product[] }) {

  const [show, setShow] = useState(true);

  //Count products with low stock 
  const lowStock = products.filter((product) =>
  product.quantity > 0 && product.quantity <= 5).length;

  //Count products that are out of stock
  const outOfStock = products.filter((product) =>
  product.quantity === 0).length;

  //Calculate total inventory value 

  let totalValue = 0;
  products.forEach((product) => {
    totalValue = totalValue + (product.price * product.quantity);
  })

  return (
    <div className={styles.container}>
      

      <h2 className={styles.heading}>Welcome to the Inventory Management System</h2>

      <div>
        <p>
          THis system helps small business owners organize and manage their products
        </p>

        <button
          onClick={() => setShow(!show)}>

            

            {show ? "Hide" : "Show"}
        </button>

        {show && (

          <div>
                

        <h2 className={styles.heading}>Inventory Summary</h2>
          
        
       
      
        <div className={styles.summary}>

        <div>
          <h3>Total Products</h3>
          <p>{products.length}</p>
          
          </div>
          
          <div>
            <h3>Low Stock</h3>
            <p>{lowStock}</p>
          </div>

          <div>
            <h3>Out of Stock</h3>
            <p>{outOfStock}</p>
          </div>

          <div> 
            <h3>
              Total INventory Value

          </h3>
          <p>${totalValue.toFixed(2)}</p>
          </div>

        

      </div>

      </div>
        )}

      </div>
    </div>
  );
}
