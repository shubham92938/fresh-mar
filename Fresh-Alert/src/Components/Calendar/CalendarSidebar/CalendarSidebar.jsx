import "./CalendarSidebar.css";

const CalendarSidebar = () => {

    return (
        <div className="calendar-sidebar">

            <div className="calendar-summary">

                <h2>
                    Calendar Summary
                </h2>

                <div className="summary-grid">

                    <div className="summary-card red">
                        <h1>12</h1>
                        <p>Expiring Today</p>
                    </div>

                    <div className="summary-card orange">
                        <h1>20</h1>
                        <p>In 1-3 Days</p>
                    </div>

                    <div className="summary-card yellow">
                        <h1>15</h1>
                        <p>In 4-7 Days</p>
                    </div>

                    <div className="summary-card blue">
                        <h1>32</h1>
                        <p>After 7 Days</p>
                    </div>

                </div>

            </div>

            <div className="upcoming-box">

                <div className="upcoming-header">

                    <h3>
                        Upcoming
                    </h3>

                    <button>
                        View All
                    </button>

                </div>

                <div className="upcoming-item">
                    <span>🥛</span>

                    <div>
                        <h4>Amul Milk 1L</h4>
                        <p>Today</p>
                    </div>
                </div>

                <div className="upcoming-item">
                    <span>🧀</span>

                    <div>
                        <h4>Paneer 200g</h4>
                        <p>In 2 days</p>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default CalendarSidebar;