import { BrowserRouter as Router, Routes, Route } from "react-router";
import './App.css';
import Header from './components/Header';
import Center from './components/Center';
import CenterAfter from './components/CenterAfter';
import CenterThird from './components/CenterThird';
import CenterFour from "./components/CenterFour";
import { Provider } from "react-redux";
import store from "./Global/store";
import Cell from "./components/Cell";

function App() {
  return (
    <Provider store={store}>
      <Router>
         <Header />
        <Center />
        <CenterAfter />
        <CenterThird />
        <CenterFour /> 
        <Cell />

        <Routes>
          <Route path="/shop" element={<h2>Shop Page</h2>} />
          <Route path="/tickets" element={<h2>Tickets Page</h2>} />
          <Route path="/first-team" element={<h2>First Team Page</h2>} />
          <Route path="/club" element={<h2>Club Page</h2>} />
          <Route path="/espai-barca" element={<h2>Espai Barca Page</h2>} />
          <Route path="/barca-teams" element={<h2>Barca Teams Page</h2>} />
          <Route path="/login" element={<h2>Login Page</h2>} />
          {/* <Route path="/cart" element={<Cell/>} /> */}
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
