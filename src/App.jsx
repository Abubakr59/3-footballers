import { useState } from "react";
import Modal from "../src/components/Modal.jsx";

function App() {
  const [showModal, setShowModal] = useState(null);

  return (
    <div>
      <div className="buttons">
        {showModal === null && (
          <button
            onClick={() => setShowModal("messi")}
            className="btn open-btn"
          >
            Messi Modal
          </button>
        )}

        {showModal === null && (
          <button
            onClick={() => setShowModal("ronaldo")}
            className="btn open-btn"
          >
            Ronaldo Modal
          </button>
        )}

        {showModal === null && (
          <button
            onClick={() => setShowModal("neymar")}
            className="btn open-btn"
          >
            Neymar Modal
          </button>
        )}
      </div>

      {showModal === "messi" && (
        <Modal setShowModal={setShowModal}>
          <h1 style={{ color: "blue" }} className="title">
            Lionel Messi
          </h1>

          <p className="subtitle">
            Lionel Messi — argentinalik futbolchi. U futbol tarixidagi eng buyuk
            o‘yinchilardan biri hisoblanadi. Messi Barcelona klubida uzoq yillar
            o‘ynagan va keyinchalik Inter Miami safiga qo‘shilgan.
          </p>
        </Modal>
      )}

      {showModal === "ronaldo" && (
        <Modal setShowModal={setShowModal}>
          <h1 style={{ color: "green" }} className="title">
            Cristiano Ronaldo
          </h1>

          <p className="subtitle">
            Cristiano Ronaldo — portugaliyalik futbolchi. U Manchester United,
            Real Madrid, Juventus va Al-Nassr klublarida o‘ynagan. Ronaldo
            futbol tarixidagi eng ko‘p gol urgan futbolchilardan biridir.
          </p>
        </Modal>
      )}

      {showModal === "neymar" && (
        <Modal setShowModal={setShowModal}>
          <h1 style={{ color: "red" }} className="title">
            Neymar Junior
          </h1>

          <p className="subtitle">
            Neymar da Silva Santos Júnior — braziliyalik professional futbolchi.
            U o‘zining tezligi, dribling mahorati va texnikasi bilan mashhur.
            Neymar faoliyati davomida Santos, Barcelona, Paris Saint-Germain va
            Al-Hilal klublarida o‘ynagan. U Braziliya milliy terma jamoasining
            eng ko‘p gol urgan futbolchilaridan biri hisoblanadi.
          </p>
        </Modal>
      )}
    </div>
  );
}

export default App;
