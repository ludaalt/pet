import { getCurrentDate } from "@/shared/lib/getCurrentDate";

export const TodoDate = ({ date }: { date: number }) => {
  return <p style={{ margin: 0 }}>{getCurrentDate(date)}</p>;
};
