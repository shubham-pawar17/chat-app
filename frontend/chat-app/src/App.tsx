import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [messages, setMessages] = useState<string[]>(["hii there" , "hii"]);
  const wsRef = useRef();

  useEffect(() =>{
    const ws = new WebSocket("http://localhost:8080");
    ws.onmessage = (event) =>{
      //@ts-ignore
      setMessages (m => [...m , event.data])
    }
    wsRef.current = ws;

    ws.onopen = ()=>{
      ws.send(JSON.stringify({
        type:"join",
        payload:{
          roomId:"red"
        }
      }))
    }

    return ()=>{
      ws.close()
    }
  }, []);

  return (
    <>
    <div className="w-full bg-black">
      <div className='h-[90vh]'>
        <br></br><br></br><br></br>
        {messages.map(message => <div className='m-9'>
          <span className='bg-white text-black rounded-xl p-4 m-8'>{message}
          </span>
          </div>)}
      </div>
      <div className='w-full bg-white flex'>
        <input id="input" className='flex-1 p-4'></input>
        <button onClick={()=>{
          const message = document.getElementById("input")?.value;
          wsRef.current.send(JSON.stringify({
            type: "chat",
            payload :{
              message:message
            }
          }))}} className='bg-purple-600 text-white p-6'>Send Message</button>
      </div>
    </div>
  </>
  )
}

export default App
