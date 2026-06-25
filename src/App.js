import "./App.css";
import Label from "./Label";
import Select from "./Select";
import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [myService, setMyService] = useState(0);
  const [friendService, setFriendService] = useState(0);
  const average = (myService + friendService) / 2;
  const tip = (Number(text) * average) / 100;
  const sum = Number(text) + tip;

  const handleClear = () => {
    setText("");
    setMyService(0);
    setFriendService(0);
  };
  return (
    <div>
      <div className="app">
        <Label>How much was the bill?</Label>
        <input
          value={text}
          onChange={(e) => setText(Number(e.target.value))}
          placeholder="0"
        />
      </div>
      <div className="app">
        <Label>How did you like the service?</Label>
        <Select selectValue={myService} setSelectValue={setMyService} />
      </div>
      <div className="app">
        <Label>How did your friend like service?</Label>
        <Select selectValue={friendService} setSelectValue={setFriendService} />
      </div>
      {text && (
        <>
          <div>
            <Label>
              You pay ${sum} (${text} + ${tip} tip)
            </Label>
          </div>
          <button onClick={handleClear}>Reset</button>x
        </>
      )}
    </div>
  );
}

export default App;
