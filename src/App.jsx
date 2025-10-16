import { useState } from 'react'
import './App.css'

export const App = () => {
  return (
      <div className="border">
        Dobozok - App
        <BoxComponent hatterSzin="green" kiindulo={2}/>
        <BoxComponent hatterSzin="blue" kiindulo={4}/>
        <BoxComponent hatterSzin="red" kiindulo={6}/>
      </div>
  )
}


const BoxComponent =({ hatterSzin, kiindulo,})=> {
  const [getSzamlalo, setSzamlalo] = useState(kiindulo);
  return (
    <div
      style={{ width: "150px", height: "150px", backgroundColor: hatterSzin }}
      className="p-2 m-5 rounded d-flex text-center justify-content-center align-items-center"
      onClick={() => setSzamlalo(getSzamlalo + 1)}
    >
      
      <h1>{getSzamlalo}</h1>
    </div>
  );
}
export default App
