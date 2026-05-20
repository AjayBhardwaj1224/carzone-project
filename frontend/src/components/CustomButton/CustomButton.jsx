import React from "react";

import styles from "./CustomButton.module.css";

export default function CustomButton({
  text,
  onClick,
  type="button"
}) {

  return (
    <button
      type={type}
      onClick={onClick}
      className={styles.button}
    >
      {text}
    </button>
  );
}