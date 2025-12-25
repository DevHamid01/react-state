import React, { useState } from 'react'
import ClaudeRecipe from './ClaudeRecipe.jsx'
import IngridientsList from './IngridientsList.jsx'
import { getRecipeFromMistral } from './ai.js'
const Main = () => {
  const [ingredients, setIngredients] = useState([])

    const ingredientListItems = ingredients.map((ingredient, idx) => (
        <li key={ingredient} className="text-left px-3 py-1 rounded-md bg-gray-50 my-1 animate-item" style={{ animationDelay: `${idx * 80}ms` }}>{ingredient}</li>
    )) 


    function check(formData){
        const newIngredient = formData.get("text")
        setIngredients (prevIngredients => [...prevIngredients , newIngredient])
        
    }
    const [recipeShown, setRecipeShown] = useState(false)
    async function getRecipe(){
        const recipe = await getRecipeFromMistral(ingredients)
        setRecipeShown(recipe)
    }

  return (
    <div className='main-container mt-8 max-w-xl mx-auto p-6 bg-white rounded-lg shadow-lg animate-container'>
        <form action={check} className='flex items-center gap-3'>
            <input 
            type="text" 
            name='text'
            placeholder='e,g Maggi'
            aria-label='add ingredient'
            className='flex-1 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500'
            />
            <button className='px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition'> Add ingredient</button>
        </form>
            <IngridientsList ingredients={ingredients} getRecipe={getRecipe} ingredientListItems = {ingredientListItems}/>
            <ClaudeRecipe recipeShown = {recipeShown} />
    </div>
  )
}

export default Main