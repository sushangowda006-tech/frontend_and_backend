import {useState} from "react";

function GradingSystem(){
const [marks,setMarks]=useState();
const [result,setResult]=useState("Enter marks");

const grade=()=>{
    const score=Number(marks);
    if(score>=90){
        setResult("A");
    }else if(score>=80){
        setResult("B");
    }else if(score>=70){
        setResult("C");
    }else if(score>=60) {
        setResult("D");
    }else if(score>=50){
        setResult("E");

    }else{
        setResult("Fail");
    }


};
return(

        <div>
            <h2>Grade Calculator</h2>

            <input
                type="number"
                placeholder="Enter marks"
                onChange={(e) => setMarks(e.target.value)}
            />

            <button onClick={grade}>CheckGrade</button>

            {result && (
                <p style={{ color: result.includes("Fail") ? "red" : "green" }}>
                    {result}
                </p>
            )}
        </div>
);
}
export default GradingSystem;