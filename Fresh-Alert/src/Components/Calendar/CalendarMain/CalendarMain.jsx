import "./CalendarMain.css";

import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";

import { calendarEvents } from "../../../assets/Data/CalendarData";

const localizer = momentLocalizer(moment);

const CalendarMain = () => {

    return (
        <div className="calendar-main">

            <Calendar
                localizer={localizer}
                events={calendarEvents}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 700 }}
            />

        </div>
    )
}

export default CalendarMain;