import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { free, move, path, zones, clearSegment } from "../app/hq/plan.ts";
import { services } from "../app/hq/services.ts";
import { services as crm } from "../lib/crm/validation.ts";

test("all zones match the request form in order", () => {
  assert.deepEqual(
    services.map((s) => s.title),
    [...crm],
  );
  assert.equal(zones.length, 7);
  for (const { eye } of zones) assert.ok(free(...eye));
});
test("movement cannot tunnel through the desk or leave the room", () => {
  assert.ok(move([0, 3], 0, -10)[1] > 0.24);
  assert.ok(move([0, 3], 0, 100)[1] < 4.7);
  assert.ok(!clearSegment([-2, 1], [1, -2]));
  assert.ok(!clearSegment([0, 3], [0, -4]));
});
test("cinematic paths stay outside every obstacle", () => {
  let checked = 0;
  for (let x = -5.6; x < 5.7; x += 0.43)
    for (let z = -4.56; z < 4.7; z += 0.37) {
      if (!free(x, z)) continue;
      for (const { eye } of zones) {
        let last = [x, z];
        const route = path(last, eye);
        assert.deepEqual(route.at(-1), eye, "from " + last + " to " + eye);
        for (const next of route) {
          assert.ok(clearSegment(last, next));
          for (let i = 1; i <= 140; i++) {
            const t = i / 140;
            assert.ok(
              free(
                last[0] * (1 - t) + next[0] * t,
                last[1] * (1 - t) + next[1] * t,
              ),
            );
          }
          last = next;
        }
        checked++;
      }
    }
  assert.ok(checked > 2000);
  console.log(checked, "routes verified");
});
test("portfolio and gallery reference local files", () => {
  const source = readFileSync(
    new URL("../app/immersive-portfolio.tsx", import.meta.url),
    "utf8",
  );
  const paths = [
    ...source.matchAll(/(?:file|preview|logo|image):\s*"([^"]+)"/g),
  ].map((m) => m[1]);
  assert.equal(paths.length, 54);
  for (const p of paths)
    assert.ok(existsSync(new URL("../public" + p, import.meta.url)), p);
});
