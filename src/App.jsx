import {Navbar} from "@/layout/Navbar"
import {Home} from "@/sections/Home"
import {About} from "@/sections/About"
import {Proyects} from "@/sections/Proyects"
import {Experience} from "@/sections/Experience"
import {Contact} from "@/sections/Contact"
import {Footer} from "@/layout/Footer"
function App() {

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar/>
      <main>
        <Home/>
        <About/>
        <Proyects/>
        <Experience/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  )
}

export default App
