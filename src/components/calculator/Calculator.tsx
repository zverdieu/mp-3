import { useState } from "react";
import styled from "styled-components";

const StyledCalculator = styled.div`
  background-color: black;
  margin: 20px auto;
  width: 80%;
  max-width: 600px;  /* ensures it doesn’t exceed screen */
  padding: 20px;
  border-radius: 10px;
  box-sizing: border-box;

  p,
  h2 {
    margin: 20px 0;
    text-align: center;
    color: #add9f4;
  }

  label {
    display: block;
    text-align: center;
    color: #add9f4;
    margin-top: 10px;
  }

  .numbers {
    display: block;
    margin: 10px auto;
    padding: 5px;
    border-radius: 5px;
    border: 1px solid #476c9b;
    text-align: center;
    width: 60%;
    max-width: 100%;
  }

  #calc_buttons {
    text-align: center;
    margin-top: 15px;

    button {
      margin: 5px;
      padding: 8px 12px;
      border-radius: 4px;
      border: none;
      background-color: #476c9b;
      color: white;
      font-weight: bold;
      cursor: pointer;

      &:hover {
        background-color: #984447;
      }
    }
  }

  #output {
    text-align: center;
    font-weight: bold;
    color: #add9f4;
    word-wrap: break-word; /* prevents overflow for large numbers */
  }

  @media (max-width: 1000px) {
    width: 95%;
    margin: 10px auto;
    padding: 15px;

    .numbers {
      width: 80%;
      max-width: 300px;
    }

    #calc_buttons {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;

      button {
        margin: 3px;
        padding: 6px 10px;
        font-size: 0.9rem;
        flex: 1 1 30%; /* shrink buttons to fit row */
        max-width: 90px;
      }
    }
  }
`;

export default function Calculator(){
    const [one, setOne] = useState("");
    const [two, setTwo] = useState("");
    const [output, setOutput] = useState("");
    const [outputColor, setOutputColor] = useState("#add9f4");

    function Color(answer: number){
        if (answer < 0){
            setOutputColor("red");
        }
        else{
            setOutputColor("#add9f4");
        }
    }

    function doAdd(){
        const answer = Number(one) + Number(two);
        setOutput(String(answer));
        Color(answer);
    }

    function doSubtract(){
        const answer = Number(one) - Number(two);
        setOutput(String(answer));
        Color(answer);
    }

    function doMultiply(){
        const answer = Number(one) * Number(two);
        setOutput(String(answer));
        Color(answer);
    }

    function doDivide(){
        const answer = Number(one) / Number(two);
        setOutput(String(answer));
        Color(answer);
    }

    function doPow(){
        let num = 1;
        for (let i = 0; i < Number(two); i++){
            num *= Number(one);
        }
        setOutput(String(num));
        Color(num);
    }

    const doClear = () => {
        setOne("");
        setTwo("");
        setOutput("");
        setOutputColor("#add9f4");
    };

    return(
        <StyledCalculator>
            <h2>Calculator</h2>
            <p>Enter two numbers and select the operation you'd like to perform</p>
            <label htmlFor="one">Enter a number: </label><input className="numbers" id="one" type="number" value={one} onChange={(e) => setOne(e.target.value)}/>
            <label htmlFor="two">Enter a number: </label><input className="numbers" id="two" type="number" value={two} onChange={(e) => setTwo(e.target.value)}/>
            <br />
            <div id="calc_buttons">
                <button onClick={doAdd}>+</button>
                <button onClick={doSubtract}>-</button>
                <button onClick={doMultiply}>*</button>
                <button onClick={doDivide}>/</button>
                <button onClick={doPow}>**</button>
                <button onClick={doClear}>Clear</button>
            </div>
            <h2 id="output" style={{ color: outputColor }}>{output}</h2>
        </StyledCalculator>
    )
}