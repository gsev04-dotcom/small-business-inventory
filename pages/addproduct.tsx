import ProductForm from "../components/ProductForm"

export default function AddProductPage({ addProduct }: {
    addProduct: (product: string) => void
})


{
return (
    <div className="max-w-lg mx-auto p-6">

        <h2 className="text-2xl font-bold text-center mb-6">
            Add New Product
        </h2>

        <ProductForm addProduct={addProduct}/>

    </div>
);
 
}