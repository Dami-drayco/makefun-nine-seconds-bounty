[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) [![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Dami-drayco/makefun-nine-seconds-bounty/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) [![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Dami-drayco/makefun-nine-seconds-bounty/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
# Nine seconds before the deadline — make.fun entry

**Entrant:** @drayco on make.fun / @Itsdrayco on X / GitHub Dami-drayco
**Bounty:** [Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600) — $100 USDC, top 50 paid (1st $20, 50th $1)
**Deadline:** Tue Dec 1, 2026, 06:00 UTC = 1:00 AM EST = 07:00 WAT
**Score:** views + 10 × (likes + reposts + quotes + replies)

## The X post

- **Post:** https://x.com/itsdrayco/status/2127552123625754856
- **Text (152 characters):** "Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600 makefun-scooter-silver-pasture"
- **Video:** `makefun-nine-seconds.mp4` — 10.0s, 1080×1920 (9:16). Countdown 9 to 1 as entries land and the scoreboard settles, then the leaderboard locks, ending with make.fun's official referral end card from the press pack, with Damilare's referral code `ma6xsw08` in the card's field. Large overlays also show the referral code and the play code `makefun-scooter-silver-pasture`.
- **Referral code:** `ma6xsw08` — https://make.fun/r/ma6xsw08
- **Play code:** `makefun-scooter-silver-pasture` (code 1 of 4 on @drayco's make.fun account)

## The program

`main.ts` is the entry program. Node 22.18+ (a newer release such as Node 24 counts), standard library only, no network, no dependencies. It prints the submission details as JSON.

```sh
node main.ts
```

## Files

- `main.ts` — entry program (see above)
- `POST.json` — the X post address, at the repo root
- `transcripts.md` — summary transcripts of the agent sessions that decided the video's creative, made/rendered it, and wrote this repo
- `LICENSE` — MIT

## Note on POST.json

The bounty page says only that POST.json must sit at the repository root "naming the post's address on X" — it publishes no exact field schema. This file therefore carries the address under both `post` and `post_url` so either reading finds it. See `transcripts.md` / `SUBMIT-CHECKLIST.md` for that uncertainty.
