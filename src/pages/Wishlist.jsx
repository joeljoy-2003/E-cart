import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeartCirclePlus, faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { removeWishlistItem } from '../Redux/Wishlistlice';
import { addToCart } from '../Redux/CartSlice';

function Wishlist() {
  const userWishlist = useSelector(state => state.wishlistReducer)
  const dispatch = useDispatch()
  const userCart = useSelector(state => state.cartReducer)


  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    dispatch(removeWishlistItem(product?.id))
    const existingProduct = userCart?.find(item => item?.id == product.id)
    if (existingProduct) {
      alert("Product Updated Successfully!!")
    }

  }
  return (
    <>
      <Header />
      <div className='pt-35 mx-5'>
        <h1 className='text-3xl font-bold text-center text-blue-700 my-5'>My Wishlist</h1>
        {userWishlist?.length > 0 ?

          <div className='grid grid-cols-4 gap-4'>
            {userWishlist?.map((product) => (
              <div className='rounded p-2 shadow'>
                {/*image*/}
                <img className='' src={product?.thumbnail} />
                {/*title*/}
                <h3 className='text-center font-bold text-2xl'>{product?.title}</h3>
                {/*button*/}
                <div className='flex justify-evenly text-2xl my-2'>
                  <button onClick={() => dispatch(removeWishlistItem(product?.id))} className=''><FontAwesomeIcon icon={faHeartCirclePlus} className='text-red-500' /></button>
                  <button onClick={() => handleAddToCart(product)}><FontAwesomeIcon icon={faCartShopping} className='text-green-500' /></button>
                </div>

              </div>


            ))}

          </div>
          :
          <div className='flex justify-center items-center h-70 flex-col my-10 mt-36'>
            <img className='w-85' src='https://www.eestore.net/assets/dist/images/empty-bag.gif' />

            <p className='font-bold my-10 text-2xl text-blue-700'>Your Wishlist is Empty...!!!</p>
          </div>
        }
      </div>

    </>
  )
}

export default Wishlist