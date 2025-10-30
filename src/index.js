import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6.75,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10.89,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12.15,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12.55,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div>
      <header className="header">
        <h1>Fast React Pizza Co.</h1>
      </header>

      <br />
    </div>
  );
}

function Menu() {
  const pizzas = pizzaData;
  // const pizzas = [];
  const numPizzas = pizzas.length;

  return (
    <main className="menu">
      <h2>--Our Menu--</h2>
      <br />

      {numPizzas > 0 ? (
        <>
          <p>
            Authentic Italian Quisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza
                pizzaObj={pizza}
                name={pizza.name}
                ingredients={pizza.ingredients}
                photoName={pizza.photoName}
                price={pizza.price}
                key={pizza.name}
              />
            ))}
          </ul>
        </>
      ) : (
        <p>We're still working on the Menu. Please come back tommorow. :-)</p>
      )}
    </main>
  );
}

function Pizza(props) {
  console.log(props.pizzaObj);

  // if (props.pizzaObj.soldOut) {
  //   return null;
  // }

  return (
    <div className={`pizza ${props.pizzaObj.soldOut ? "sold-out" : ""}`}>
      <img
        style={{
          border: "3px solid green",
          borderRadius: "10px",
        }}
        src={props.photoName}
        alt={props.name}
        title={props.name}
      />
      <div>
        <h1>{props.name}</h1>
        <p>{props.ingredients}</p>
        {props.pizzaObj.soldOut ? (
          <span>SOLD OUT</span>
        ) : (
          <span>${props.price}</span>
        )}
      </div>
    </div>
  );
}

function Footer() {
  const hours = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hours >= openHour && hours <= closeHour;

  if (!isOpen) {
    return (
      <p>
        We're happy to welcome you between {openHour}:00 P.M and {closeHour}:00
        P.M. Thank you for stopping by.
      </p>
    );
  }

  return (
    <footer className="footer">
      {/* {new Date().toLocaleTimeString()} &nbsp; */}
      {isOpen ? (
        <div className="order">
          <p>
            We are Currently Open until {closeHour}:00 P.M. Come Visit us or
            Order Online.
          </p>
          <button className="btn">Order</button>
        </div>
      ) : (
        <div className="order">
          <p>
            We are Currently Closed. Come back at ${openHour}:00 or Pre-Order
            online.
          </p>
          <button className="btn">Pre-Order</button>
        </div>
      )}
    </footer>
  );
}

// React version 18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

//React before v18
// React.render(<App />);
