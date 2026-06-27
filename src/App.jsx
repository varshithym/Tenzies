import React , { useState,useRef,useEffect } from 'react'
import Die from './components/Die'
import Confetti from 'react-confetti'
import {nanoid} from 'nanoid'

import './App.css'

 
export default function App(){
  const [num, setNum] = useState(()=> generateAllNewDice())
  const gameWon = num.every(die=>die.isHeld) && num.every(die=>die.value === num[0].value)
  useEffect(()=>{
    if(gameWon){
      buttonRef.current.focus()
    }
  },[gameWon])
  const buttonRef = useRef(null)
  console.log(buttonRef);
  
  function generateAllNewDice(){
    // const NewDice = []
    // for(let i=0; i<10; i++ ){
    //   const randomNumber = Math.ceil(Math.random()*6)
    //   NewDice.push(randomNumber)
    // }
    // return NewDice
    return new Array(10)
    .fill(0)
    .map(()=>({
      value : Math.ceil(Math.random()*6), 
      isHeld:false,
      id:nanoid()
    }))
}
function rollDice(){
 if(!gameWon){
   setNum(prev=>prev.map(die=>
    die.isHeld ? 
      die:
      {...die, value: Math.ceil(Math.random()*6)}
  ))
 }else{
  setNum(generateAllNewDice)
 }
}
function hold(id){
  setNum(prev => {
    return prev.map(die => {
      return die.id === id ? 
      {...die, isHeld:!die.isHeld} : 
      die
    })
  })
}

const diceElements = num.map(number => <Die 
  key = {number.id} 
  value={number.value} 
  isHeld={number.isHeld}
   hold={hold}
   id={number.id}
   />)
 

  return(
    <main>
      { gameWon && <Confetti/>}
      <div aria-live='polite' className='sr-only'>{gameWon && <p>you won go for next game</p>}</div>
      <h1 className='title'>
        Tenzies
      </h1>
      <p className='instructions'>Roll until all dice are the same, Click each die to freeze it at current value between rolls</p>
      <div className='die-container'>
       {diceElements}
        
      </div>
      <button ref={buttonRef} onClick={rollDice} className='roll-dice'>{gameWon ? "NewGame" : "Roll"}</button>
    </main>
  )
}

