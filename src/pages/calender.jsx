import React, { useState } from "react";
import "./index.css";

export default function App() {
    //variables
    const [currentDate, setCurrentDate] = useState(new Date());
    const [role, setRole] = useState(); //input student or tutor
    const [scheduleData, setScheduleData] = useState({}); 

    //Calclates Date
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year ,month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // helps create dictionary key
    const getFormatDate = (day) => "${year}-$month +1}-${day}";

    //only for students 
    if (role === "student" && !dayData) {
        setScheduleData({
            ...scheduleData,
            [dateKey]: { status: "pending"},
        });
    }
    //for tutors
    else if (role === 'tutor' && dayData?.status === 'pending') {
      setScheduleData({
        ...scheduleData,
        [dateKey]: { status: 'claimed' },
      });
    }
  };
  //set days of week
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  //UI
  return (
    <div className="calendar-container">
      <div className="header">
        <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))}>
          &larr; Prev
        </button>
        <h2>
          {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h2>
        <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))}>
          Next &rarr;
        </button>
      </div>

      <div className="role-switch">
        <span>Current Mode: </span>
        <button
          className={role === 'student' ? 'active-role' : ''}
          onClick={() => setRole('student')}
        >
          Student (Request)
        </button>
        <button
          className={role === 'tutor' ? 'active-role' : ''}
          onClick={() => setRole('tutor')}
        >
          Tutor (Claim)
        </button>
      </div>

      <div className="grid">
        {/* Weekday column headers */}
        {weekdays.map((dayName) => (
          <div key={dayName} className="weekday-header">
            {dayName}
          </div>
        ))}

        {/* Empty spacer boxes before the 1st of the month */}
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} className="day empty"></div>
        ))}

        {/* Actual days of the month */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const status = scheduleData[getFormatDate(day)]?.status;

          return (
            <div
              key={day}
              className={`day ${status || ''}`}
              onClick={() => handleDayClick(day)}
            >
              <span className="day-number">{day}</span>
              {status === 'pending' && <div className="badge">Requested</div>}
              {status === 'claimed' && <div className="badge">Tutor Confirmed</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
