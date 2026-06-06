import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "./feature/counter/counterSlice";
import "./App.css";

const App = () => {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <div className="counter-card">
        <h2>Redux Counter</h2>

        <h2 className="counter-value">{count}</h2>

        <div className="button-group">
          <button
            className="btn increment"
            onClick={() => dispatch(increment())}
          >
            +
          </button>

          <button
            className="btn decrement"
            onClick={() => dispatch(decrement())}
          >
            -
          </button>

          <button
            className="btn reset"
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;