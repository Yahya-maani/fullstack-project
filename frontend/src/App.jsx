import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import NavigationBar from './Components/NavigationBar.jsx';
import Bienvenue from './Components/Bienvenue.jsx';
import VoitureListe from './Components/VoitureListe.jsx';
import Voiture from './Components/Voiture.jsx';
import Footer from './Components/Footer.jsx';

function App() {
    const marginTop = { marginTop: "20px" };

    return (
        <Router>
            <div className="App">
                <NavigationBar />
                <Container>
                    <Row>
                        <Col lg={12} style={marginTop}>
                            <Routes>
                                <Route path="/" element={<Bienvenue />} />
                                <Route path="/add" element={<Voiture />} />
                                <Route path="/edit/:id" element={<Voiture />} />
                                <Route path="/list" element={<VoitureListe />} />
                            </Routes>
                        </Col>
                    </Row>
                </Container>
                <Footer />
            </div>
        </Router>
    );
}

export default App;