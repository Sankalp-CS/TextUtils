
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
import About from './components/About';
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  const [mode,setmode] =useState('light');

  const [alert,setalert] = useState(null);

  const showAlert = (message,type)=>{
    setalert({
      msg:message,
      type:type
    })
    setInterval(()=>{
      showAlert(null);
    },1500);
  }

  const toggleMode=()=>{
    if(mode==='light'){
      setmode('dark');
      document.body.style.backgroundColor='#042743';
      showAlert("Dark mode is enabled","success");
    }else{
      setmode('light');
      document.body.style.backgroundColor='white';
      showAlert("Light mode is enabled","success");
    }
  }
  return (
    <>
    <BrowserRouter>
    <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode}/>
    <Alert alert={alert}/>
    <div className='container my-3'>
      
        <Routes>
          <Route path='/' element={<Textform showAlert={showAlert} 
          heading="Enter the text to analyze below" 
          mode={mode}/>}></Route>
          <Route path='/about' element={<About/>}></Route>
        </Routes>
        </div>
      </BrowserRouter>
    
    </>
  );
}

export default App;
