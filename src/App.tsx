import Buttons from "./components/Buttons"
import Container from "./components/Container"
import Contexts from "./components/Contexts"
import MainForm from "./components/MainForm"
import Stepper from "./components/Stepper"



function App() {
  
  return (
  <Container>
    <Contexts/>
    <Stepper/>
    <MainForm/>
    <Buttons/>
  </Container>
  )
}

export default App
