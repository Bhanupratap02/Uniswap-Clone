import '../styles/globals.css'
import {NavBar} from "../components/index";
import {SwapTokenContextProvider} from "../context/SwapContext"
const MyApp = ({ Component, pageProps }) => (
  <div className='container'>
  <SwapTokenContextProvider>
      <NavBar />
      <Component {...pageProps} />
  </SwapTokenContextProvider>
  
  </div>
);

export default MyApp
