import { useState } from 'react'
import ShoesStore from './ShoesStore'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <ShoesStore />
    </div>
  )
}

export default App
