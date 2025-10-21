import logo from "./logo.svg";
import "./App.css";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Hello from "./components/Hello";
import { AppProvider } from "./Context";
import ContractTheme from "./components/ContractTheme";

function App() {
  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  };
  return (
    <AppProvider>
      <div className="App">
        <ContractTheme />
        <Header />

        <Main />
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;
