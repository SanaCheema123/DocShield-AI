import styles from "./NotificationSettings.module.css";

export default function NotificationSettings(){

return(

<div className={styles.card}>

<h2>Notifications</h2>

<div className={styles.item}>

<label>Email Notifications</label>

<input type="checkbox" defaultChecked/>

</div>

<div className={styles.item}>

<label>Manual Review Alerts</label>

<input type="checkbox" defaultChecked/>

</div>

<div className={styles.item}>

<label>Weekly Reports</label>

<input type="checkbox"/>

</div>

</div>

)

}