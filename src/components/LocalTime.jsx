import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kathmandu", hour: "numeric", minute: "2-digit" });

export default function LocalTime() {
  const [time, setTime] = useState(() => format.format(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setTime(format.format(new Date())), 5000);
    return () => clearInterval(timer);
  }, []);

  return <span className="time">{time} there now (UTC+5:45)</span>;
}
