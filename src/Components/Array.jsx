import React from 'react'
import { useState } from 'react'

const Array = () => {

    const [myFavouriteThings, setMyFavouriteThings] = useState([])
    const allFavouriteItems = ['🤣💕', '💕💕', '😘😘', '😁😁', '👌👌']
    const thingsElements = myFavouriteThings.map(thing => <p key={thing}>{thing}</p>)
    function addFavouriteThing() {
        setMyFavouriteThings(prevThings => [... prevThings, allFavouriteItems[prevThings.length]])
    }
  return (
    <div>
            <main className=''>
                <button onClick={addFavouriteThing}>Add items</button>
                <section>
                    {thingsElements}
                </section>
            </main>

    </div>
  )
}

export default Array