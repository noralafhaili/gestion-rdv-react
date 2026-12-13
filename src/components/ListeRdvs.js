import React, { Component } from "react";
class ListeRdvs extends Component {
    constructor(props) {
        super(props);
        this.state = {
            afficherListe: true
        };}
    render() {
        return (
            <div>
                <h2>Liste des rendez-vous</h2>
                <button
                    onClick={() => this.setState({
                        afficherListe: !this.state.afficherListe})}>
                    Afficher / Masquer</button>
                {this.state.afficherListe && (
                    <div>
                        {this.props.rdvs.length === 0 ? (
                            <p>Aucun rendez-vous</p>
                        ) : (
                            this.props.rdvs.map((rdv, index) => (
                                <div key={index}>
                                    <p>Patient : {rdv.patient}</p>
                                    <p>Date : {rdv.date}</p>
                                    <p>Heure : {rdv.heure}</p>
                                    <button
                                        onClick={() =>
                                            this.props.onSupprimer(index)
                                        }>
                                        Supprimer
                                    </button>
                                    <hr />
                                </div>
                            ))
                             )}
                    </div>
                )}
            </div>
        );
    }
}
export default ListeRdvs;