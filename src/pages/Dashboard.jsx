import { useState } from "react";
import "../styles/App.css";

const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function Dashboard() {
  const [displayedMonth, setDisplayedMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const today = new Date();
  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const rowCount = Math.ceil((firstWeekday + daysInMonth) / 7);
  const monthLabel = displayedMonth.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  function changeMonth(offset) {
    setDisplayedMonth(
      (currentMonth) =>
        new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1),
    );
  }

  return (
    <div className="dashboard-page">
      <nav aria-label="Main navigation">
        <ul>
          <li className="name">
            <div>
              <i id="name">SASD TUTORING</i>
            </div>
          </li>
          <li>
            <a href="index.html#offered">Offered Classes</a>
          </li>
          <li>
            <a href="Login.html">Account Login</a>
          </li>
          <li>
            <a href="index.html#about">About Us</a>
          </li>
          <li>
            <a href="index.html#top">Front Page</a>
          </li>
          <li>
            <a href="index.html#bottom">Resources</a>
          </li>
        </ul>
      </nav>

      <main>
        <div id="top" className="dashboard-title">
          <h1>Dashboard</h1>
          <hr />
        </div>
        <section className="calendar" aria-label="Calendar">
          <div className="calendar-header">
            <button
              id="previous-month"
              type="button"
              aria-label="Previous month"
              onClick={() => changeMonth(-1)}
            >
              &larr;
            </button>
            <h1 id="calendar-month" aria-live="polite">
              {monthLabel}
            </h1>
            <button
              id="next-month"
              type="button"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
            >
              &rarr;
            </button>
          </div>
          <table id="calendar-table" aria-labelledby="calendar-month">
            <thead>
              <tr>
                {weekdays.map((weekday) => (
                  <th scope="col" key={weekday}>
                    {weekday}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rowCount }, (_, week) => (
                <tr key={week}>
                  {weekdays.map((weekday, dayOfWeek) => {
                    const day = week * 7 + dayOfWeek - firstWeekday + 1;
                    const isDateInMonth = day > 0 && day <= daysInMonth;
                    const isToday =
                      isDateInMonth &&
                      year === today.getFullYear() &&
                      month === today.getMonth() &&
                      day === today.getDate();

                    return (
                      <td
                        key={weekday}
                        aria-hidden={!isDateInMonth ? "true" : undefined}
                        aria-current={isToday ? "date" : undefined}
                      >
                        {isDateInMonth ? day : ""}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}