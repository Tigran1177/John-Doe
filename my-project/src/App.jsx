import { Abouth } from "./components/Abouth"
import { Header } from "./components/Header"
import { Home } from "./components/Home"
import { Mail } from "./components/Mail"
import { Photo } from "./components/Photos"
import { Foother } from "./components/Foother"
function App() {

  return (
    <div>
     <Header/>
<div className="ml-112">

     <Home/>
     <Abouth/>
     <Photo/>
     <Mail/>
     <Foother/>
</div>
    </div>
  )
}

export default App
