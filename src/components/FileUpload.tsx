import React from "react"
import axios from "axios";
import { useRef } from "react";
const FileUpload = () => {
const fileInputRef = useRef<HTMLInputElement>(null);
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);

        axios.post("/api/upload", formData)
        .then(response=>{
            console.log("archivo ok",response)
        }).catch(error=>{
            console.log("error subiendo el archivo",error)
        })
    }
    return(
    <div>
        <input type="file" onChange={onFileChange} ref={fileInputRef}/>
    </div>)
}
export default FileUpload