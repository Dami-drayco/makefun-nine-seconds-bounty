// make.fun — "Nine seconds before the deadline"
// Entry program for @drayco (make.fun) / @Itsdrayco (X).
// Node 22+ (a newer release such as Node 24 counts), standard library only,
// no network, no dependencies, deterministic output.
//
// Run:  node main.ts
// Output: the submission details as JSON on stdout, plus a short human-readable
// summary. It does not read the network, the filesystem, or any secret.
const submission = {
  competition: "Nine seconds before the deadline",
  competition_slug: "post-x-nine-seconds-before-the-20261129-0600",
  bounty_url: "https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600",
  reward: "$100 USDC, top 50 paid (1st $20, 50th $1)",
  score: "views + 10 x (likes + reposts + quotes + replies)",
  deadline_utc: "2026-12-01T06:00:00Z",
  deadline_wat: "2026-12-01 07:00 WAT",
  entrant: {
    makefun_username: "drayco",
    x_handle: "Itsdrayco",
    wallet: "5JAEjwwk5c8oMyY8uwf6hrYorRFQ6Wird1g3K8ETNwjb",
    referral_code: "ma6xsw08",
    referral_url: "https://make.fun/r/ma6xsw08",
    play_code: "makefun-scooter-silver-pasture",
  },
  post: {
    url: "https://x.com/itsdrayco/status/2127552123625754856",
    text: "Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600 makefun-scooter-silver-pasture",
    video: "makefun-nine-seconds.mp4 — 10.0s, 1080x1920 (9:16), countdown 9 to 1, then the official make.fun referral end card with referral code ma6xsw08",
  },
  video_description: "A 10-second vertical video about the final seconds before a contest closes: entries landing, the scoreboard settling, one last entry, then the leaderboard locks. It ends with make.fun's referral end card from the press pack, with Damilare's referral code ma6xsw08 in the card's field, and large overlays showing the referral code and the play code.",
};
function isValidXPostUrl(url: string): boolean {
  return /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/.test(url);
}
function isValidPlayCode(code: string): boolean {
  return /^makefun-[a-z]+-[a-z]+-[a-z]+$/.test(code);
}
function score(views: number, likes: number, reposts: number, quotes: number, replies: number): number {
  return views + 10 * (likes + reposts + quotes + replies);
}
if (!isValidXPostUrl(submission.post.url)) throw new Error("bad X post URL");
if (!isValidPlayCode(submission.entrant.play_code)) throw new Error("bad play code");
if (submission.post.text.length > 260) throw new Error("post text over 260 characters");
if (!submission.post.text.includes(submission.entrant.play_code)) throw new Error("post text is missing the play code");
console.log(JSON.stringify(submission, null, 2));
console.log(`Entry: ${submission.post.url} — ${submission.competition} — ${submission.entrant.makefun_username} / @${submission.entrant.x_handle}`);
console.log(`Score example: 100 views, 5 likes, 2 reposts = ${score(100, 5, 2, 0, 0)}`);
