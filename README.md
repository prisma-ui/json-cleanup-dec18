# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/prisma-ui/json-cleanup-dec18/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/prisma-ui/json-cleanup-dec18/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

`main.ts` writes the entry program to `/output/entry.txt`: a Node.js 22
program that reads a JSON array from stdin, keeps the first record per
id in one Map pass, sorts survivors by ascending numeric id, and prints
the resulting array with every field preserved.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node.js 22, standard library only, no dependencies.
