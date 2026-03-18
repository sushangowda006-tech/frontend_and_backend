import { useState } from "react";

function PrimeListChecker() {
    const [input, setInput] = useState("");
    const [allNumbers, setAllNumbers] = useState([]);
    const [primes, setPrimes] = useState([]);
    const [nonPrimes, setNonPrimes] = useState([]);

    const checkPrimes = () => {
        // Step 1: Split input and convert to numbers
        const numbers = input.split(",").map(Number);

        const primeNumbers = [];
        const nonPrimeNumbers = [];

        // Step 2: Check each number
        numbers.forEach((num) => {
            if (num <= 1) {
                nonPrimeNumbers.push(num);
                return;
            }

            let isPrime = true;
            for (let i = 2; i < num; i++) {
                if (num % i === 0) {
                    isPrime = false;
                    break;
                }
            }

            if (isPrime) primeNumbers.push(num);
            else nonPrimeNumbers.push(num);
        });

        // Step 3: Update state
        setAllNumbers(numbers);
        setPrimes(primeNumbers);
        setNonPrimes(nonPrimeNumbers);
    };

    return (
        <div>
            <h2>Prime Number List Checker</h2>

            <input
                type="text"
                placeholder="Enter numbers separated by commas"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button onClick={checkPrimes}>Check Primes</button>

            <div style={{ marginTop: "20px" }}>
                <p><strong>All Numbers:</strong> {allNumbers.join(", ")}</p>
                <p style={{ color: "green" }}><strong>Prime Numbers:</strong> {primes.join(", ")}</p>
                <p style={{ color: "red" }}><strong>Non-Prime Numbers:</strong> {nonPrimes.join(", ")}</p>
            </div>
        </div>
    );
}

export default PrimeListChecker;