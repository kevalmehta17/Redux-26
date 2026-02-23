import { useState } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "./feature/counter/counterSlice";

function App() {
  const [amount, setAmount] = useState();
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  console.log("inside count", count);

  function handleIncrementClick() {
    dispatch(increment());
  }
  function handleDecrementClick() {
    dispatch(decrement());
  }
  function handleAmount() {
    dispatch(incrementByAmount(Number(amount)));
    setAmount("");
  }
  return (
    <>
      <div>
        <button onClick={handleIncrementClick}>+</button>
        <p>count:- {count} </p>
        <button onClick={handleDecrementClick}>-</button>
      </div>
      <br /> <br />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />{" "}
      <br /> <br />
      <button onClick={handleAmount}>Inc by Amount</button>
    </>
  );
}

export default App;
