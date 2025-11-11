import { useState, type FormEvent } from 'react'
import './App.css'
import logo from "./assets/logo.png"

interface InfoProps{
  title: String;
  gasolina: string | number;
  alcool: string | number;
}

function App() {
  const [gasolinaInput, setGasolinaInput] = useState(0)
  const [alcoolInput, setAlcoolInput] = useState(0)
  const [info, setInfo] = useState<InfoProps>()
  
  function calcular(ev:FormEvent){
    ev.preventDefault();
    let calc = (alcoolInput / gasolinaInput);
    if (calc <= 0.7){
      setInfo({
        title: "Compensa usar álcool!",
        gasolina: format(gasolinaInput),
        alcool: format(alcoolInput)
      })
    }else{
      setInfo({
        title: "Compensa usar gasolina!",
        gasolina: format(gasolinaInput),
        alcool: format(alcoolInput)
      })
    }
    function format(value: number){
      let valueformat = value.toLocaleString("pt-br",{
        style: "currency",
        currency: "BRL"
      })
      return valueformat;
    }
  }
  return (
    <>
      <main className='container'>
        <img src={logo} alt="Logo do posto de combustivel" className='logo'/>
        <h1 className='title'>Qual melhor opção?</h1>
        <form onSubmit={calcular} className='form'>

          <label htmlFor="">Álcool (Preço por litro):</label>

          <input 
          type="number" 
          onChange={(ev) => setAlcoolInput(Number(ev.target.value))} className='input' 
          placeholder='Ex: 3,49' 
          min="1" 
          step="0.01"
          
          required/>

          <label htmlFor="">Gasolina (Preço por litro):</label>
          <input 
          type="number" 
          onChange={(ev) => setGasolinaInput(Number(ev.target.value))} className='input' 
          placeholder='Ex: 6,49' 
          min="1" 
          step="0.01" 
          
          required/>

          <input type="submit" className='button' value="Calcular"/>
        </form>
        {info && Object.keys(info).length > 0 && (
          <section className='result'>
          <h2 className='result-title'>{info.title}</h2>
          <span>Álcool {info.alcool}</span>
          <span>Gasolina {info.gasolina}</span>
          </section>
        )}
        
      </main>
    </>
  )
}
export default App
