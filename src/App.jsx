import { Route, Routes } from "react-router-dom"
import Students from "./components/students/Students"
import SingleRoute from "./page/SingleRoute"

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Students/>}/>
        <Route path="/student/:id" element={<SingleRoute/>}/>
      </Routes>
    </div>
  )
}

export default App
