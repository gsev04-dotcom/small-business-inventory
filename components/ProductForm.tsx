import { useState } from "react";

export default function ProductForm({ addProduct }: {
    addProduct: (product: string) => void

}) {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit() {
        
    

    if (name === "") {
        setMessage("Please enter a product name");

    } else {
        addProduct(name);
        setName("");
        setMessage("Product added sucessfully");
    }
}

    return (
        <div className="bg-white border border-gray-400 p-6 rounded-lg">

            <form onSubmit={(event) => {
                event.preventDefault()
                handleSubmit}}>

                <label className="font-bold">Product Name:</label>

                <input
                id="productName"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="border p-2 w-full mt-2 rounded"

                />

                <button 
                type="submit"
                className="bg-blue-950 text-white p-2 rounded mt-4 hover:bg-blue-800">

                    Add Product

                </button>
                

      

            </form>

            <p className="mt-4">{message}</p>

        </div>
    )
}