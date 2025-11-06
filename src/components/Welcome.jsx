
import Footer from './Footer'
import WelcomeMenu from './WelcomeMenu'

function Welcome() {
  return (
    <div>
        <WelcomeMenu/>
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
          alt="Welcome Banner"
          className="w-full h-auto object-cover rounded-md shadow-md mt-4"
        />

        <Footer/>
      
    </div>
  )
}

export default Welcome
