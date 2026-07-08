import React, { useEffect, useState } from 'react'
import { productData } from '../../static/data';
import styles from '../../styles/styles';
import ProductCard from '../Route/ProductCard/ProductCard';
import { useSelector } from 'react-redux';
import {useDispatch} from "react-redux";
import { getAllProducts } from "../../redux/actions/product";
const SuggestedProduct = ({data}) => {
    const dispatch=useDispatch();
    useEffect(() => {
    dispatch(getAllProducts());
    }, [dispatch]);
     const productState = useSelector((state) => state.products);

    console.log("Redux State:", productState);

    const { products = [], allProducts = [] } = productState;
    
    const Products=allProducts
    const [product, setProduct]=useState(null);

    useEffect(()=>{
        const d=Products && Products.filter((i)=> i.category===data.category);
        setProduct(d);
    },[])
  return (
    <div className='bg-purple-200'>
      {
        data? (
            <div className={`p-4 ${styles.section} `}>
                <h2 className={`${styles.heading}  text-[25px] font-[500] border-b mb-5`}>
                    Related Product
                </h2>
                <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-4 lg:gap-[25px] xl:grid-cols-5 xl:gap-[30px] mb-12">
             {
                product && product.map((i,index) => (
                    <ProductCard  data={i} key={index} />
                ))
             }
      </div>
            </div>
        ):null
      }
    </div>
  )
}

export default SuggestedProduct
