import { Badge } from "@/components/ui/badge";
import moment from "moment";
import { useEffect, useState } from "react";
import "moment/dist/locale/ar";
import { PrayerArray, Timings } from "@/types";
moment.locale("ar");

  const prayerArray: PrayerArray = [
    { key: "Fajr", displayName: "الفجر" },
    { key: "Dhuhr", displayName: "الظهر" },
    { key: "Asr", displayName: "العصر" },
    { key: "Maghrib", displayName: "المغرب" },
    { key: "Isha", displayName: "العشاء" },
  ];

const Heading = ({ city, timings }: { city: string; timings: Timings }) => {
  const [today, setToday] = useState("");
  const [nextPrayer, setNextPrayer] = useState(0);
  const [remainingTime, setReminingTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = moment();
      setToday(now.format("Do MMMM YYYY, h:mm:ss a"));
      const times = prayerArray.map(({ key }) => moment(timings[key], "HH:mm"));
      const index = times.findIndex(time => time.isAfter(now));
      const next = index < 0 ? times[0].add(1, "day") : times[index];
      setNextPrayer(Math.max(index, 0));
      const left = moment.duration(next.diff(now));
      setReminingTime([left.seconds(), left.minutes(), left.hours()].join(" : "));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [timings]);

  return (
    <div className="flex flex-col md:flex-row md:items-start gap-4 container justify-around items-center">
      <div className="flex flex-col gap-5 items-center">
        <h1 className="text-3xl">{today}</h1>
        <Badge className="text-2xl">
          {city === "" ? localStorage.getItem("city") : city}
        </Badge>
      </div>
      <div className="text-2xl flex flex-col items-center gap-4">
        <h1>متبقي حتى صلاة {prayerArray[nextPrayer].displayName}</h1>
        <Badge className="text-2xl" variant={"outline"}>
          {remainingTime}
        </Badge>
      </div>
    </div>
  );
};

export default Heading;
