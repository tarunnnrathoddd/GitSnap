import React from "react";
import styles from "./Header.module.css";
import Toggle from "./Toggle";
import githubIcon from "../images/icon-github.png";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        <img src={githubIcon} alt="GitHub" className={styles.logo} />
        <h3>Github Profile Finder</h3>
      </div>
      <Toggle />
    </header>
  );
};

export default Header;
