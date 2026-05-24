import "./CalendarPage.css";

import CalendarMain from "../../Components/Calendar/CalendarMain/CalendarMain";
import CalendarSidebar from "../../Components/Calendar/CalendarSidebar/CalendarSidebar";

const CalendarPage = () => {

    return (
        <div className="calendar-page">

            <div className="calendar-left">
                <CalendarMain />
            </div>

            <CalendarSidebar />

        </div>
    )
}

export default CalendarPage;