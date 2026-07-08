import React, { useEffect, useState } from 'react'
import { productData } from '../../../static/data';
import styles from '../../../styles/styles';
import ProductCard from '../ProductCard/ProductCard';
import { useSelector } from 'react-redux';
import { getAllProducts } from "../../../redux/actions/product";
import {useDispatch} from "react-redux";

const BestDeals = () => {
     const dispatch=useDispatch();
    const[data, setData]=useState([]);
  
  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);
  const productState = useSelector((state) => state.products);

console.log("Redux State:", productState);

const { products = [], allProducts = [] } = productState;

// console.log("products:", products);
// console.log("allProducts:", allProducts);
  const Products=allProducts
  console.log("Products",Products)
    useEffect(()=>{
      const d = Products ? [...Products].sort((a,b)=>b.sold_out - a.sold_out) : [];
      const firstFive = d.slice(0,5);
      setData(firstFive);
    }, [Products])
  return (
    <div className={`${styles.section}`}>
      <div className={`${styles.heading}`}>
        <h1>Best Deal</h1>
      </div>

    <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-4 lg:gap-[25px] xl:grid-cols-5 xl:gap-[30px] mb-12 border-0">
        {
          data?.map((i, index) => (
            <ProductCard data={i} key={index} />
          ))
        }
    </div>



    </div>
  )
}

export default BestDeals
