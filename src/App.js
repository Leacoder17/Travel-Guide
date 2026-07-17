import './App.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
// Replace your code here
class App extends Component {
  state = {
    dataList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTravelData()
  }

  getTravelData = async () => {
    const response = await fetch('https://apis.ccbp.in/tg/packages')

    const data = await response.json()

    const formatedData = data.packages.map(eachData => ({
      id: eachData.id,
      name: eachData.name,
      image_url: eachData.image_url,
      description: eachData.description,
    }))
    console.log(formatedData)
    this.setState({dataList: formatedData, isLoading: false})
  }

  render() {
    const {dataList, isLoading} = this.state

    return (
      <div>
        <h1>Travel Guide</h1>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          <div>
            <ul>
              {dataList.map(eachData => (
                <li key={eachData.id}>
                  <div>
                    <img src={eachData.image_url} alt={eachData.name} />
                    <h1>{eachData.name}</h1>
                    <p>{eachData.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default App
