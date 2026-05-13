import GamePageClient from "./GamePageClient";

const ABOUT_COPY =
  "Talking about my work comes easy, trying to fit everything I am into a single page is harder. While I work on this page, here is a small snippet of my world and what I'd yap about if I was working next to you. If you'd like to listen to me talk about tyre strategies, silly season theories and why the V8 engine sounds like opera to me, go ahead and send me a message!";

export default function Page() {
  return <GamePageClient aboutCopy={ABOUT_COPY} />;
}
