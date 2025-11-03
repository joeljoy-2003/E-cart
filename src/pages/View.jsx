import React, { useEffect, useState } from "react";
import Header from '../components/Header'
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist } from "../Redux/Wishlistlice";
import { addToCart } from "../Redux/CartSlice";

function View() {

  const [product, setProduct] = useState({})
  const dispatch = useDispatch()
  const userWishlist = useSelector(state => state.wishlistReducer)

  const { id } = useParams()
  // console.log(id);
  console.log(product);

  const handleAddToWishlist = () => {
    const existingProduct = userWishlist?.find(item => item.id == product.id)
    if (existingProduct) {
      alert("Product Already In The Wishlist.Add Another...!!!")
    } else {
      dispatch(addToWishlist(product))
    }

  }

  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
    //console.log(allProducts);
    setProduct(allProducts.find(item => item.id == id))
  }, [])

  return (
    <>
      <div className="min-h-screen bg-white">

        <Header />

        <div className="container mx-auto px-10 py-12 grid md:grid-cols-2 gap-16 items-center pt-24">
          <div className="flex flex-col justify-center items-center">
            <img src={product?.thumbnail} alt="Essence Mascara" className="w-80 h-80 mb-6" />

            <div className="flex gap-4 mt-4">
              <button onClick={handleAddToWishlist} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow-md transition">
                ADD TO WISHLIST
              </button>
              <button onClick={() => dispatch(addToCart(product))} className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded shadow-md transition">
                ADD TO CART
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-extrabold mb-2 text-gray-900">{product?.title}

            </h2>
            <p className="text-red-600 text-2xl font-bold mb-4">₹{product?.price}</p>

            <p className="text-gray-800 mb-1">
              <span className="font-bold">Brand :</span> {product?.brand}
            </p>
            <p className="text-gray-800 mb-1">
              <span className="font-bold">Category :</span> {product?.category}
            </p>
            <p className="mt-3 text-gray-700 leading-relaxed">
              <span className="font-bold">Description :</span>{product?.description}
            </p>
            {/*dplicate the revews*/}
            {
              product?.reviews?.length > 0 &&
              product?.reviews?.map((item) => (
                <div className="shadow rounded my-3 p-2">
                  <p><span>{item?.reviewerName}</span>:{item?.comment}</p>
                  <p>Rating : {item?.rating}<FontAwesomeIcon icon={faStar} className="text-yellow-500" /></p>
                </div>
              ))

            }
          </div>
        </div>
      </div>
    </>
  );
}

export default View;