import {Navbar} from "@/layout/Navbar"
import {Home} from "@/sections/Home"
import {About} from "@/sections/About"
import {Proyects} from "@/sections/Proyects"
import {Experience} from "@/sections/Experience"
import {Contact} from "@/sections/Contact"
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
    </div>
  )
}

export default App
