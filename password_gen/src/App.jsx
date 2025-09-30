import { useCallback, useState, useEffect, useRef } from 'react'

function App() {
  const [length,setLength] = useState(8)
  const [numAllowed,setNumAllowed] = useState(false)
  const [charAllowed,setcharAllowed] = useState(false)
  const [password,setPassword] = useState("")

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPZRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numAllowed) str += "0123456789";
    if(charAllowed) str+= "!@#$%^&*"

    for (let i = 1; i <=length; i++) {
      let char = Math.floor(Math.random() * str.length +1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length,numAllowed,charAllowed,setPassword])

  let passwordRef = useRef(null)

  const copyToClipBoard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(() => generatePassword() ,[length,numAllowed,charAllowed,generatePassword])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-700 text-orange-500'>
      <h1 className='text-2xl text-center mb-3'>Password Generator</h1>
      <div className='flex shadow overflow-hidden rounded-lg mb-4'>
        <input
         type="text"
         ref = {passwordRef}
         readOnly
         value={password}
         className='cursor-not-allowed w-full font-medium text-xl text-orange-500 bg-gray-300  py-1 px-3 outline-none'
         placeholder='Password'

         />
         <button 
         className='cursor-pointer bg-blue-700 hover:bg-blue-800 active:bg-blue-950 text-white px-3 py-1 shrink-0 outline-none'
         onClick={copyToClipBoard}
         >Copy</button>
      </div>
        <div className="flex text-sm gap-x-8">
          <div className="flex items-center gap-x-1">
            <input 
            type="range"
            min={8}
            max={40}
            id='range'
            className='cursor-pointer'
            value={length}
            onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="range">Length : {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox" 
            defaultChecked = {numAllowed}
            id="numberInput"
            className='cursor-pointer'
            onChange={() => {
              setNumAllowed((prev) => !prev)
            }}
            />
            <label htmlFor="numberInput" className='cursor-pointer'>Number</label>

          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox" 
            defaultChecked = {charAllowed}
            id="charInput"
            className='cursor-pointer'
            onChange={() => {
              setcharAllowed((prev) => !prev)
            }}
            />
            <label htmlFor="charInput" className='cursor-pointer'>Characters</label>

          </div>
        </div>
    </div>
    </>
  )
}

export default App
