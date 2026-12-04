import './App.css';
import Footer from './Footer/footer';
import Header from './Header/header';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';

const App = () => {
  return (
    <div className="content">
      <Header></Header>
      <BrowserRouter>
        <AppRoutes></AppRoutes>
        {/* <UserRegistration></UserRegistration> */}
        {/* <Home></Home> */}

        {/* <Login></Login> */}

        {/* <ProductList></ProductList> */}
      </BrowserRouter>

      <Footer></Footer>
    </div>
  );
};

export default App;
