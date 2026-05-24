import "./UploadHistory.css";

import {
    Download,
} from "lucide-react";

import { uploadHistoryData } from "../../../assets/Data/BulkUploadData";

const UploadHistory = () => {

    return (

        <div className="upload-history">

            <div className="history-header">

                <h2>
                    Upload History
                </h2>

                <button>
                    View All
                </button>

            </div>

            <table className="history-table">

                <thead>

                    <tr>

                        <th>File Name</th>

                        <th>Date</th>

                        <th>Records</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        uploadHistoryData.map((item) => (

                            <tr key={item.id}>

                                <td>
                                    {item.file}
                                </td>

                                <td>
                                    {item.date}
                                </td>

                                <td>
                                    {item.records}
                                </td>

                                <td>

                                    <span
                                        className={
                                            item.status === "Completed"
                                            ? "status completed"
                                            : "status failed"
                                        }
                                    >

                                        {item.status}

                                    </span>

                                </td>

                                <td>

                                    <button className="download-btn">

                                        <Download size={16}/>

                                    </button>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    )
}

export default UploadHistory;