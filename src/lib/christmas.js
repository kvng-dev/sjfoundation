import { useEffect, useState } from "react";

// Shows from 1 Dec to 6 Jan. Set to true to preview outside those dates.
const FORCE_ON = false;

export function useChristmas() {
  const [on, setOn] = useState(false);
  // Decided after mount so server HTML and the first client render match.
  useEffect(() => {
    const d = new Date();
    setOn(
      FORCE_ON ||
        d.getMonth() === 11 ||
        (d.getMonth() === 0 && d.getDate() <= 6)
    );
  }, []);
  return on;
}
