"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products`) // Correct endpoint name "products"
      .then((response) => response.json())
      .then((data) => setData(data.products)); // Assuming 'products' is the key in the response
  }, []);

  return (
    <div>
      <section>
        <div className="container mx-auto">
          <div className="grid grid-cols-3 gap-4">
            {data.map((product) => (
              <div key={product.id} className="p-4 border">
                {/* Assuming there's an 'image' field in the API response */}
                <Link href={`/product/${product.id}`}>
                <img src={product.thumbnail} alt={product.title} className="w-full h-auto" />
                <p>{product.title}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Page;
