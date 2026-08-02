import React from 'react'

const Header = () => {
  return (
    <div className='flex gap-3 items-center justify-center py-5 m-3 max-[347px]:flex-col'>
        <img className='w-14' src={'/spending.png'} alt="Img" />
        <div className='flex flex-col items-center justify-center'>
            <h1 className='text-3xl font-semibold text-[#FF7873]'>Expense Tracker</h1>
            <p className='text-gray-300'>Handle all your expense with ease.</p>
        </div>
    </div>
  )
}

export default Header