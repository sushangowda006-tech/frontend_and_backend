import { useState } from "react";
import { z } from "zod"; // <-- import Zod

function PassFail() {
    const [marks, setMarks] = useState("");
    const [result, setResult] = useState("");

    const schema = z.number().min(0).max(100);

    function checkResult() {
        const parsedNumber = Number(marks);
        const validation = schema.safeParse(parsedNumber);

        if (!validation.success) {
            setResult("Invalid Marks");
            return;
        }

        if (parsedNumber > 35) {
            setResult("pass");
        } else {
            setResult("fail");
        }
    }

    return (
        <div>
            <input
                type="number"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
            />
            <button onClick={checkResult}>Check Result</button>
            <p>{result}</p>
        </div>
    );
}

export default PassFail;