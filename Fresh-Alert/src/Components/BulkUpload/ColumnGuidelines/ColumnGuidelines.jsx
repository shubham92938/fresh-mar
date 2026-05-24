import "./ColumnGuidelines.css";

import { guidelinesData } from "../../../assets/Data/BulkUploadData";

const ColumnGuidelines = () => {

    return (

        <div className="guidelines-container">

            <div className="guidelines-header">

                <h2>
                    Column Guidelines
                </h2>

            </div>

            <table className="guidelines-table">

                <thead>

                    <tr>

                        <th>Column Name</th>

                        <th>Required</th>

                        <th>Description</th>

                        <th>Example</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        guidelinesData.map((item,index) => (

                            <tr key={index}>

                                <td>
                                    {item.column}
                                </td>

                                <td>

                                    <span
                                        className={
                                            item.required === "Yes"
                                            ? "required yes"
                                            : "required no"
                                        }
                                    >

                                        {item.required}

                                    </span>

                                </td>

                                <td>
                                    {item.description}
                                </td>

                                <td>
                                    {item.example}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    )
}

export default ColumnGuidelines;