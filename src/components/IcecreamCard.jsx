import React from 'react'

const IcecreamCard = () => {
  return (
    <div className='flex justify-center items-center bg-pink-100 h-screen w-full'>  
      <div className='bg-white p-4 flex gap-4 rounded-lg w-{30rem}'>
<img src="https://placehold.co/400" alt="" className='size-32 rounded-md object-cover ' />

<div>
  {/* title and price */}
  <div>
    <h1>Product item </h1>
    <p>$300</p>
  </div>

  
</div>

      </div>
    </div>
  )
}

export default IcecreamCard
