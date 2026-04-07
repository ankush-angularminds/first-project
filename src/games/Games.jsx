import Assembly from "./assembly/Assembly";
import Tenzies from "./tenzies/Tenzies";
import { clsx } from "clsx";

export default function Games() {
  return (
    <main className={clsx("games", "assembly-game")}>
      {/* <Tenzies /> */}
      <Assembly />
    </main>
  );
}
