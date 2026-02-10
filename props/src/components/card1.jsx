// import React from "react";

const Card = (props) => {
  //   console.log(props.age, props.name);
  return (
    <div className="card">
      <img
        src={props.img}
        alt="Orange flowers overlooking a coastal waterfall and beach"
      />
      <h1>
        {props.name}, {props.age}
      </h1>
      <p>
        Props are used to pass data from one component to another. They are
        read-only and cannot be modified by the receiving component.
      </p>
      <button>Click me</button>
    </div>
  );
};

export default Card;
