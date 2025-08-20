import Default from "./components/default-export/Default"
import { Named , AnotherNamed } from "./components/named-export/Named"


const App = () =>{
  return (
    <div>
      <Default />
      <Named/>
      <AnotherNamed/>

    </div>
  )
}

export default App
