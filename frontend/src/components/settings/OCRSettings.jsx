import styles from "./OCRSettings.module.css";

export default function OCRSettings(){

return(

<div className={styles.card}>

<h2>OCR Engine</h2>

<select>

<option>PaddleOCR</option>

<option>EasyOCR</option>

<option>Tesseract OCR</option>

</select>

</div>

)

}