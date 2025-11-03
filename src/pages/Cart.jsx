import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { removeItemFromCart, decrementQuantity, incrementQuantity, emptyCart } from '../Redux/CartSlice' // adjust path as needed
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'


function Cart() {
  const navigate = useNavigate()
  const userCart = useSelector(state => state.cartReducer)
  const [totalCartAmount, setTotalCartAmount] = useState(0)
  const dispatch = useDispatch()

  const handleDecrementQuantity = (product) => {
    if (product.quantity > 1) {
      dispatch(decrementQuantity(product?.id))
    } else {
      dispatch(removeItemFromCart(product?.id))
    }
  }

  useEffect(() => {
    if (userCart?.length > 0) {
      setTotalCartAmount(Math.ceil(userCart?.map(item => item.totalPrice).reduce((prev, curr) => prev + curr)))
    }
  }, [userCart])

  const checkout = () => {
    dispatch(emptyCart())
    alert("your order has been confirmed.. Thankyou for shoping with us ")
    navigate("/")
  }
  return (
    <>
      <Header />

      <div className='pt-32 mx-5' >
              <h1 className='text-5xl font-bold '>Cart Summary</h1>


        {userCart?.length > 0 ?
          <div className='grid grid-cols-3 gap-4'>
            <div className='col-span-2 rounded shadow p-5'>
              <table className='table-auto w-full'>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Quatity</th>
                    <th>Price</th>
                    <th>...</th>
                  </tr>
                </thead>


                {userCart?.map((product, index) => (
                  <tbody>
                    <tr>
                      <td>{index + 1}</td>
                      <td>{product?.title}</td>
                      <td><img width={"70px"} height={"70px"} src={product?.thumbnail}></img></td>
                      <td>
                        <div className='flex'>
                          <button onClick={() => handleDecrementQuantity(product)} className='font-bold'>-</button>
                          <input type='text' value={product?.quantity} className='border p-1 mx-3 rounded w-10' readOnly></input>
                          <button onClick={() => dispatch(incrementQuantity(product?.id))} className='font-bold'>+</button>
                        </div>
                      </td>
                      <td>₹{product?.totalPrice}</td>
                      <td><button onClick={() => dispatch(removeItemFromCart(product?.id))}><FontAwesomeIcon icon={faTrash} className='text-red-500' /></button></td>
                    </tr>
                  </tbody>
                ))}


              </table>


              <div className='float-right mt-4'>
                <button onClick={() => dispatch(emptyCart())} className='text-white text-xl p-2 rounded mx-2 bg-red-500'>Empty Cart</button>
                <Link to={"/"}> <button className='text-white text-xl p-2 rounded mx-2 bg-blue-500'>Shop More</button></Link>
              </div>
            </div>

            <div className='col-span-1 rounded shadow p-5'>
              <h2 className='font-bold text-2xl mb-4'>Total Amount: <span className='text-red-500'>₹{totalCartAmount}</span></h2>
              <hr />
              <button onClick={checkout} className='rounded bg-green-600 p-2 text-white w-full mt-4 text-xl'>CHECK OUT</button>
            </div>


          </div>
          :
          <div className='flex justify-center items-center h-70 flex-col my-10 mt-36'>
            <img className='w-85 ' src='https://assets-v2.lottiefiles.com/a/0953d504-117d-11ee-aa49-1f149204cb5f/9uZcoEJaoF.gif' />

            <p className='font-bold my-10 text-2xl text-blue-700'>Your cart is Empty...!!!</p>
          </div>
        }


      </div>



    </>
  )
}

export default Cart