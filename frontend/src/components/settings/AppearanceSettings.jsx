import styles from "./AppearanceSettings.module.css";

export default function AppearanceSettings(){

return(

<div className={styles.card}>

<h2>Appearance</h2>

<select>

<option>Light Theme</option>

<option>Dark Theme</option>

<option>System Default</option>

</select>

</div>

)

}