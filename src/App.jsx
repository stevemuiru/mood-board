import React from 'react'
import './App.css'


export function MoodBoardItem({color, image, description}) {

  return (
    <div className="mood-board-item" style={{ backgroundColor: color }}>
      <img className="mood-board-image" src={image} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  )
}

export default function MoodBoard() {
  return (
    <div>
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      <div className="mood-board">
       <MoodBoardItem color="oklch(52.5% 0.223 3.958)" image='https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg' description='Brazil'/>
       <MoodBoardItem  color="oklch(21% 0.006 285.885)" image='https://cdn.freecodecamp.org/curriculum/labs/shore.jpg' description='South Coast'/>
       <MoodBoardItem  color="oklch(42.4% 0.199 265.638)" image='https://cdn.freecodecamp.org/curriculum/labs/ship.jpg' description='Tampa Bay'/> 
      </div>
    </div>
  )
}
