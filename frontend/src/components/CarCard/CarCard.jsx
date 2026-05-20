import React from "react";

import styles from "./CarCard.module.css";

import { Link } from "react-router-dom";

export default function CarCard({
  car
}) {

  return (

    <Link
      to={`/car/${car._id}`}
      className={styles.card}
    >

      <img
        src={car.image}
        alt={car.title}
      />

      <div className={styles.content}>

        <h2>{car.title}</h2>

        <p className={styles.brand}>
          {car.brand}
        </p>

        <h3>
          ₹ {car.price}
        </h3>

        <span>
          {car.year}
        </span>

      </div>

    </Link>
  );
}