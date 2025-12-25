import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-center  items-center gap-3 h-20 shadow-md bg-white'>
        <img className='w-12.5' src="./chef-claude-icon.png" alt="chef claude icon" />
        <h1 className="text-2xl font-bold "> Claude Chef</h1>
    </div>
  )
}

export default Header