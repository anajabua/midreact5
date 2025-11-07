import React, { useState, useEffect } from "react";
import "./App.css";

function CardForm() {
  const [cardholder, setCardholder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [cvc, setCvc] = useState("");

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("cardInfo"));
    if (savedData) {
      setCardholder(savedData.cardholder || "");
      setCardNumber(savedData.cardNumber || "");
      setExpMonth(savedData.expMonth || "");
      setExpYear(savedData.expYear || "");
      setCvc(savedData.cvc || "");
    }
  }, []);

  useEffect(() => {
    const info = { cardholder, cardNumber, expMonth, expYear, cvc };
    localStorage.setItem("cardInfo", JSON.stringify(info));
  }, [cardholder, cardNumber, expMonth, expYear, cvc]);

  const formatCardNumber = (value) => {
    return value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
  };

  const handleCardNumberChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const handleClear = () => {
    localStorage.removeItem("cardInfo");
    setCardholder("");
    setCardNumber("");
    setExpMonth("");
    setExpYear("");
    setCvc("");
  };

  return (
    <main className="main">
      <div className="left-bg">
        <div className="card-container">
        
          <div className="card front-card">
            <div className="circle"></div>
            <div className="circle small"></div>
            <p className="number">{cardNumber || "0000 0000 0000 0000"}</p>
            <div className="bottom">
              <p className="name">{cardholder || "JANE APPLESEED"}</p>
              <p className="date">{`${expMonth || "00"}/${expYear || "00"}`}</p>
            </div>
          </div>

          
          <div className="card back-card">
            <div className="black-strip"></div>
            <div className="cvc-box">
              <p>{cvc || "000"}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="form-section">
        <form>
          <label>CARDHOLDER NAME</label>
          <input
            type="text"
            placeholder="e.g. Jane Appleseed"
            value={cardholder}
            onChange={(e) => setCardholder(e.target.value.toUpperCase())}
          />

          <label>CARD NUMBER</label>
          <input
            type="text"
            placeholder="e.g. 1234 5678 9123 0000"
            maxLength={19}
            value={cardNumber}
            onChange={handleCardNumberChange}
          />

          <div className="row">
            <div className="exp-date">
              <label>EXP. DATE (MM/YY)</label>
              <div className="flex">
                <input
                  type="text"
                  placeholder="MM"
                  maxLength={2}
                  value={expMonth}
                  onChange={(e) => setExpMonth(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="YY"
                  maxLength={2}
                  value={expYear}
                  onChange={(e) => setExpYear(e.target.value)}
                />
              </div>
            </div>

            <div className="cvc">
              <label>CVC</label>
              <input
                type="text"
                placeholder="e.g. 123"
                maxLength={3}
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
              />
            </div>
          </div>

          <button type="button">Confirm</button>
        </form>
      </section>
    </main>
  );
}

export default CardForm;