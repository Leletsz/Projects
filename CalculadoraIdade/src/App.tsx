import { useState } from 'react'
import './App.css'

interface resultprops{
  name: string,
  idade: number
}

function App() {
  const [name, setName] = useState("")
  const [idade, setIdade] = useState("")
  const [result, setResult] = useState<resultprops>()

  function handleSubmit(){
   let nowDate = new Date().getFullYear()

    if (!name || !idade) {
      alert("Preencha todos os campos antes de continuar!")
      return
    }

    setResult({
      name: name, 
      idade: nowDate - Number(idade)
    })

    setName("")
    setIdade("")
  }
  return (
    <>
      <div className='container'>
        <h1>Descubra sua idade</h1>
        <section className='container-input'>
          <label htmlFor="">Qual seu nome?</label>
          <input type="text" className='input' value={name} onChange={(ev)=>setName(ev.target.value)} placeholder='Digite seu nome:'/>
          <label htmlFor="">Qual seu ano de nascimento?</label>
          <input type="text" className='input' value={idade} onChange={(ev)=>setIdade(ev.target.value)} placeholder='Digite o ano de nascimento:'/>
          <button onClick={handleSubmit}>Descobrir idade</button>
        </section>
        {result && (<h2>{result?.name} você tem: {result?.idade} anos</h2>)}
      </div>
    </>
  )
}

export default App
