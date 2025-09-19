
import { Suspense } from 'react'
import './App.css'
import Countrys from './components/Countrys/Countrys'




const countriesPromise = fetch('https://openapi.programming-hero.com/api/all').then(res => res.json())


function App() {
  return (
    <>
      
      <Suspense fallback={<p> loading...........................</p>}>
              <Countrys countriesPromise={countriesPromise}> </Countrys>
      </Suspense>

    </>
  )
}
export default App
