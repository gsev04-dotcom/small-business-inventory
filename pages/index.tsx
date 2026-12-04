import { useState } from "react";

export default function Home() {

  const [show, setShow] = useState(true);
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white border border-gray-400 rounded-lg p-6">

      <h2 className="text-2xl font-bold text-center mb-6">Welcome to the Inventory Management System</h2>

      <div className="bg-white border-gray-400 rounded-lg p-6">
        <p>
          THis system helps small business owners organize and manage their products
        </p>

        <button className="bg-blue-950 text-white p-2 rounded mt-4 hover:bg-blue-800"
          onClick={() => setShow(!show)}>

            {show ? "Hide" : "show"}
        </button>

        {show && (
          <p>
            Use the menu to add new products and view you inventory.

          </p>
        )}

      </div>

      </div>
    </div>
  );
}
