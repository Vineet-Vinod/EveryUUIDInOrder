import { useState } from 'react'
import Navbar from './components/Navbar'
import Scrollbar from './components/Scrollbar'
import UUID from './components/UUID'

export default function App() {
  const [startNum, setStartNum] = useState(BigInt(0));

  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar />
      <div className='flex flex-row grow'>
        <UUID startNum={startNum} />
        <Scrollbar setStartNum={setStartNum} />
      </div>
    </div>
  )
}
