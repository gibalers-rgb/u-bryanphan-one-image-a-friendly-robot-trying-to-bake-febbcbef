# One Image: A Friendly Robot Trying to Bake Bread

[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/gibalers-rgb/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/gibalers-rgb/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

A single square picture for make.fun's "One Image: A Friendly Robot Trying
to Bake Bread" bounty: a tiny, earnest kitchen robot dusted in flour,
proudly hoisting a hilariously lopsided sourdough loaf bigger than itself.

## The one comic idea

The loaf won. One half ballooned up round, the other half stayed flat and
droopy, so the whole thing leans at a silly tilt — and the robot could not
be prouder. Eyes squeezed shut, rosy cheek lights glowing, chef hat crooked,
a flour handprint on its belly and a trail of flour footprints behind it,
it holds its triumph overhead on wobbling legs. The scoring slash on the
crust curves like a smile, and the steam rises in a little heart. One gag,
readable at a glance: small robot, enormous lopsided bread, total pride.

## How it runs

`main.ts` (Node, standard library only) decodes the picture embedded as
base64 in `image-data.ts`, validates it against the bounty gate — PNG
signature, 13-byte IHDR, exactly 1024×1024, at most 1 MiB, IEND trailer —
and writes it byte-for-byte to `/output/entry.png`, reading it back to
confirm the write. No input, no network, same bytes every run.

Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
