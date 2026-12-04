import "../styles/globals.css";
import { useState } from "react";
import type { AppProps } from "next/app";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function App({ Component, pageProps }: AppProps) {

  const [products, setProducts] = useState<string[]>([]);


  function addProduct(product: string) {


    setProducts([...products, product]);
  }




  return (

    <div className="min-h-screen flex flex-col bg-gray-100 text-black">

      <Header />

      <Navigation />

      <main className="flex-1">
        <Component

        {...pageProps}
        products={products}
        addProduct={addProduct}
      />
      
      </main>

      <Footer />

      
    </div>



  );
}
