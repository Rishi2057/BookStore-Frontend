import React from 'react'
import Header from '../components/Header'
import Footer from '../../common/components/Footer'
import { Link } from 'react-router-dom'

function PaymentError() {
    return (
        <>
            <Header />
            <div className='grid grid-cols-2 gap-50 py-20 px-40 justify-center items-center'>
                <div>
                    <h1 className='text-6xl font-extralight text-red-600'>Congratulations Your Payment Went Wrong</h1>
                    <p className='text-justify my-5'>We Apologize for the inconvinience caused and appriciate your visit to BookStore </p>
                    <Link to={"/all-books"} className='text-blue-700 font-extralight text-sm'>Explore more Books</Link>
                </div>
                <div>
                    <img src="https://media.licdn.com/dms/image/v2/C5112AQGiR7AdalYNjg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1582176281444?e=2147483647&v=beta&t=KbpvWM0SaQqnLiMtyKfvGLj9Ta1YugKhz9Y-LN1uS2A" alt="" />
                </div>
            </div>
            <Footer />
        </>
    )
}

export default PaymentError