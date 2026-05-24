import "./UploadArea.css";

import {
    Upload,
    CheckCircle2,
} from "lucide-react";

import { uploadRequirements } from "../../../assets/Data/BulkUploadData";

const UploadArea = () => {

    return (

        <div className="upload-area-wrapper">

            <div className="upload-box">

                <div className="upload-icon">

                    <Upload size={42} />

                </div>

                <h2>
                    Drag and drop your file here
                </h2>

                <p>
                    or
                </p>

                <button>
                    Choose File
                </button>

                <span>
                    Supported formats: .xlsx, .xls, .csv
                </span>

                <small>
                    Maximum file size: 10 MB
                </small>

            </div>

            <div className="requirements-box">

                <h3>
                    File Requirements
                </h3>

                <div className="requirements-list">

                    {
                        uploadRequirements.map((item,index) => (

                            <div
                                className="requirement-item"
                                key={index}
                            >

                                <CheckCircle2 size={18}/>

                                <p>
                                    {item}
                                </p>

                            </div>

                        ))
                    }

                </div>

            </div>

        </div>

    )
}

export default UploadArea;