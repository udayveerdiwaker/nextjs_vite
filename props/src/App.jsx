import React from "react";
import Card from "./components/card";
import User from "./components/user";
const App = () => {
  // const arr = [10, 20, 30, 40, 50];
  const arr = [
    { name: "Aditya", age: 20 },
    { name: "Rohit", age: 25 },
    { name: "Suresh", age: 30 },
    { name: "Mohan", age: 35 },
    { name: "Sohan", age: 40 },
  ];

  // console.log(arr);

  arr.forEach(function (elem) {
    console.log(elem.name);
  });
  return (
    <main>
      <div className="parent">
        {/* <Card /> */}
        {/* <User num={arr[2]} /> */}
        {/* {arr.map((num) => {
          return <User num={num} key={num.name} />;
        })} */}
      </div>
    </main>
  );
};

export default App;
