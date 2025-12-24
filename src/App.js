import { Routes, Route } from 'react-router-dom';
import Login from './Components/Login/Login';
import Signup from './Components/Login/Signup';
import SeekerDetails from './Components/Login/SeekerDetails';
import RecruiterSetup from './Components/Login/RecruiterSetup';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/SeekerDetails" element={<SeekerDetails/>} />
      <Route path="/RecruiterSetup" element={<RecruiterSetup/>} />
      
    </Routes>
  );
}

export default App;
