import React, { Component } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faUndo } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import MyToast from './MyToast.jsx';

export default class Voiture extends Component {
    constructor(props) {
        super(props);
        this.state = {
            id: '',
            marque: '',
            modele: '',
            couleur: '',
            immatricule: '',
            annee: '',
            prix: '',
            show: false,
            message: '',
            type: 'success'
        };
        this.voitureChange = this.voitureChange.bind(this);
        this.submitVoiture = this.submitVoiture.bind(this);
        this.resetVoiture = this.resetVoiture.bind(this);
    }

    componentDidMount() {
        const id = this.props.params?.id;
        if (id) {
            axios.get(`http://localhost:8082/api/voitures/${id}`)
                .then(response => {
                    const voiture = response.data;
                    this.setState({
                        id: voiture.id,
                        marque: voiture.marque,
                        modele: voiture.modele,
                        couleur: voiture.couleur,
                        immatricule: voiture.immatricule,
                        annee: voiture.annee,
                        prix: voiture.prix
                    });
                })
                .catch(error => console.log(error));
        }
    }

    voitureChange(event) {
        this.setState({ [event.target.name]: event.target.value });
    }

    submitVoiture(event) {
        event.preventDefault();
        const voiture = {
            marque: this.state.marque,
            modele: this.state.modele,
            couleur: this.state.couleur,
            immatricule: this.state.immatricule,
            annee: this.state.annee,
            prix: this.state.prix
        };

        if (this.state.id) {
           axios.put(`http://localhost:8082/api/voitures/${this.state.id}`, voiture)
                .then(response => {
                    this.setState({ 
                        show: true, 
                        message: "Voiture modifiée avec succès.",
                        type: "info"
                    });
                    setTimeout(() => this.setState({ show: false }), 3000);
                    setTimeout(() => this.props.navigate('/list'), 3000);
                })
                .catch(error => console.log(error));
        } else {
            axios.post("http://localhost:8082/api/voitures", voiture)
                .then(response => {
                    this.setState({ 
                        show: true, 
                        message: "Voiture ajoutée avec succès.",
                        type: "success"
                    });
                    setTimeout(() => this.setState({ show: false }), 3000);
                    this.resetVoiture();
                })
                .catch(error => console.log(error));
        }
    }

    resetVoiture() {
        this.setState({
            marque: '',
            modele: '',
            couleur: '',
            immatricule: '',
            annee: '',
            prix: ''
        });
    }

    render() {
        const marginTop = { marginTop: "20px" };
        
        return (
            <div>
                <div style={{ display: this.state.show ? "block" : "none" }}>
                    <MyToast children={{ show: this.state.show, message: this.state.message, type: this.state.type }} />
                </div>
                <Card className="border border-dark bg-dark text-white" style={marginTop}>
                    <Card.Header>
                        <FontAwesomeIcon icon={faSave} /> {this.state.id ? "Modifier Voiture" : "Ajouter Voiture"}
                    </Card.Header>
                    <Form onSubmit={this.submitVoiture} id="voitureFormId">
                        <Card.Body>
                            <Row>
                                <Form.Group as={Col} controlId="formGridMarque">
                                    <Form.Label>Marque</Form.Label>
                                    <Form.Control 
                                        required
                                        type="text"
                                        name="marque"
                                        value={this.state.marque}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Marque Voiture"
                                    />
                                </Form.Group>
                                <Form.Group as={Col} controlId="formGridModele">
                                    <Form.Label>Modèle</Form.Label>
                                    <Form.Control 
                                        required
                                        type="text"
                                        name="modele"
                                        value={this.state.modele}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Modèle Voiture"
                                    />
                                </Form.Group>
                            </Row>
                            <Row>
                                <Form.Group as={Col} controlId="formGridCouleur">
                                    <Form.Label>Couleur</Form.Label>
                                    <Form.Control 
                                        required
                                        type="text"
                                        name="couleur"
                                        value={this.state.couleur}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Couleur"
                                    />
                                </Form.Group>
                                <Form.Group as={Col} controlId="formGridImmatricule">
                                    <Form.Label>Immatriculation</Form.Label>
                                    <Form.Control 
                                        required
                                        type="text"
                                        name="immatricule"
                                        value={this.state.immatricule}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Immatriculation"
                                    />
                                </Form.Group>
                            </Row>
                            <Row>
                                <Form.Group as={Col} controlId="formGridAnnee">
                                    <Form.Label>Année</Form.Label>
                                    <Form.Control 
                                        required
                                        type="number"
                                        name="annee"
                                        value={this.state.annee}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Année"
                                    />
                                </Form.Group>
                                <Form.Group as={Col} controlId="formGridPrix">
                                    <Form.Label>Prix (DH)</Form.Label>
                                    <Form.Control 
                                        required
                                        type="number"
                                        name="prix"
                                        value={this.state.prix}
                                        onChange={this.voitureChange}
                                        className="bg-dark text-white"
                                        placeholder="Entrez Prix"
                                    />
                                </Form.Group>
                            </Row>
                        </Card.Body>
                        <Card.Footer style={{ textAlign: "right" }}>
                            <Button size="sm" variant="success" type="submit">
                                <FontAwesomeIcon icon={faSave} /> Submit
                            </Button>
                            {' '}
                            <Button size="sm" variant="info" type="button" onClick={this.resetVoiture}>
                                <FontAwesomeIcon icon={faUndo} /> Reset
                            </Button>
                        </Card.Footer>
                    </Form>
                </Card>
            </div>
        );
    }
}