import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Stats from './components/Stats';
import MainSection from './components/MainSection';
import Steps from './components/Steps';
import Pricing from './components/Pricing';
import Cta from './components/Cta';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <>
      <Navbar cartCount={cartItems.length} />
      <main>
        <Banner />
        <Stats />
        <MainSection cartItems={cartItems} setCartItems={setCartItems} />
        <Steps />
        <Pricing />
        <Cta />
      </main>
      <Footer />

      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
