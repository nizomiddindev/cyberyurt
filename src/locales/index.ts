import enPage from "@/locales/en-page.json";
import uz from "@/locales/uz.json";

export type Messages = typeof uz;
export type EnPageMessages = typeof enPage;

export function getMessages(): Messages {
  return uz;
}

export function getEnPageMessages(): EnPageMessages {
  return enPage;
}
