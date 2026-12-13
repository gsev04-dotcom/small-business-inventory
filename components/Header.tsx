import styles from "../styles/Inventory.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <h1>
                Small Business Management System
            </h1>

            <p>
                Organize and manager your products
            </p>
        </header>
    )
}