import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const MONTH = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]

const DAY = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]

 const DAY_LETTER = DAY.map(day => (day[0]));
 console.log(DAY_LETTER);

function Day({jour, className}){
  return <div className={className}>{jour}</div>
}

function App() {
  const ROW = []
for (let i = 1 ; i < 32 ; i++) {
    ROW.push(<Day jour={i} className="backgroundOrange" key={i}/>)
}

return (
  <>
  <article className='card'> <Day className="month" jour={MONTH[9]} key={MONTH[9]}/> </article>
  <section className='grid-7'>
    {DAY_LETTER.map((days, index)=>
      <Day className="month" jour={days} key={index}/>
    )} </section>
  <section className='grid-7 days'>{ROW}</section>
  </> 
)
}

export default App
