import ScrollFloat from "../ScrollFloat";
import { Timeline } from "../ui/timeline";
import Time2023 from "./timeLine/Time2023";
import Time2024 from "./timeLine/Time2024";
import Time2025 from "./timeLine/Time2025";

function Experience() {
  const data = [
    { title: "2023", content: <Time2023 /> },
    { title: "2024", content: <Time2024 /> },
    { title: "2025", content: <Time2025 /> },
  ];

  return (
    <div id="Experience" className="w-full flex flex-col items-center lg:mt-40 mt-16">
      <ScrollFloat containerClassName="mt-24" textClassName="text-white font-bold">
        Experience
      </ScrollFloat>

      <div className="w-full lg:px-20 px-8 lg:mt-20 mt-8">
        <Timeline data={data} />
      </div>
    </div>
  );
}

export default Experience;
