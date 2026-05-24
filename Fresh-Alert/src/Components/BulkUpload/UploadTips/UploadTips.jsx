import "./UploadTips.css";

import {
    FileText,
    AlertTriangle,
    ShieldAlert,
    Eye,
} from "lucide-react";

import { uploadTips } from "../../../assets/Data/BulkUploadData";

const UploadTips = () => {

    const icons = [
        <FileText size={18}/>,
        <AlertTriangle size={18}/>,
        <ShieldAlert size={18}/>,
        <Eye size={18}/>,
    ];

    return (

        <div className="upload-tips">

            <div className="tips-header">

                <h2>
                    Tips for Successful Upload
                </h2>

            </div>

            <div className="tips-list">

                {
                    uploadTips.map((tip,index) => (

                        <div
                            className="tip-item"
                            key={index}
                        >

                            <div className="tip-icon">

                                {icons[index]}

                            </div>

                            <p>
                                {tip}
                            </p>

                        </div>

                    ))
                }

            </div>

        </div>

    )
}

export default UploadTips;