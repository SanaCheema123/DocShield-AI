import { UploadFileRounded } from "@mui/icons-material";
import styles from "./UploadZone.module.css";

export default function UploadZone({ onSelect }) {

    const handleChange = (e)=>{
        if(e.target.files.length>0){
            onSelect(e.target.files[0]);
        }
    }

    return(

        <label className={styles.uploadBox}>

            <UploadFileRounded
                sx={{fontSize:70}}
            />

            <h2>Drag & Drop your document</h2>

            <p>

                PDF • PNG • JPG • JPEG

            </p>

            <input
                type="file"
                hidden
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleChange}
            />

        </label>

    )

}