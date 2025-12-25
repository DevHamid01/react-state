import React from 'react'

const ClaudeRecipe = (props) => {
  return (
    <div>
        { props.recipeShown ? <section>
            {props.recipeShown}
</section> : null}
    </div>
  )
}

export default ClaudeRecipe