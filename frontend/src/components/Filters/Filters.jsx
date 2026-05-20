import React from "react";

import styles from "./Filters.module.css";

export default function Filters() {

  return (
    <div className={styles.filters}>

      <select>
        <option>All Brands</option>
        <option>BMW</option>
        <option>Audi</option>
      </select>

      <select>
        <option>Price</option>
        <option>Low to High</option>
        <option>High to Low</option>
      </select>

    </div>
  );
}