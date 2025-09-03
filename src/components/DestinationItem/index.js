// Write your code here
import './index.css'

const DestinationItem = props => {
  const {itemDetails} = props
  const {id, name, imgUrl} = itemDetails
  return (
    <li className="list-container">
      <img className="image" src={imgUrl} alt={name} />
      <div className="para-container">
        <p className="para">{name}</p>
      </div>
    </li>
  )
}

export default DestinationItem
