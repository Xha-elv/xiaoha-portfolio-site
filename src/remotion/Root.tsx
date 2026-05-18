import { Composition } from "remotion";
import { EntryLeafBackground } from "./EntryLeafBackground";

export function RemotionRoot() {
  return (
    <Composition
      id="EntryLeafBackground"
      component={EntryLeafBackground}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
    />
  );
}
