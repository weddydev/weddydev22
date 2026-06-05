import { useState } from "react";

import { Closing } from "@/components/wedding/Closing";
import { Countdown } from "@/components/wedding/Countdown";
import { Curtains } from "@/components/wedding/Curtains";
import { Details } from "@/components/wedding/Details";
import { Family } from "@/components/wedding/Family";
import { Gallery } from "@/components/wedding/Gallery";
import { Hero } from "@/components/wedding/Hero";
import { MusicToggle } from "@/components/wedding/MusicToggle";
import { Particles } from "@/components/wedding/Particles";
import { Program } from "@/components/wedding/Program";
import { Rsvp } from "@/components/wedding/Rsvp";
import { Story } from "@/components/wedding/Story";

export default function App() {
  const [opened] = useState(true);

  return (
    <main className="relative overflow-x-hidden bg-ivory text-foreground">
      <Curtains open={opened} />
      <MusicToggle />

      <div className="pointer-events-none fixed inset-0 z-0">
        <Particles count={22} />
      </div>

      <div className="relative z-10">
        <Hero />
        <Story />
        <Details />
        <Gallery />
        <Program />
        <Countdown />
        <Family />
        <Rsvp />
        <Closing />
      </div>
    </main>
  );
}
