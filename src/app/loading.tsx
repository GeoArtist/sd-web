import { Loader } from "@/components/Loader/Loader";
import { StatusFrame } from "@/components/StatusScreen/StatusScreen";

export default function Loading() {
  return (
    <StatusFrame>
      <Loader />
    </StatusFrame>
  );
}
