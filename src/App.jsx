import './App.css'
import { Component } from 'react'
import Searchbar from './Components/Searchbar/Searchbar'
import ImageGallery from './Components/ImageGallery/ImageGallery'

class App extends Component{

  state ={
    images: [{
      id:1,
      webformatURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs_upx0gPcUq963PtL4j2XhtWWy8GXIaAXrF0o1mi4cA&s=10",
      tags: "picture",
    }
  ,
    {
      id:2,
      webformatURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3UTXtMshvBczCcFB13yxleEe8TVcv5hmfVZrECtwYmjCJYvm8pCvLKiM&s=10",
      tags: "picture",
    }
  ] ,
  }


  handleSearchSubmit = (searchValue)=>{

  }
  render(){
    return(
      <>
        <Searchbar onSubmit={this.handleSearchSubmit} />
        <ImageGallery images={this.state.images}/>
      </>
    )
  }

}

export default App