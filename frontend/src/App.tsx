import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import Home from "./pages/home";
import GeneratePage from "./pages/generate";
import ResultPage from "./pages/result";

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/generate" element={<GeneratePage />} />
                <Route path="/result" element={<ResultPage />} />
            </Route>
        </Routes>
    );
}
