/* Everything you are likely to change is in this file. */
window.SHOP = {
  /* Your Gumroad product link, for example 'https://yourname.gumroad.com/l/abcde'.
     While this is empty, the buy buttons say that checkout is not connected. */
  gumroad: 'https://bondweb.gumroad.com/l/shpuoc',
  /* The full price on Gumroad. */
  price: '$100',

  /* The price steps. Make the same code on Gumroad (Checkout, Discounts): a fixed $81 off, so $100 becomes $19.
     slots.booked counts the sales at this price on every platform. The page does not count by itself: change it here
     when slots are sold. before is the step that is closed, next is the price that follows.
     ends: the first day the code no longer works, for example '2027-02-01' (midnight India time). While it is empty,
     the page names no date. code: '' turns the discount off and shows the full price. */
  sale: { code: 'STUDIO19', off: '81%', price: '$19', ends: '', slots: { total: 50, booked: 30 }, before: { price: '$9.99', sold: 100 }, next: '$29' },

  /* false shows the names of the AI apps without their logos. */
  logos: true,

  /* The AI apps on the page: name, logo in media/logos, the folder for skills, and which app it means exactly. */
  apps: [
    { name: 'Claude',  logo: 'claude',  folder: '~/.claude/skills', exact: 'Claude Code' },
    { name: 'ChatGPT', logo: 'chatgpt', folder: '~/.agents/skills', exact: 'the ChatGPT desktop app and Codex' },
    { name: 'Gemini',  logo: 'gemini',  folder: '~/.agents/skills', exact: 'Gemini through Antigravity' },
    { name: 'Cursor',  logo: 'cursor',  folder: '~/.agents/skills', exact: 'Cursor (now Grok Build)' },
    { name: 'Copilot', logo: 'copilot', folder: '~/.agents/skills', exact: 'GitHub Copilot' },
  ],

  /* The table in the buy box. */
  facts: [
    ['Includes', ['3 playable games', '5 skills', '6 illustrated guides (PDF)', 'All prompts as text', 'Night Cart starter film']],
    ['Updates', 'Lifetime, included in the price'],
    ['Works with', 'Claude, ChatGPT, Gemini, Cursor and GitHub Copilot'],
  ],

  /* Clips on the big screen: media/games/<file>.mp4, <file>.jpg and <file>-thumb.jpg */
  clips: [
    { file: 'ice',   name: 'Ice Night',     by: 'Rubzem',      post: '2135524414813004248' },
    { file: 'surf',  name: 'Green Room',    by: 'sobedominik', post: '2135809222478909569' },
    { file: 'beach', name: 'Beach Crash',   by: 'Leo_Elory',   post: '2135818473142120490' },
    { file: 'lava',  name: 'The Lava King', by: 'Leo_Elory',   post: '2135219553596743873' },
    { file: 'sand',  name: 'Sand Rider',    by: 'Haruk9an',    post: '2135792183231869316' },
    { file: 'train', name: 'Train Surfer',  by: 'Leo_Elory',   post: '2136176405067223504' },
  ],

  /* The buttons in the free section: what it is, the ask, and the tools (names from js/repos.js). */
  starters: [
    { name: 'Ball maze', ask: 'a 3D ball maze that runs in my browser. I tilt the board with the arrow keys and roll the ball past holes to the exit', tools: ['Three.js', 'Rapier', 'Playwright'] },
    { name: 'Desert race', ask: 'a small 3D desert race that runs in my browser, at sunset. One car, one looping track, a lap timer, and an engine sound that follows the speed', tools: ['Three.js', 'Rapier', 'Three Geospatial', 'Tone.js'] },
    { name: 'Robot arena', ask: 'a 3D arena shooter that runs in my browser. Robots find their way around the walls to reach me and burst into sparks when I hit them', tools: ['Three.js', 'Rapier', 'Recast Navigation JS', 'three.quarks'] },
    { name: 'Island walk', ask: 'a calm third-person walk on a small island, built with React. I can walk, run and jump, and I collect ten shells', tools: ['React Three Fiber', 'Drei', 'Rapier', 'Ecctrl'] },
    { name: 'Unity platformer', ask: 'a one-level 3D platformer in the Unity project I have open, with moving platforms and a finish flag', tools: ['Unity MCP', 'Blender MCP'] },
    { name: 'Godot dungeon', ask: 'a one-room dungeon in the Godot project I have open. I find a key, avoid one enemy and open the door', tools: ['Godot AI', 'Blender MCP'] },
  ],

  /* The game kits. Media: media/kits/<id>.mp4, <id>.jpg and <id>-thumb.jpg. pages: pictures of guide pages with what they show. */
  kits: [
    { id: 'racing', play: '/play/saltridge/', tab: 'Racing', name: 'Racing kit', colour: '#FF7A2F', line: 'Eight cars, one coast road, three laps. You start last.', alt: 'An orange race car overtakes on a coast road at sunset',
      has: [['Playable game', '3 laps, 7 rivals'], ['Racing Game Guide', 'PDF, 22 pages'], ['Prompts', '12, in order'], ['Racing skill', 'for your AI']], pages: [['racing-p1.jpg', 'Cover of the Racing Game Guide'], ['racing-p2.jpg', 'Guide page: How to draw a good corner'], ['racing-p3.jpg', 'Guide page: Rivals who are fun to beat']] },
    { id: 'shooter', play: '/play/lantern-quay/', tab: 'Shooter', name: 'Shooter kit', colour: '#FFB020', line: 'A harbour at night, full of robots. Switch three lamps back on.', alt: 'A shooter in the browser: robots and containers in a harbour at night',
      has: [['Playable game', '3 lamps, 1 boss'], ['Shooter Game Guide', 'PDF, 22 pages'], ['Prompts', '13, in order'], ['Shooter skill', 'for your AI']], pages: [['shooter-p1.jpg', 'Cover of the Shooter Game Guide'], ['shooter-p2.jpg', 'Guide page: a map with three ways'], ['shooter-p3.jpg', 'Guide page: four robots, four questions']] },
    { id: 'monster', play: '/play/reef/', tab: 'Giant monster', name: 'Giant monster kit', colour: '#FF6B57', line: 'You are the monster. Four minutes, five landmarks, one empty city.', alt: 'A giant creature covered in coral walks through a city at dusk',
      has: [['Playable game', '5 landmarks'], ['Giant Monster Guide', 'PDF, 22 pages'], ['Prompts', '14, in order'], ['Monster skill', 'for your AI']], pages: [['monster-p1.jpg', 'Cover of the Giant Monster Guide'], ['monster-p2.jpg', 'Guide page: One heavy step, taken apart'], ['monster-p3.jpg', 'Guide page: How a tower comes down']] },
    { id: 'fight', tab: 'Cage fight', name: 'Cage fight guide', colour: '#4A80FF', line: 'Two fighters, a full crowd, punches with weight. Built prompt by prompt.', alt: 'Two fighters in a cage trade punches and kicks until one is knocked out, then the replay and the winner',
      has: [['The Making of a Fight', 'PDF, 19 pages'], ['Prompts', '20, in order'], ['Works with', 'the Game Studio skill']], pages: [['fight-p1.jpg', 'Cover of The Making of a Fight'], ['fight-p2.jpg', 'Guide page: How a punch lands'], ['fight-p3.jpg', 'Guide page: A crowd close to the cage']] },
  ],

  /* The bundle section: [cover in media/kits, title, what it is, pages], the skills, and what can be opened. */
  guides: [
    ['playbook-cover.jpg', 'Game Studio Playbook', 'What to build first, and eight small games to start from', 28],
    ['film-cover.jpg', 'Film Studio Guide', 'From one sentence to a finished film with sound', 32],
    ['racing-p1.jpg', 'Racing Game Guide', 'Grip, rivals and a track that is fun', 22],
    ['shooter-p1.jpg', 'Shooter Game Guide', 'Aiming, cover and robots that think', 22],
    ['monster-p1.jpg', 'Giant Monster Guide', 'Weight, falling towers and a huge body', 22],
    ['fight-p1.jpg', 'The Making of a Fight', 'How each problem in the cage fight was fixed', 19],
  ],
  skills: [
    ['Game Studio', 'Describe a game, or start from one you like. Your AI builds it to run in a browser tab, so you can play it and say what feels wrong.'],
    ['Film Studio', 'Describe a shot. Your AI works on the scene, the light, the camera and the movement, up to the finished clip.'],
    ['Racing game', 'Cars with grip, rivals that race, and the numbers to start from.'],
    ['Shooter game', 'Weapons that feel right, fair enemies, and tests with bots.'],
    ['Giant monster', 'Huge bodies with weight, and buildings that come down.'],
  ],
  tiles: [
    ['racing-thumb.jpg', 'Saltridge', 'The racing game'],
    ['shooter-thumb.jpg', 'Lantern Quay', 'The shooter'],
    ['monster-thumb.jpg', 'The Reef Walks', 'The giant monster game'],
    ['cart-thumb.jpg', 'Night Cart', 'A starter film with seven AI roles'],
  ],
};
