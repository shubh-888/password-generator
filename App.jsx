import { useCallback, useEffect, useState } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [char, setChar] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (number) str += "0123456789";
    if (char) str += "@#$%^&*~";

    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);

    if (length < 6) setStrength("Weak");
    else if (length < 10) setStrength("Medium");
    else setStrength("Strong");
  }, [length, number, char]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  // apply dark class to body
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    alert("Copied!");
  };

  return (
    <>
      <h1>Password Generator</h1>

      <div className="box">
        {/* Dark mode toggle */}
        <div className="toggle">
          <label>🌙 Dark Mode</label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode((prev) => !prev)}
          />
        </div>

        <div className="password-row">
          <input type="text" value={password} readOnly />
          <button onClick={copyToClipboard}>Copy</button>
        </div>

        <p className={`strength ${strength.toLowerCase()}`}>
          Strength: {strength}
        </p>

        <div>
          <label>Length: {length}</label>
          <input
            type="range"
            min={4}
            max={30}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            checked={number}
            onChange={() => setNumber((prev) => !prev)}
          />
          <label>Include Numbers</label>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            checked={char}
            onChange={() => setChar((prev) => !prev)}
          />
          <label>Include Symbols</label>
        </div>

        <button className="generate-btn" onClick={passwordGenerator}>
          Generate Password
        </button>
      </div>
    </>
  );
}

export default App;