import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";

import Rector from "./pages/paneles/Rector";
import Docente from "./pages/paneles/Docente";
import Estudiante from "./pages/paneles/Estudiante";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (
        <BrowserRouter>
            <AuthProvider>

                <Routes>

                    {/* Páginas públicas */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />

                    {/* Panel del rector */}
                    <Route element={<ProtectedRoute rolPermitido="rector" />}>
                        <Route path="/rector" element={<Rector />} />
                    </Route>

                    {/* Panel del docente */}
                    <Route element={<ProtectedRoute rolPermitido="docente" />}>
                        <Route path="/docente" element={<Docente />} />
                    </Route>

                    {/* Panel del estudiante */}
                    <Route element={<ProtectedRoute rolPermitido="estudiante" />}>
                        <Route path="/estudiante" element={<Estudiante />} />
                    </Route>

                </Routes>

            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;