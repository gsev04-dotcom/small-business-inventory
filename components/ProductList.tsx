import { useState } from "react";

export default function ProductList({ products }: {

    products: string[]

})   {

    const [show, setShow] = useState(true);


    return (

        <div className="bg-white border border-gray-400 p-6 rounded-lg">
            
            <div className="flex justify-between items-center gap-2">
                
                <h2 className="text=xl font-bold">
                    Product List

                </h2>

                <button 
                onClick={() => setShow(!show)}
                className="bg-blue-950 text-white px-4 py-2 rounded hover:bg-blue-800"
                >

                    {show ? "Hide" : "Show"}

                </button>
            </div>


            {show && (
                <div className="mt-4">

                {products.length === 0 ? (
                    <p>No Products Available</p>
                ) : (
                    products.map((product, index) => (
                        <p key={index} className="border-b p-2">
                            {product}
                        </p>
                    ))
                )}

            

        

        </div>

            )}

        </div>

    )
}


