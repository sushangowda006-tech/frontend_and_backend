import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    const incrementCounter = () => {
        setCount(count + 1);
    };

    const decrementCounter = () => {
        setCount(count - 1);
    };

    return (
        <div>
            <h2>Total Count: {count}</h2>
            <button onClick={incrementCounter}>Add +1</button>
            <button onClick={decrementCounter}>Sub -1</button>
        </div>
    );
}

export default Counter;