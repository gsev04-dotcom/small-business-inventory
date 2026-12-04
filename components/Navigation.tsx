import Link from "next/link";

export default function Navigation() {

    
    
return (

    <div>
        <nav className="bg-gray-800 text-white p-4 flex flex-wrap justify-center gap-6">
            <Link href="/" className="hover:text-gray-300">
            Home
            </Link>

            <Link href="/addproduct" className="hover:text-gray-300">
            Add Product
            
            </Link>

            <Link href="/inventory" className="hover:text-gray-300">

            View Inventory
            
            </Link>
        </nav>
    </div>
)

}