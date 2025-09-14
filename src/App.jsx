export default function MoodBoardItem({color, image, description}) {

  return (
    <div className="mood-board-item" style={{backgroundColor: {color} }}>
      <img className="mood-board-image" src={image} />
      <h3 className="mood-board-text" text={description}>
        
      </h3>
    </div>
  )
}

export default function MoodBoard() {
  return (
    <div>
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      <div className="mood-board">
        
      </div>
    </div>
  )
}
