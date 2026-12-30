# ArrowFlow daily leaderboard

A Cloudflare Worker (`bg27-arrowflow`, https://bg27-arrowflow.fc27-fpl.workers.dev) with one KV namespace
(`bg27-arrowflow`, id `2681d7c5dc3b4ea3b8c6776439425f92`, bound as `KV`). It works like Word Rush's board.

- `GET /api/start?day=D`: a signed start token for today's puzzle (D = UTC day number).
- `GET /api/board?day=D`: the top 100 for that day, fastest first (time = seconds + 10 per blocked tap), and the total.
- `POST /api/score` `{day, name, key, seq, secs, token}`: checks the token, rebuilds the day's board with the game's own
  generator, replays every tap (blocked taps count +10 s), requires the board to end empty, and checks the time against
  the token (no faster than 0.2 s a line, no longer than the time since the token). Nicknames are claimed by the first
  device to post; the device keeps a secret key. One time per nickname per puzzle; boards are kept 400 days.

**Nickname filter** (`nickname.js`, pasted in by `build.py`): refuses swear words, slurs, sexual terms and names that could pass
for us or Apple, including spaced-out, accented, repeated-letter and number-for-letter spellings. Short words that hide in
ordinary ones (cock in peacock, sex in Essex) only count as whole words, and a list of safe words (Scunthorpe, therapist…)
is let through. Names already on a board that fail it show as "Player". Test: `node test/nickname.test.cjs`.

**Removing a reported nickname** (no deploy needed): add it, in lower case, to the JSON list in the KV key `cfg:banned`. It then
shows as "Player" on every board and can't post again:
`curl -X PUT "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT/storage/kv/namespaces/2681d7c5dc3b4ea3b8c6776439425f92/values/cfg:banned" --data '["name1","name2"]'`
(read the current list first with a GET on the same address, and keep its names).

`build.py` pastes the generator from `../index.html` (between `GEN:START` and `GEN:END`) into `src.js`. Run
`CF_ACCOUNT=… KV_ID=2681d7c5dc3b4ea3b8c6776439425f92 ./deploy.sh` after any change to the generator, or the server
will rebuild different boards and refuse every solve.
