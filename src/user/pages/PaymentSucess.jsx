import React from 'react'
import Header from '../components/Header'
import Footer from '../../common/components/Footer'
import { Link } from 'react-router-dom'

function PaymentSucess() {
  return (
    <>
    <Header/>
    <div className='grid grid-cols-2 gap-50 py-20 px-40 justify-center items-center'>
      <div>
        <h1 className='text-6xl font-extralight text-blue-800'>Congratulations</h1>
        <p className='text-justify my-5'>Thank you for shopping with Bookstore. Hope you have a good time with Us</p>
        <Link to={"/all-books"} className='text-blue-700 font-extralight text-sm'>Explore more Books</Link>
      </div>
      <div>
        <img src="https://www.indiaesevakendra.in/wp-content/uploads/2020/08/Paymentsuccessful21.png" alt="" />
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default PaymentSucess