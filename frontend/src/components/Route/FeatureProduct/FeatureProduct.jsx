import React, { useEffect, useState } from 'react'
import { useSelector } from "react-redux";
import styles from "../../../styles/styles";
import ProductCard from "../ProductCard/ProductCard";
import { getAllProducts } from "../../../redux/actions/product";
import {useDispatch} from "react-redux";
const FeaturedProduct = () => {   
  const dispatch=useDispatch();
    const[data, setData]=useState([]);
  
  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);
  const productState = useSelector((state) => state.products);

// console.log("Redux State:", productState);

const { products = [], allProducts = [] } = productState;


  const Products=allProducts;
    useEffect(()=>{
      const d = Products ? [...Products].sort((a,b)=>b.sold_out - a.sold_out) : [];
      const firstFive = d.slice(0,5);
      setData(firstFive);
    }, [Products])
  return (
    <div>
      <div className={`${styles.section}`}>
        <div className={`${styles.heading}`}>
          <h1>Featured Products</h1>
        </div>
        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-4 lg:gap-[25px] xl:grid-cols-5 xl:gap-[30px] mb-12 border-0">
        {
           data && data.map((i,index)=> <ProductCard data={i} key={index}/>) 
        }
        </div>
      </div>
    </div>
  );
};

export default FeaturedProduct;