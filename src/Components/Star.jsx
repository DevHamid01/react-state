import React from 'react'

const Star = (props) => {
  return (
    <div><button
                        onClick={props.handleClick}
                        aria-pressed={props.isFilled}
                        aria-label={props.isFilled ? "Remove from favorites" : "Add to favorites"}
                        className="favorite-button"
                    >
                        <img
                            src= {props.isFilled ? './star-filled.png' : './star-empty.png'}
                            alt={props.isFilled ? "Filled star" : "Empty star"}
                            className="favorite"
                        />
                    </button></div>
  )
}

export default Star