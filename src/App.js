import React, { useState } from "react";
import FormRdv from "./components/FormRdv";
import ListeRdvs from "./components/ListeRdvs";
function App() {
    const [patients, setPatients] = useState([
        { id: 1, nom: "Amine El Fassi" },
        { id: 2, nom: "Sara Bennani" },
        { id: 3, nom: "Youssef Alaoui" }
    ]);
    const [rdvs, setRdvs] = useState([]);
    const handleAjouter = (rdv) => {
        setRdvs([...rdvs, rdv]);
    };
    const handleSupprimer = (index) => {
        setRdvs(rdvs.filter((rdv, i) => i !== index));
    };
    return (
        <div>
            <h1>Gestion des rendez-vous</h1>
            <FormRdv
                patients={patients}
                onAjouter={handleAjouter}/>
            <ListeRdvs
                rdvs={rdvs}
                onSupprimer={handleSupprimer}/>
        </div>
    );
}
export default App;