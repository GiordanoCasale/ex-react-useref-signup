import React, { useState, useRef } from 'react';


const Form = () => {
    // Stringhe con i caratteri validi per la validazione password
    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

    // useRef per campi non controllati (non aggiornano lo stato ad ogni digitazione)
    const fullNameRef = useRef(null);
    const specializationRef = useRef(null);
    const experienceRef = useRef(null);

    // useState per i campi controllati che necessitano validazione in tempo reale
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [description, setDescription] = useState('');

    // Messaggi da mostrare sotto gli input per feedback validazione
    const [usernameMsg, setUsernameMsg] = useState('');
    const [passwordMsg, setPasswordMsg] = useState('');
    const [descriptionMsg, setDescriptionMsg] = useState('');

    // Booleani per tenere traccia se ogni campo è valido
    const [usernameValid, setUsernameValid] = useState(false);
    const [passwordValid, setPasswordValid] = useState(false);
    const [descriptionValid, setDescriptionValid] = useState(false);

    // Messaggio di errore generale in caso di submit con campi non validi
    const [submitError, setSubmitError] = useState('');

    // Funzione per validare Username in tempo reale
    // Deve essere alfanumerico e almeno 6 caratteri
    const validateUsername = (value) => {
        // Regex per controllare se sono solo lettere o numeri
        const isAlphanumeric = /^[a-zA-Z0-9]+$/.test(value);

        if (value.length >= 6 && isAlphanumeric) {
            setUsernameMsg('✅ Username valido');
            setUsernameValid(true);
        } else {
            setUsernameMsg('❌ Solo caratteri alfanumerici, minimo 6 caratteri');
            setUsernameValid(false);
        }
        setUsername(value); // Aggiorna lo stato con il valore corrente
    };

    // Funzione per validare Password in tempo reale
    // Minimo 8 caratteri, almeno 1 lettera, 1 numero e 1 simbolo
    const validatePassword = (value) => {
        let hasLetter = false;
        let hasNumber = false;
        let hasSymbol = false;

        // Controlla ogni carattere per verificare se rientra nelle categorie
        for (let char of value) {
            if (letters.includes(char)) hasLetter = true;
            else if (numbers.includes(char)) hasNumber = true;
            else if (symbols.includes(char)) hasSymbol = true;
        }

        if (value.length >= 8 && hasLetter && hasNumber && hasSymbol) {
            setPasswordMsg('✅ Password valida');
            setPasswordValid(true);
        } else {
            setPasswordMsg('❌ Minimo 8 caratteri, 1 lettera, 1 numero, 1 simbolo');
            setPasswordValid(false);
        }
        setPassword(value); // Aggiorna lo stato password
    };

    // Funzione per validare Descrizione in tempo reale
    // Deve essere tra 100 e 1000 caratteri (spazi iniziali/finali esclusi)
    const validateDescription = (value) => {
        const trimmed = value.trim(); // Rimuove spazi iniziali/finali

        if (trimmed.length >= 100 && trimmed.length <= 1000) {
            setDescriptionMsg('✅ Descrizione valida');
            setDescriptionValid(true);
        } else {
            setDescriptionMsg('❌ Deve contenere tra 100 e 1000 caratteri');
            setDescriptionValid(false);
        }
        setDescription(value); // Aggiorna stato descrizione
    };

    // Funzione chiamata al submit del form
    // Valida tutti i campi, anche quelli non controllati
    const handleSubmit = (e) => {
        e.preventDefault(); // Previene refresh pagina

        // Recupera valori da campi non controllati tramite ref
        const fullName = fullNameRef.current.value.trim();
        const specialization = specializationRef.current.value;
        const experience = experienceRef.current.value;

        const trimmedDesc = description.trim(); // Trima descrizione

        const errors = [];

        // Validazioni per i campi non controllati
        if (!fullName) errors.push('Il nome completo è obbligatorio.');
        if (!specialization) errors.push('La specializzazione è obbligatoria.');
        if (!experience || Number(experience) <= 0) {
            errors.push('Anni di esperienza deve essere un numero positivo.');
        }

        // Validazioni per i campi controllati (stati già aggiornati)
        if (!usernameValid) errors.push('Username non valido.');
        if (!passwordValid) errors.push('Password non valida.');
        if (!descriptionValid) errors.push('Descrizione non valida.');

        // Se ci sono errori, aggiorna stato submitError per mostrarli
        if (errors.length > 0) {
            setSubmitError(errors.join(' '));
        } else {
            // Altrimenti pulisce messaggio errore e stampa dati in console
            setSubmitError('');
            console.log('✅ Dati inviati:', {
                fullName,
                username,
                password,
                specialization,
                experience: Number(experience),
                description: trimmedDesc,
            });
            alert('Form inviato con successo!');
        }
    };

    return (
        <div className="form-container">
            <h2 className="form-title">Registrazione</h2>

            {/* Messaggio errore generale in rosso, visibile solo se submitError non è vuoto */}
            {submitError && <p className="form-error">{submitError}</p>}

            <form onSubmit={handleSubmit} className="form">
                {/* Campo Nome completo - non controllato */}
                <div className="form-group">
                    <label className="form-label">Nome completo:</label><br />
                    <input type="text" ref={fullNameRef} className="form-input" />
                </div>

                {/* Campo Username - controllato con validazione live */}
                <div className="form-group">
                    <label className="form-label">Username:</label><br />
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => validateUsername(e.target.value)}
                        className="form-input"
                    />
                    {/* Messaggio validazione username, verde se valido, rosso se errore */}
                    <p className={usernameValid ? "valid-msg" : "error-msg"}>{usernameMsg}</p>
                </div>

                {/* Campo Password - controllato con validazione live */}
                <div className="form-group">
                    <label className="form-label">Password:</label><br />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => validatePassword(e.target.value)}
                        className="form-input"
                    />
                    {/* Messaggio validazione password */}
                    <p className={passwordValid ? "valid-msg" : "error-msg"}>{passwordMsg}</p>
                </div>

                {/* Campo Specializzazione - non controllato */}
                <div className="form-group">
                    <label className="form-label">Specializzazione:</label><br />
                    <select ref={specializationRef} className="form-input">
                        <option value="">-- Seleziona --</option>
                        <option value="Full Stack">Full Stack</option>
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                    </select>
                </div>

                {/* Campo Anni di esperienza - non controllato */}
                <div className="form-group">
                    <label className="form-label">Anni di esperienza:</label><br />
                    <input type="number" ref={experienceRef} className="form-input" />
                </div>

                {/* Campo Descrizione - controllato con validazione live */}
                <div className="form-group">
                    <label className="form-label">Breve descrizione:</label><br />
                    <textarea
                        value={description}
                        onChange={(e) => validateDescription(e.target.value)}
                        className="form-input"
                    />
                    {/* Messaggio validazione descrizione */}
                    <p className={descriptionValid ? "valid-msg" : "error-msg"}>{descriptionMsg}</p>
                </div>

                {/* Bottone invio */}
                <button type="submit" className="form-button">Invia</button>
            </form>
        </div>
    );
};

export default Form;
