import "./App.css";
import BatteriesPage from "./pages/BatteriesPage";

const App = () => {
    return (
        <div className="bg">
            <header>
                <img src="/logo.png" alt="logo" />
            </header>
            <h1>Batteries API</h1>
            <BatteriesPage />
        </div>
    );
};

export default App;
