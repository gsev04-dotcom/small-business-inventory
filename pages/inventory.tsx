import ProductList from "@/components/ProductList"

export default function Inventory({ products }: {
    products: string[]
}) {



    return (
        <div className="max-w-lg mx-auto p-6">
            <h2 className="text-2xl font-bold text-center mb-6">
                View Inventory 
            </h2>

            <ProductList products={products} />
        </div>
    )
}