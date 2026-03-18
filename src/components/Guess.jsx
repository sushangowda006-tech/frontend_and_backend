import { useState } from "react";

function Guess() {
    const number =2;
    const [guess, setGuess] = useState("");
    const [result, setResult] = useState("Guess it");

    const check = () => {
        if (Number(guess) === number) {
            setResult("Number is Found!");
        } else {
            setResult("Number is Not Found!");
        }
    };

    return (
        <div>
            <h2>Guess Number </h2>

            <input
                type="number"
                onChange={(e) => setGuess(e.target.value)}
            />

            <button onClick={check}>Check</button>
            {result && <p style={{ color: result === "Number is Found!" ? "green" : "red" }}>{result}</p>}


        </div>
    );
}

export default Guess;