import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import AppRouter from './router/Router.jsx'

function App() {
  return (
    <>
      <div className='container'>
        <Header />
        <AppRouter />
      </div>
      <Footer />
    </>
  )
}

export default App
