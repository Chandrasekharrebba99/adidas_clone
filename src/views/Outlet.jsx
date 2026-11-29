// src/pages/Home.jsx
import React, { useEffect } from 'react';
import SaleCategories  from '../components/SaleCategories';
import FilterDrawer from '../components/Filter';

import { useSelector, useDispatch } from 'react-redux';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { fetchProducts,addToCart } from '../redux/slices/productslice';
// import { fetchProducts,addToCart } from '../redux/slices/productSlice';



const Outlet = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
 
  const handleAddItem = (product) => {
    // setAddItem(item)
    dispatch(addToCart(product));
    console.log("item added",product)
  }

  return <div>
    <SaleCategories/>
    <div>
      <div className='FilterContent'>
        
        <FilterDrawer/>
      </div>
      <hr/>
      {(status === 'idle' || status === 'loading') && (
        <p role="status">Loading products…</p>
      )}
      {status === 'failed' && (
        <div>
          <p role="alert">{error || 'Could not load products.'}</p>
          <button type="button" onClick={() => dispatch(fetchProducts())}>Try again</button>
        </div>
      )}
      {status === 'succeeded' && items.length === 0 && (
        <p role="status">No products are available.</p>
      )}
      <div className='all-products'>
      <div className='all-products-maincont'>
        {items.map((item)=>{
          return(
            <div className='item-img-container' key={item.id}>
              <img src={item.image} className='itemimg'/>
              <div className='product-content'>
              <p className='price-red'>${item.price}</p>
              <div className='make-flex'>  <p className='original-price'>${Math.floor(item.price+item.price*0.3)}</p>
              
              <span>: -30%  Original price</span>
              </div>
              <br/>
              <span className='item-cat'>{item.category.toUpperCase()}</span>
              <p>{item.title.slice(0,10)}</p>
              <p>{Math.floor(Math.random()*10)+1} colors</p>
            
                <button className='addToCartBtn dropdown-cont ' onClick={(e)=>handleAddItem(item)} >Add to Cart  &nbsp; <ArrowForwardIcon/></button>
              
             
              
              {/* <p>{item.rating.rate}people:<span>{item.rating.count}</span></p> */}
              </div>
        
            </div>
          )
        })}
       
      </div>
      </div>

    </div>

  </div>;
};

export default Outlet;
