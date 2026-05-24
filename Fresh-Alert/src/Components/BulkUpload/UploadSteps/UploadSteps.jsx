import "./UploadSteps.css";

import { uploadSteps } from "../../../assets/Data/BulkUploadData";

const UploadSteps = () => {

    return (

        <div className="upload-steps">

            {
                uploadSteps.map((step) => (

                    <div
                        className={`step ${step.active ? "active" : ""}`}
                        key={step.id}
                    >

                        <div className="step-number">

                            {step.id}

                        </div>

                        <div className="step-info">

                            <h4>
                                {step.title}
                            </h4>

                            <p>
                                {step.subtitle}
                            </p>

                        </div>

                    </div>
                ))
            }

        </div>

    )
}

export default UploadSteps;