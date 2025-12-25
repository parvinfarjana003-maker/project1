"use client";
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

function Page() {
    let {id}=useParams()
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`) // Correct endpoint name "products"
      .then((response) => response.json())
      .then((data) => setData(data)); // Assuming 'products' is the key in the response
  }, []);

  return (
    <div>
      <section>
        <div className="container mx-auto">
          <div className="grid grid-cols-2 gap-4">
           <img src={data.thumbnail} alt="" />
           <div>
            <h2>{data.title}</h2>
            <p>{data.description}</p>
           </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Page;
