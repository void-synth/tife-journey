export interface Config {
  name: string; heroTitle: string; journeyTitle: string; proposal: string; finalMessage: string;
  musicSrc: string; timeline: [string, string][]; cards: [string, string][]; letterTitle: string; letter: string[];
}
export const CONFIG: Config = {
  name: "Tife",
  heroTitle: "Hey, Tife. 💙",
  journeyTitle: "Our little journey",
  proposal: "Will you be my girlfriend?",
  finalMessage: "Welcome to the next chapter, Tife.",
  musicSrc: "", // e.g. "/music.mp3" (put the file in /public). Empty = built-in ambient tones.
  timeline: [
    ["First conversations", "Simple hellos that turned out to be bigger than they looked."],
    ["Random moments", "Small, ordinary moments that somehow stayed with me."],
    ["Late conversations", "The ones where time disappeared and I didn’t mind."],
    ["The moments I started noticing you differently", "It was quiet. Then it was impossible to ignore."],
    ["Somewhere along the way…", "The line between friend and someone special blurred."],
    ["And here we are.", "And somehow, you became someone I don’t want to lose."],
  ],
  cards: [
    ["Your smile.", "It makes the whole day easier."],
    ["The way you carry yourself.", "Calm, graceful, completely your own."],
    ["Our conversations.", "I never run out of things to tell you."],
    ["The little things you probably don’t even realise I notice.", "I notice. Every single one."],
    ["The way you somehow stay on my mind.", "Even when I’m busy. Especially then."],
  ],
  letterTitle: "For Tife,",
  letter: [
    "Maybe love isn’t always about knowing exactly where you’re going. Maybe sometimes, it’s simply about finding someone you genuinely want beside you while you figure it out.",
    "And somehow, along this journey, you became that person for me.",
    "I don’t know where this road leads, but I’d love to discover it with you.",
    "Let’s take the next step together. 💙",
  ],
};
