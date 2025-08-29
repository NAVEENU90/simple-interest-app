import "./App.css";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useState } from "react";

function App() {
  const [interest, setInterest] = useState(0);
  const [principle, setPrinciple] = useState("");
  const [rate, setRate] = useState("");
  const [year, setYear] = useState("");

  const [invalidPrinciple, setInvalidPrinciple] = useState(false);
  const [invalidRate, setInvalidRate] = useState(false);
  const [invalidYear, setInvalidYear] = useState(false);

  const ValidateInputs = (inputTag) => {
    const { name, value } = inputTag;
    console.log(name, value);

    if (name === "principle") {
      setPrinciple(value);
      setInvalidPrinciple(!/^\d+\.?\d*$/.test(value));
    }
    if (name === "rate") {
      setRate(value);
      setInvalidRate(!/^\d+\.?\d*$/.test(value));
    }
    if (name === "year") {
      setYear(value);
      setInvalidYear(!/^\d+\.?\d*$/.test(value));
    }
  };

  const handleCalculate = (e) => {
    e.preventDefault(); // stop page refresh
    if (principle && rate && year) {
      setInterest((principle * rate * year) / 100);
    } else {
      alert("please fill the form!!!");
    }
  };

  const handleReset = () => {
    setPrinciple("");
    setRate("");
    setYear("");
    setInterest(0);
    setInvalidPrinciple(false);
    setInvalidRate(false);
    setInvalidYear(false);
  };

  return (
    <>
      <div
        style={{ width: "100%", minHeight: "100vh" }}
        className="d-flex justify-content-center align-items-center bg-dark"
      >
        <div style={{ width: "600px" }} className="bg-light rounded p-5">
          <h3 className="text-center fw-bold fs-1">
            Simple Interest Calculator
          </h3>
          <p className="text-center fs-5">
            Calculate your simple interest Easily
          </p>
          <div className="bg-warning p-3 text-light text-center rounded">
            <h1 className="fs-1 fw-bold">₹{interest}</h1>
            <p className="fw-bolder fs-5">Total Simple Interest</p>
          </div>
          <form className="mt-5">
            {/* principle */}
            <div className="mb-3">
              <TextField
                className="w-100"
                id="outlined-principle"
                label="₹ Principle Amount"
                variant="outlined"
                onChange={(e) => ValidateInputs(e.target)}
                name="principle"
                value={principle || ""}
              />
            </div>
            {invalidPrinciple && (
              <div className="text-danger mb-3 fw-bolder">
                Invalid Principle Amount!!
              </div>
            )}

            {/* rate */}
            <div className="mb-3">
              <TextField
                className="w-100"
                id="outlined-rate"
                label="₹ Rate of Interest"
                variant="outlined"
                onChange={(e) => ValidateInputs(e.target)}
                name="rate"
                value={rate || ""}
              />
            </div>
            {invalidRate && (
              <div className="text-danger mb-3 fw-bolder">Invalid Rate!!</div>
            )}

            {/* year */}
            <div className="mb-3">
              <TextField
                className="w-100"
                id="outlined-year"
                label="Year (yr)"
                variant="outlined"
                onChange={(e) => ValidateInputs(e.target)}
                name="year"
                value={year ||  ""}
              />
            </div>
            {invalidYear && (
              <div className="text-danger mb-3 fw-bolder">Invalid Year!!</div>
            )}

            <Stack spacing={2} direction="row">
              <Button
                className="bg-dark"
                style={{ width: "50%", height: "70px" }}
                variant="contained"
                disabled={invalidPrinciple || invalidRate || invalidYear}
                onClick={handleCalculate}
                type="submit"
              >
                Calculate
              </Button>
              <Button
                className="border border-dark text-dark"
                style={{ width: "50%", height: "70px" }}
                variant="outlined"
                onClick={handleReset}
                type="button"
              >
                RESET
              </Button>
            </Stack>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
