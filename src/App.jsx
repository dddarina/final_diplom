import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import TrainSelection from './pages/TrainSelection/TrainSelection';
import SearchResultsPage from './pages/SearchResults/SearchResultsPage';
import PassengerInfo from './pages/PassengerInfo/PassengerInfo';
import OrderPayment from './pages/OrderPayment/OrderPayment';
import OrderConfirmation from './pages/OrderConfirmation/OrderConfirmation';
import OrderSuccess from './pages/OrderSuccess/OrderSuccess';


function App() {
    return (
        <BrowserRouter>
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/search" element={<SearchResultsPage />} />
                    <Route path="/train-selection" element={<TrainSelection />} />
                    <Route path="/passenger-info" element={<PassengerInfo />} />
                    <Route path="/order-payment" element={<OrderPayment />} />
                    <Route path="/order-confirmation" element={<OrderConfirmation />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    );
}

export default App;