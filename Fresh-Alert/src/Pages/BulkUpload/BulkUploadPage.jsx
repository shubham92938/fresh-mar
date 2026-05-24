import "./BulkUploadPage.css";

import UploadSteps from "../../Components/BulkUpload/UploadSteps/UploadSteps";
import UploadArea from "../../Components/BulkUpload/UploadArea/UploadArea";
import ColumnGuidelines from "../../Components/BulkUpload/ColumnGuidelines/ColumnGuidelines";
import UploadHistory from "../../Components/BulkUpload/UploadHistory/UploadHistory";
import UploadTips from "../../Components/BulkUpload/UploadTips/UploadTips";

import {
    Download,
    Info,
    AlertTriangle,
} from "lucide-react";

const BulkUploadPage = () => {

    return (

        <div className="bulk-upload-page">

            <div className="bulk-header">

                <h1>
                    Bulk Upload Stock
                </h1>

                <p>
                    Upload multiple stock items at once using Excel or CSV file.
                </p>

            </div>

            <UploadSteps />

            <div className="bulk-grid">

                <div className="bulk-left">

                    <UploadArea />

                    <div className="template-box">

                        <div className="template-left">

                            <Info size={18}/>

                            <p>
                                Download our sample template to get started.
                            </p>

                        </div>

                        <button>

                            <Download size={16}/>

                            Download Template

                        </button>

                    </div>

                    <UploadTips />

                </div>

                <div className="bulk-right">

                    <ColumnGuidelines />

                    <UploadHistory />

                </div>

            </div>

            <div className="warning-box">

                <AlertTriangle size={18}/>

                <p>
                    Imported items will be added to your inventory.
                    Existing stock for the same product will be updated.
                </p>

            </div>

        </div>

    )
}

export default BulkUploadPage;