import { useState } from "react";

function PrimeChecker() {
    const [num, setNum] = useState("");
    const [result, setResult] = useState("");

    const checkPrime = () => {
        const number = Number(num);

        if (number <= 1) {
            setResult("Not Prime");
            return;
        }

        let isPrime = true;

        for (let i = 2; i < number; i++) {
            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            setResult("Prime");
        } else {
            setResult("Not Prime");
        }
    };

    return (
        <div>
            <h2>Prime Number Checker</h2>

            <input
                type="number"
                placeholder="Enter number"
                onChange={(e) => setNum(e.target.value)}
            />

            <button onClick={checkPrime}>Check</button>

            <p>{result}</p>
        </div>
    );
}

export default PrimeChecker;