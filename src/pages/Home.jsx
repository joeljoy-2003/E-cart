import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../Redux/ProductSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'

function Home() {

  const dispatch = useDispatch()

  const { allProducts, error, loading } = useSelector((state) => state.productReducer)
  console.log(allProducts, error, loading);

  //page nation
  const productsPerPage = 8
  const totalPages = Math.ceil(allProducts.length / productsPerPage)
  const [currentPage, setCurrentPage] = useState(1)
  const currentPageProductLastIndex = currentPage * productsPerPage //1*8=8
  const currentPageProductFirstIndex = currentPageProductLastIndex - productsPerPage //8-8=0

  const visibleProducts = allProducts?.slice(currentPageProductFirstIndex, currentPageProductLastIndex)

  const navigatePrevPage = () => {
    if (currentPage != 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const navigateNextPage = () => {
    if (currentPage != totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  useEffect(() => {
    dispatch(fetchAllProducts())
  }, [])

  return (
    <>
      <Header insideHome={true} />
      <div className='pt-35 mx-5'>
        {
          loading ?
            <p>Loading...</p>
            :
            <div className='grid grid-cols-4 gap-4'>
              {allProducts?.length > 0 ?
                visibleProducts?.map((product) => (
                  <div key={product?.id} className='rounded p-2 shadow'>
                    {/*image*/}
                    <img className='' src={product?.thumbnail} />
                    <div className='text-center'>
                      {/*title*/}
                      <h3>{product?.title}</h3>
                      {/*link*/}
                      <Link to={`/${product?.id}/view`} className='bg-violet-700 p-1 rounded text-white mt-3 inline-block'>View More...</Link>
                    </div>
                  </div>
                ))

                :
                <div className='flex justify-center items-center h-70 flex-col my-10 mt-36'>
                  <img className='w-85 ' src='https://media4.giphy.com/media/v1.Y2lkPTZjMDliOTUyM281Ymg5N3YwNWlqbnU3eTVxeGptd2xrdzB5aTc0NHdmMzN4b3A5YSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/8L0Pky6C83SzkzU55a/giphy.gif' />
                  <p className='font-bold my-10 text-2xl text-blue-700'>Product Not Found...!!!</p>
                </div>
              }

            </div>

        }
        {/* page Nation */}
        <div className='text-center mt-20 font-bold text-2xl'>
          <button onClick={navigatePrevPage} className='cursor-pointer'><FontAwesomeIcon icon={faBackward} /></button>
          <span className='ms-3 me-3'>{currentPage} of {totalPages}</span>
          <button onClick={navigateNextPage} className='cursor-pointer'><FontAwesomeIcon icon={faForward} /></button>

        </div>
      </div >
    </>
  )
}

export default Home