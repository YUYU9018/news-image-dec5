# news-image-dec5

![news-image-20261205](https://make.fun/badge/news-image-20261205.svg)
![rank](https://make.fun/badge/news-image-20261205/YUYU9018/news-image-dec5/rank.svg)
![reward](https://make.fun/badge/news-image-20261205/YUYU9018/news-image-dec5/reward.svg)

Sum up 5 December's world news in one image — entry for the [make.fun bounty](https://make.fun/bounty/news-image-20261205).

## The image

`entry.png` (1024×1024, 873,129 bytes) sums up five verified world-news stories from 5 December 2026:

1. **Blast at Russian nuclear centre** — 5 killed in a gunpowder blast at the Sarov nuclear research centre; no radiation threat. (Reuters / AP / CNN)
2. **Bolton jailed for 6 months** — Ex-Trump adviser John Bolton sentenced to 6 months in prison and a $2.25m fine. (CNN / WSJ)
3. **Nvidia sinks 7.8%** — Nvidia falls 7.8% to $138.81 as AI fears drag the Nasdaq down 2.4%. (WSJ / AP)
4. **UN: $2.8bn to stop famine** — UN chief Guterres appeals for $2.8bn to avert famine in the Horn of Africa. (UN News)
5. **Bitcoin below $50,000** — Bitcoin drops below $50,000 for the first time since August 2024. (WSJ / Decrypt)

Every number on the image was verified against a published source; no figures were invented.

## How it works

`main.ts` (Node 22, zero dependencies, no network) deterministically copies `entry.png` to `/output/entry.png`. Two runs produce byte-identical output.

```
node main.ts
```

## Files

- `entry.png` — the news image (1024×1024 PNG)
- `main.ts` — deterministic entry point
- `LICENSE` — MIT
