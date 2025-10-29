import logo from './images/logo.svg'
import cart from './images/icon-cart.svg'
import avatar from './images/image-avatar.png'
import product1 from './images/image-product-1.jpg'
import product2 from './images/image-product-2.jpg'
import product3 from './images/image-product-3.jpg'
import product4 from './images/image-product-4.jpg'
import thumbnail1 from './images/image-product-1-thumbnail.jpg'
import thumbnail2 from './images/image-product-2-thumbnail.jpg'
import thumbnail3 from './images/image-product-3-thumbnail.jpg'
import thumbnail4 from './images/image-product-4-thumbnail.jpg'

import { useState } from 'react'

const productImages =[
  product1, product2, product3, product4
]

const productThumbnail =[
  thumbnail1, thumbnail2, thumbnail3, thumbnail4
]

function App() {
  const[selected, setSelected] = useState(0)
  return (
    <div className="w-screen h-screen">
      <div className='w-full h-[15%] flex justify-center items-center'>
        <nav className=" w-[80%] h-full flex h-max px-4 py-8 justify-between items-center border-b border-gray-300">
          <div className=' w-1/2 flex justify-evenly items center '>
            <img src={logo} alt='logo' />
            <div className='w-full flex justify-evenly items-center'>
              <p className='text-lg font-semibold text-gray-500 '>Collection</p>
              <p className='text-lg font-semibold text-gray-500 '>Men</p>
              <p className='text-lg font-semibold text-gray-500 '>Women</p>
              <p className='text-lg font-semibold text-gray-500 '>About</p>
              <p className='text-lg font-semibold text-gray-500 '>Contact</p>
            </div>
          </div>

          <div className='flex w-1/5 h-full gap-8 justify-end items-center'>
            <img src={cart} className='fill-black' alt='cart' />
            <img src={avatar} alt='avatar' width={50} />
          </div>
        </nav>
      </div>

      <div className='w-full pt-4 h-[85%] flex justify-center items-center'>
        <div className='w-[80%] h-full flex justify-between items-center'>
          <div className='w-1/2 px-4 h-full flex flex-col gap-4 items-center'>

            <div className='w-full h-2/3 '>
              <img src={productImages[selected]} className='w-full h-full rounded-xl object-fit' alt="product" />
            </div>

            <div className="w-full h-max grid grid-cols-4 gap-3">
                {productThumbnail.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelected(index)}
                    className={`relative aspect-square rounded-lg overflow-hidden transition-all`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="object-cover"
                    />
                    {selected === index && (
                      <div className="absolute inset-0 bg-blue-500/20"></div>
                    )}
                  </button>
                ))}
              </div>
          </div>

          <div className='w-1/2 px-8 h-full flex flex-col justify-center gap-10'>
            <div className='w-full h-max flex flex-col gap-2'>
                <p className='w-full font-bold tracking-wider text-gray-500 text-lg'>SNEAKER COMPANY</p>
                <h1 className='w-full font-bold text-6xl'>Fall Limited Edition Sneakers</h1>
            </div>
            <div className='w-full h-max flex flex-col gap-6'>
                <p className='font-semibold text-lg text-gray-700'>These low-profile sneakers are your perfect casual wear companion. Featuring a double layer outer sole they'll withstand everything that the weather can offer.</p>
                <div>
                  <div className='w-full flex gap-4 items-center'>
                    <p className='font-bold text-3xl'>$125.00</p>
                    <span className='bg-gray-900 px-2 text-lg font-semibold text-white rounded-lg'>50%</span>
                  </div>
                  <s className='text-lg font-semibold text-gray-500'>$250.00</s>
                </div>

                <div className='w-full h-max flex gap-2'>
                  <div className='w-1/3 flex justify-between items-center bg-gray-100 rounded-lg p-2'>
                    <button className='w-1/3 text-orange-500 font-bold text-3xl'>-</button>
                    <p className='text-orange-500 font-bold text-2xl'>0</p>
                    <button className='w-1/3 text-orange-500 font-bold text-2xl'>+</button>
                  </div>
                  <button className='w-2/3 h-full flex items-center  justify-center gap-4 p-4 bg-orange-600 text-black rounded-xl'>
                    <img src={cart} alt='cart-buy' />
                    <p>Add to Cart</p>
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
