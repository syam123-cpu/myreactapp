import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Message from './Child/Home'
// import ParentComponent from './Child/propDrilling'
import Home from './Context/Home'
import BioProvider from './Context/BioProvider'

function App() {
  // const learner="Syam";
const [count,setCount]=usestate(0);
function expensivetask(){
  console.log("Inside the Expensive task")
  for(let i=0; i<=1000000000;i++){}
    return num*2
  
  let doubleValue=expensivetask(4)
}
 let doubleValue=expensivetask(4)
  return (
    <>
      {/* <Message name={learner}></Message>
      <BioProvider>
      <Home/>
      </BioProvider>
      </> */}
      <div>
        <button onClick={}></button>
      </div>
      
  )
    </>

export default App