import React from 'react'

const IngridientsList = (props) => {
  return (
    <div>
          { props.ingredients.length > 0 && <section className='text-center font-bold mt-6'>
          <h2 className='text-lg mb-2'>Ingredients at hand</h2>
            <ul className='mx-auto max-w-md' key={props.id}>{props.ingredientListItems}</ul>
            { props.ingredients.length > 3  ? <div className='mt-4'>
              <div className='mb-3'>
                <h3 className='text-base'>Ready for a recipe?</h3>
                <p className='text-sm text-gray-600'>Generate a recipe using these ingredients</p>
              </div>
              <button onClick={props.getRecipe} className='px-4 py-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition'>Get a recipe</button>
            </div> : null}
            </section>}
    </div>
  )
}

export default IngridientsList