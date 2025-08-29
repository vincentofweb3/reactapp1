// import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import Footer from './components/Footer';
import Copyright from './components/Copyright';

function App() {
  return (
    <div className="body">
      <div className='Navbar'>
      <Navbar />
      </div>
      
      <div className='content'>

      <div  className='Sidebar'>
      <Sidebar />
      </div>

      <div className='Hero'>  
      <Hero />
      </div>
      </div>

      <div className='Footer'>
        <Footer />
      </div>
      <div className='copy'>
        <Copyright />
      </div>

    </div>
  );
}

export default App;




      // {/* <header className="App-header">
      //   <img src={logo} className="App-logo" alt="logo" />
      //   <p>
      //     Edit <code>src/App.js</code> and save to reload.
      //   </p>
      //   <a
      //     className="App-link"
      //     href="https://reactjs.org"
      //     target="_blank"
      //     rel="noopener noreferrer"
      //   >
      //     Learn React
      //   </a>
      // </header> */}