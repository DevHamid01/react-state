import React from 'react'
import { useState } from 'react'

const State = () => {
    const [count, setCount] = useState(0)
    const handleIncrement = () => {
        setCount(count + 1)
        
    }
    const handleDecrement = () => { 
        setCount(count - 1)
    }
    const [isGoingOut, setisGoingOut] = useState(true)
    const handleClick = () =>{
        setisGoingOut( !isGoingOut)
    }
    

  return (
    <div className='text-center mt-15  '>
        <h1>How many times did Bob said State in this section</h1>
        < div className='counter flex justify-center items-center gap-10 mt-10'>
                <button onClick={handleDecrement}>-</button>
                <h1 className='result'>{count}</h1>
                <button onClick={handleIncrement}>+</button>
        </div>
        <div className='mt-20'>
            <h1>do you feel like going out today</h1>
            <button onClick={handleClick}>{isGoingOut ? 'yes' : 'no'}</button>
        </div>
    </div>
  )
}

export default State