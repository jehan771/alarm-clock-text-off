# alarm-clock-text-off

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/jehan771/alarm-clock-text-off/blob/main/LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-green.svg)](https://github.com/jehan771/alarm-clock-text-off)
[![make.fun entry](https://img.shields.io/badge/make.fun-entry-orange.svg)](https://github.com/jehan771/alarm-clock-text-off)

Entry for the make.fun bounty "The 5 A.M. Alarm Clock Text-Off": a program
that deterministically writes one funny line — the text an alarm clock would
send its owner at 5 A.M., ending with a period — to `entry.txt` in the output
directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). The line plays on
appliance gossip: the alarm has already told the coffee machine you are
getting up, so staying in bed disappoints two appliances at once.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node --experimental-strip-types main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

[![make.fun competition](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)
[![make.fun rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/jehan771/alarm-clock-text-off/rank.svg)](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/jehan771/alarm-clock-text-off/rank.svg)
[![make.fun reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/jehan771/alarm-clock-text-off/reward.svg)](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/jehan771/alarm-clock-text-off/reward.svg)
