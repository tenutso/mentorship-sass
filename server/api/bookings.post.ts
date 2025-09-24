import { DateTime } from "luxon";
import prisma from "~~/lib/prisma";



export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { mentorId, startLocal, endLocal, timezone } = body;

  const startUtc = DateTime.fromISO(startLocal, { zone: timezone }).toUTC().toJSDate();
  const endUtc = DateTime.fromISO(endLocal, { zone: timezone }).toUTC().toJSDate();

  const booking = await prisma.booking.create({
    data: { mentorId, menteeId: "mentee-id", startUtc, endUtc, createdBy: "mentee-id" }
  });

  return booking;
});
