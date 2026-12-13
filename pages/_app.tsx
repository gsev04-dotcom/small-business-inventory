import "../styles/globals.css";
import { useState } from "react";
import type { AppProps } from "next/app";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import styles from "../styles/Inventory.module.css";


export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
};

export default function App({ Component, pageProps }: AppProps) {

  const [products, setProducts] = useState<Product[]>([]);

 //Add a product
  function addProduct(product: Product) {
    setProducts([...products, product]);
  }
  
//Update a product
function updateProduct(updatedProduct: Product) {
  setProducts(products.map((product) =>
    product.id === updatedProduct.id ? updatedProduct : product
));

}
//Delete a product
function deleteProduct(id: number) {
  setProducts(products.filter((product) => product.id !== id));

}

  return (

    <div className={styles.layout}>

      <Header />

      <Navigation />

      <main className={styles.main}>
        <Component

        {...pageProps}
        products={products}
        addProduct={addProduct}
        updateProduct={updateProduct}
        deleteProduct={deleteProduct}

      />
      
      </main>

      <Footer />

      
    </div>



  );
}
