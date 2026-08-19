import styles from "./AISettings.module.css";

export default function AISettings(){

return(

<div className={styles.card}>

<h2>AI Model</h2>

<select>

<option>DocShield AI v1</option>

<option>SegFormer + OCR</option>

<option>Custom Model</option>

</select>

</div>

)

}