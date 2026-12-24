# Game discovery and ads for AI games

## Four playable browser games

Play [Solar Dash](https://lootlet.beartw.com/play/flare), [Dusk Stack](https://lootlet.beartw.com/play/stack), [Reef Rush](https://lootlet.beartw.com/play/reef) or [Echo Peaks](https://lootlet.beartw.com/play/echo). Finish a round and switch from My games to Cross-promotion. Start a recommended game to see a referral confirmation. Two simulated studios share a demo catalogue isolated from live partners. No real ads or payouts.

The `play/` source uses the SDK in `assets/`. Serve this folder at the root of an HTTPS site with extensionless HTML routes. Portfolio mode needs no service. Exchange mode uses the exact enrolled URLs on the hosted demo. Do not impersonate another game. [Setup guide](https://lootlet.beartw.com/sdk#discovery).

## Ad previews

[Try a rewarded ad in the browser](https://lootlet.beartw.com/rewarded-video-ads#retry-demo) without an account. Skip the three-second sample, restart for free, then finish a sample to see the extra try. The example uses simulated ads.

For a game you already host, [compare ad SDKs for AI games](https://lootlet.beartw.com/ai-game-ad-sdk) or [test one placement with a coding agent](https://lootlet.beartw.com/agents). An agent can submit a public game URL for review with creator permission. No website login is required.

## Try the placement lab

Download this repository and open [placement-lab/index.html](placement-lab/index.html) in a browser. Switch from active play to a failed attempt. Compare completing and skipping the optional video. Try the results screen twice in one session and test empty inventory in the menu.

## Match events to formats

Run `node recipes.cjs` with Node.js 20+. The examples compare a puzzle hint, an arcade scoreboard and a reserved idle game banner. Each one also tests a screen that stays ad-free.

Both demos use a bundled copy of the [Lootlet SDK preview](https://github.com/beartw-hq/lootlet-sdk). All placements and approvals are simulated locally. No ad calls, tracking or payments.

[SDK guide](https://lootlet.beartw.com/sdk) · [Coding agent skill](https://github.com/beartw-hq/lootlet-agent-skills)
