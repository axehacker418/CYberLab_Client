// import React from 'react'
// import Header from './components/Header'
// import Home from './pages/Home'
// import Footer from './components/Footer'
// import Login from './pages/Login';
// import Register from './pages/Register';

// import {
//   Routes,
//   Route,
// } from "react-router-dom";
// import Profile from './pages/Profile';
// import About from './pages/About';
// import Cpassword from './pages/Cpassword';
// import Exp1Lab from './labs/Exp1Lab';
// import Exp2Lab from './labs/Exp2Lab';
// import Exp3Lab from './labs/Exp3Lab';
// import Exp4Lab from './labs/Exp4Lab';
// import Exp5Lab from './labs/Exp5Lab';
// import Cyberlab from './pages/Cyberlab';
// // import CommandManager from './labs/Commandmanager';
// import Manual1 from './Manual/Manual1';
// import Manual2 from './Manual/Manual2';
// import Manual3 from './Manual/Manual3';
// import Manual4 from './Manual/Manual4';
// import Manual5 from './Manual/Manual5';
// // import Lab from './Manual/Lab';



// const App = () => {
//   return (
//     <>
//     <Header/>
//     <Routes> 
//       <Route path="/" element ={<Home/>}/>
//       <Route path="/login" element ={<Login/>}/>
//       <Route path="/register" element ={<Register/>}/>
//       <Route path="/Profile" element={<Profile />}/>
//       <Route path="/about" element={<About/>}/>
//       <Route path="/Cpassword" element={<Cpassword/>}/> 
//       <Route path='/Exp1Lab' element={<Exp1Lab/>}/>
//       <Route path="/cyberlab" element={<Cyberlab />} />
//       <Route path='/Exp2Lab' element={<Exp2Lab/>}/>
//       <Route path='/Exp3Lab' element={<Exp3Lab/>}/>
//       <Route path='/Exp4Lab' element={<Exp4Lab/>}/>
//       <Route path='/Exp5Lab' element={<Exp5Lab/>}/>
//       {/* <Route path='/cmdmngr' element={<CommandManager/>}/> */}
//       <Route path='/manual1' element={<Manual1/>}/>
//       <Route path='/manual2' element={<Manual2/>}/>
//       <Route path='/manual3' element={<Manual3/>}/>
//       <Route path='/manual4' element={<Manual4/>}/>
//       <Route path='/manual5' element={<Manual5/>}/>
//       {/* <Route path='/lab' element={<Lab/>}/> */}
      

//     </Routes>
//     <Footer/>
//     </>
//   )
// }

// export default App










import React, { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import Login from './pages/Login';
import Register from './pages/Register';

import {
  Routes,
  Route,
} from "react-router-dom";
import Profile from './pages/Profile';
import About from './pages/About';
import Cpassword from './pages/Cpassword';
import Exp1Lab from './labs/Exp1Lab';
import Exp2Lab from './labs/Exp2Lab';
import Exp3Lab from './labs/Exp3Lab';
import Exp4Lab from './labs/Exp4Lab';
import Exp5Lab from './labs/Exp5Lab';
import Cyberlab from './pages/Cyberlab';
// import CommandManager from './labs/Commandmanager';
import Manual1 from './Manual/Manual1';
import Manual2 from './Manual/Manual2';
import Manual3 from './Manual/Manual3';
import Manual4 from './Manual/Manual4';
import Manual5 from './Manual/Manual5';
// import Lab from './Manual/Lab';

const App = () => {
  // 👇 State to control About section inside Home.jsx
  const [showAbout, setShowAbout] = useState(false);

  return (
    <>
      <Header />
      <Routes>
        {/* ✅ Pass props to Home so About section opens when footer button is clicked */}
        <Route
          path="/"
          element={
            <Home
              showAboutFromFooter={showAbout}
              onAboutClose={() => setShowAbout(false)}
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/Cpassword" element={<Cpassword />} />
        <Route path='/Exp1Lab' element={<Exp1Lab />} />
        <Route path="/cyberlab" element={<Cyberlab />} />
        <Route path='/Exp2Lab' element={<Exp2Lab />} />
        <Route path='/Exp3Lab' element={<Exp3Lab />} />
        <Route path='/Exp4Lab' element={<Exp4Lab />} />
        <Route path='/Exp5Lab' element={<Exp5Lab />} />
        {/* <Route path='/cmdmngr' element={<CommandManager/>}/> */}
        <Route path='/manual1' element={<Manual1 />} />
        <Route path='/manual2' element={<Manual2 />} />
        <Route path='/manual3' element={<Manual3 />} />
        <Route path='/manual4' element={<Manual4 />} />
        <Route path='/manual5' element={<Manual5 />} />
        {/* <Route path='/lab' element={<Lab/>}/> */}
      </Routes>
      <Footer onAboutClick={() => setShowAbout(true)} />
    </>
  );
}

export default App;
