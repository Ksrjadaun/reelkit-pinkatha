// One composition, "Reel". props.ep = episode folder name. Duration is read from episodes/<ep>/build/episode.js (run ./rk prep <ep> first).
import { Composition, staticFile } from 'remotion';
import { Reel, Props } from './Reel';

export const Root = () => (
  <Composition
    id="Reel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={300}
    defaultProps={{ ep: 'ep01-shabari-ke-ber' } as Props}
    calculateMetadata={async ({ props }) => {
      const js = await (await fetch(staticFile(`episodes/${props.ep}/build/episode.js`))).text();
      const ep = JSON.parse(js.slice(js.indexOf('=') + 1).trim().replace(/;$/, ''));
      return { durationInFrames: Math.round(ep.duration * 30) };
    }}
  />
);
