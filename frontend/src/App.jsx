import React from 'react'

import Sidebar from './Sidebar.jsx';
import ChatWindow from './ChatWindow.jsx';
import { MyContext } from './MyContext.jsx';
import { useState } from 'react';
import './App.css'

function App() {
  const[prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);

const providerValues = {
  prompt, setPrompt,
  reply,setReply
};//passing value 
  return (
  <div className='app'>
    <MyContext.Provider value={providerValues}>
    <Sidebar />
    <ChatWindow />
    </MyContext.Provider>
  </div>
  )
}

export default App
