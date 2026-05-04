import { useState,useEffect } from 'react';
import { fetchproducts } from '../services/dummyApi';

const ProductPage = () => {

    const[products,setProducts] = useState();

    useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchproducts();
        setProducts(data);
      } catch (err) {
        console.log("An error occured")
      }
    }

    loadData();
    }, []);

    const data = products.products.map(element => {
        element.id
    });

    console.log(data);

    return (
        <div>
        
        </div>
    )
}

export default ProductPage