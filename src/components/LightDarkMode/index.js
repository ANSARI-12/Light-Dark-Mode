import {Component} from 'react'
import './index.css'

class LightDarkMode extends Component {
  state = {isDark: true}

  onClickBtn = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  render() {
    const {isDark} = this.state
    const modeOfBackground = isDark ? 'dark-mode' : 'Light-mode'
    const buttonText = isDark ? 'light Mode' : 'Dark Mode'
    return (
      <div className="container">
        <div className={`sub-container ${modeOfBackground}`}>
          <h1 className="heading">Click To Change Mode</h1>
          <button type="button" onClick={this.onClickBtn} className="button">
            {buttonText}
          </button>
        </div>
      </div>
    )
  }
}
export default LightDarkMode
