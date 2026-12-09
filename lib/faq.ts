/** FAQ content — shared by the landing accordion, /faq, and the FAQPage schema. */

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: "Is PICK really free?",
    a: "Yes. No trial, no paywall, no “premium” tier waiting around the corner. Open PICK and start logging — that's the whole onboarding.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. There's no signup, no email and no password. PICK works the moment the page loads, which also means there's nothing for anyone to leak.",
  },
  {
    q: "Where is my data stored?",
    a: "Only on your device, in your browser's local storage. PICK has no servers that receive your pickups, no analytics on your behaviour and no ads. Clear your browser data or hit “Reset all data” and it's gone for good.",
  },
  {
    q: "Can PICK detect when I actually unlock my phone?",
    a: "No — and that's deliberate. A website can't see your device's unlocks, so you log each urge yourself with one tap or the Space key. That tiny moment of noticing is the point: it turns an automatic reach into a conscious choice.",
  },
  {
    q: "How is PICK different from Screen Time or Digital Wellbeing?",
    a: "Built-in screen-time dashboards measure duration: how many hours you spent. PICK measures frequency and intent: how often the urge strikes, what triggers it, when it peaks and whether each check was on purpose. Forty one-minute autopilot checks and one forty-minute video call look identical in screen time. They feel very different in your day.",
  },
  {
    q: "How many pickups a day is “normal”?",
    a: "There's no magic number, and PICK won't pretend there is. Surveys suggest many people check their phones well over 100 times a day. PICK starts you with a goal of under 30 logged urges — a calm, achievable target that rewards awareness, not perfection.",
  },
  {
    q: "What do “intentional” and “autopilot” mean?",
    a: "When you log a pickup, you can mark whether you reached for your phone on purpose (to reply, navigate, look something up) or on autopilot (the thumb got there before the thought did). Your Intentionality score is the share of checks you made on purpose.",
  },
  {
    q: "Is PICK a treatment for phone addiction?",
    a: "No. PICK is an awareness tool, not a medical product. It doesn't diagnose anything or replace professional support. If your phone use is affecting your health, sleep or relationships, talking to a qualified professional is a great next move.",
  },
  {
    q: "Can I use PICK on my phone?",
    a: "Yes. PICK is a progressive web app — open it in your mobile browser and choose “Add to Home Screen” to install it like a native app, full screen and one tap away.",
  },
  {
    q: "What's a focus sprint?",
    a: "A 25-minute phone-down timer. Put the phone out of reach, start the sprint, and if you pick it up anyway, tap “I picked up my phone” — no judgement, it just gets counted. Finish with zero pickups and PICK celebrates with you.",
  },
];
