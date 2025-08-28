import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Fourth.module.css";


export default function FourthPage(){

    const navigate = useNavigate();
    const [count, setCount] = useState(3);

    return(
        <div className={styles.outerbox}>
            <div className={styles.showingcount}>{count}</div>
            <div className={styles.buttonbox}>
                <button className={styles.increment} onClick={() => setCount(count + 1)}>increment</button>
                <button className={styles.decrement} onClick={() => setCount(count - 1)}>decrement</button>
            </div>
            <button onClick={() => navigate("/")}>lets go back</button>
        </div>
    );
}