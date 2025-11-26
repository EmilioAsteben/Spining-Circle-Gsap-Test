import type { FC } from "react";
import { EventCardContainer, EventCardYear } from "./eventCardStyled";

interface EventCardProps {
  year: number;
  event: string;
}

const EventCard: FC<EventCardProps> = ({ year, event }) => {
  return (
    <EventCardContainer>
      <EventCardYear>{year}</EventCardYear>
      {event}
    </EventCardContainer>
  );
};
export default EventCard;
