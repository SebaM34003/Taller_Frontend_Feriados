import { Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomeContainer from './containers/HomeContainer';
import ImplementationContainer from './containers/ImplementationContainer';

function App() {
  return (
    <>
      <NavigationBar />

      {/* Definimos las dos rutas que exige la pauta. */}
      <Routes>
        <Route path="/" element={<HomeContainer />} />
        <Route path="/implementacion" element={<ImplementationContainer />} />
      </Routes>
    </>
  );
}

export default App;
