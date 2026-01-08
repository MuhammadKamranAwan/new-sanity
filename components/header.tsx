import { data } from "@/lib/sanitydata";
import { Montserrat } from "next/font/google";
import NewHeader from "./newhead";
const montserrat = Montserrat();

export default function Header() {
  const newdata = data
  return (
    <div
      className={`flex justify-between2  items-center py-3 md:px-3 px-3 bg-black ${montserrat.className} text-white`}
    >
      <NewHeader data={newdata} />
    </div>
  );
}
