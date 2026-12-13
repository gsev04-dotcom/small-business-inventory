import Link from "next/link";
import styles from "../styles/Inventory.module.css";

export default function Navigation() {

    
    
return (

    <div>
        <nav className={styles.navigation}>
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