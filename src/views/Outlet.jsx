// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import SaleCategories  from '../components/SaleCategories';
import FilterDrawer from '../components/Filter';

import { useSelector, useDispatch } from 'react-redux';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { fetchProducts,addToCart } from '../redux/slices/productslice';
// import { fetchProducts,addToCart } from '../redux/slices/productSlice';



const Outlet = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  const [category, setCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  const categories = [...new Set(items.map((item) => item.category))].sort();
  const visibleItems = items.filter((item) => !category || item.category === category);
  if (sortOrder) {
    const direction = sortOrder === 'ascending' ? 1 : -1;
    visibleItems.sort((first, second) => direction * (first.price - second.price));
  }

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
 
  const handleAddItem = (product) => {
    // setAddItem(item)
    dispatch(addToCart(product));
    console.log("item added",product)
  }

  return <div>
    <SaleCategories productCount={status === 'succeeded' ? visibleItems.length : null} />
    <div>
      <div className='FilterContent'>
        
        <FilterDrawer
          categories={categories}
          category={category}
          setCategory={setCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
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
      {status === 'succeeded' && items.length > 0 && visibleItems.length === 0 && (
        <p role="status">No products match this category.</p>
      )}
      <div className='all-products'>
      <div className='all-products-maincont'>
        {visibleItems.map((item)=>{
          return(
            <div className='item-img-container' key={item.id}>
              <img src={item.image} alt="" className='itemimg'/>
              <div className='product-content'>
              <p className='price-red'>${item.price.toFixed(2)}</p>
              <br/>
              <span className='item-cat'>{item.category.toUpperCase()}</span>
              <p>{item.title}</p>
            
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
