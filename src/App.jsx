import './App.css'
import Header from './Components/Header'
import Subject from './Components/Subject'

function App() {

  return (
    <>
    <div className='bg-slate-100 flex flex-col items-center min-h-screen pt-10 pb-10'>
      <Header/>
      <Subject/>
    </div>
    </>
  )
}

export default App
