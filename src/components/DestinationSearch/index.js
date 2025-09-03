// Write your code here
import {Component} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

class DestinationSearch extends Component {
  state = {seachInput: ''}

  onChangeSearchInput = event => {
    this.setState({seachInput: event.target.value})
  }

  render() {
    const {destinationsList} = this.props
    const {seachInput} = this.state
    const searchResults = destinationsList.filter(each =>
      each.name.toLowerCase().includes(seachInput.toLowerCase()),
    )

    return (
      <div className="bg-container">
        <h1 className="heading">Destination Search</h1>
        <input
          type="search"
          value={seachInput}
          onChange={this.onChangeSearchInput}
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
          alt="search icon"
        />
        <ul className="items-container">
          {searchResults.map(eachPic => (
            <DestinationItem itemDetails={eachPic} key={eachPic.id} />
          ))}
        </ul>
      </div>
    )
  }
}

export default DestinationSearch
