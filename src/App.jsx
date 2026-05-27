import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Header } from "./navs/Header"
import { Home } from "./navs/HOme"
import { Login } from "./navs/Login"
import { Update } from "./navs/Update"
import { EmpRecord } from "./empData/EmpRecord"
import { Register } from "./navs/Register"

function App() {

  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/update/:id" element={<Update/>}/>
          <Route path="/emprecord" element={<EmpRecord/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
