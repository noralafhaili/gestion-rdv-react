import React, { useState } from "react";
function FormRdv({ patients, onAjouter }) {
    const [patient, setPatient] = useState("");
    const [date, setDate] = useState("");
    const [heure, setHeure] = useState("");
    const ajouterRdv = () => {
        if (patient === "" || date === "" || heure === "") {
            alert("Veuillez remplir tous les champs");
            return;
        }
        onAjouter({
            patient: patient,
            date: date,
            heure: heure
        });
        setPatient("");
        setDate("");
        setHeure("");
    };
    return (
        <div>
            <h2>Ajouter un rendez-vous</h2>
            <label>Patient :</label>
            <select
                value={patient}
                onChange={(e) => setPatient(e.target.value)}>
                <option value="">Choisir un patient</option>
                {patients.map((p) => (
                    <option key={p.id} value={p.nom}>
                        {p.nom}
                    </option>
                ))}
            </select>
            <br /><br />
            <label>Date :</label>
            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}/>
            <br /><br />
            <label>Heure :</label>
            <input
                type="time"
                value={heure}
                onChange={(e) => setHeure(e.target.value)}/>
            <br /><br />
            <button onClick={ajouterRdv}>
                Ajouter
            </button>
        </div>
    );}
export default FormRdv;