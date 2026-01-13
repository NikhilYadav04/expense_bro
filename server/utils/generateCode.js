import { nanoid } from "nanoid";

export const generateTripCode = () =>
  nanoid(6).toUpperCase();
