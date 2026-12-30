/* Everything you are likely to change is in this file. */
window.SHOP = {
  /* Your Gumroad product link, for example 'https://yourname.gumroad.com/l/abcde'.
     While this is empty, the buy buttons say that checkout is not connected. */
  gumroad: 'https://bondweb.gumroad.com/l/shpuoc',
  /* The full price on Gumroad. */
  price: '$100',

  /* The New Year code. Make the same code on Gumroad (Checkout, Discounts): a fixed $90.01 off,
     so $100 becomes exactly $9.99, with the same end date.
     ends: the first day the code no longer works, for example '2027-01-16'. It ends at midnight India time, like the code
     on Gumroad. From then the page shows the full price
     by itself. While it is empty, the page names no date. code: '' turns the sale off. */
  sale: { code: 'HAPPYNEWYEAR2027', off: '90%', price: '$9.99', ends: '2027-01-16' },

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

  /* The table in the buy box. A row with an empty value stays hidden, so fill these in once the skills are final. */
  facts: [
    ['Includes', ['Game Studio skill', 'Film Studio skill', 'Game Studio Playbook (PDF)', 'Film Studio Guide (PDF)', 'The Making of a Fight (PDF and prompts)', 'Night Cart starter film']],
    ['Works with', 'Claude, ChatGPT, Gemini, Cursor and GitHub Copilot'],
    ['Bought separately', ''],
    ['Tested on', ''],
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

  /* The buttons in the free section: what it is, the ask, and the tools (names from the list below). */
  starters: [
    { name: 'Ball maze', ask: 'a 3D ball maze that runs in my browser. I tilt the board with the arrow keys and roll the ball past holes to the exit', tools: ['Three.js', 'Rapier', 'Playwright'] },
    { name: 'Desert race', ask: 'a small 3D desert race that runs in my browser, at sunset. One car, one looping track, a lap timer, and an engine sound that follows the speed', tools: ['Three.js', 'Rapier', 'Three Geospatial', 'Tone.js'] },
    { name: 'Robot arena', ask: 'a 3D arena shooter that runs in my browser. Robots find their way around the walls to reach me and burst into sparks when I hit them', tools: ['Three.js', 'Rapier', 'Recast Navigation JS', 'three.quarks'] },
    { name: 'Island walk', ask: 'a calm third-person walk on a small island, built with React. I can walk, run and jump, and I collect ten shells', tools: ['React Three Fiber', 'Drei', 'Rapier', 'Ecctrl'] },
    { name: 'Unity platformer', ask: 'a one-level 3D platformer in the Unity project I have open, with moving platforms and a finish flag', tools: ['Unity MCP', 'Blender MCP'] },
    { name: 'Godot dungeon', ask: 'a one-room dungeon in the Godot project I have open. I find a key, avoid one enemy and open the door', tools: ['Godot AI', 'Blender MCP'] },
  ],

  /* The free section: [GitHub path, name, what it does, stars in thousands]. Stars counted on 29 December 2026. */
  free: [
    { group: 'World', tools: [
      ['Donchitos/Claude-Code-Game-Studios', 'Claude Code Game Studios', 'For Claude Code: 49 agents that split the work like a game team', '45k'],
      ['mrdoob/three.js', 'Three.js', '3D graphics in a browser tab', '123k'],
      ['pmndrs/react-three-fiber', 'React Three Fiber', 'Three.js scenes written as React components', '34.8k'],
      ['pmndrs/drei', 'Drei', 'Ready-made cameras, controls and lights for React Three Fiber', '10.4k'],
      ['takram-design-engineering/three-geospatial', 'Three Geospatial', 'Realistic sky, clouds and sunsets', '1.9k'],
    ] },
    { group: 'Physics and movement', tools: [
      ['dimforge/rapier', 'Rapier', 'Weight, falls and collisions', '6.6k'],
      ['pmndrs/ecctrl', 'Ecctrl', 'A character controller for React Three Fiber and Rapier', '0.8k'],
      ['isaac-mason/recast-navigation-js', 'Recast Navigation JS', 'Lets enemies find their way around walls', '0.5k'],
      ['gkjohnson/three-bvh-csg', 'three-bvh-csg', 'Cuts holes in 3D shapes while the game runs', '1k'],
    ] },
    { group: 'Models, effects and sound', tools: [
      ['img2threejs/img2threejs', 'img2threejs', 'Rebuilds the object in a photo as Three.js code', '24.2k'],
      ['microsoft/TRELLIS.2', 'TRELLIS.2', 'Turns one image into a 3D model. Needs an NVIDIA card with 24 GB of memory', '14.2k'],
      ['VAST-AI-Research/UniRig', 'UniRig', 'Adds a skeleton to a 3D model. Needs an NVIDIA card with 8 GB of memory', '3k'],
      ['donmccurdy/glTF-Transform', 'glTF Transform', 'Shrinks 3D files so the game loads faster', '2.3k'],
      ['Alchemist0823/three.quarks', 'three.quarks', 'Explosions, sparks and trails', '1.6k'],
      ['Tonejs/Tone.js', 'Tone.js', 'Music and sound made in code', '15.2k'],
    ] },
    { group: 'Editors and testing', tools: [
      ['ahujasid/mcp-for-blender', 'Blender MCP', 'Lets your AI model inside Blender', '42.3k'],
      ['CoplayDev/unity-mcp', 'Unity MCP', 'Lets your AI work inside the Unity editor', '17.2k'],
      ['hi-godot/godot-ai', 'Godot AI', 'Lets your AI work inside the Godot editor', '4.4k'],
      ['ChromeDevTools/chrome-devtools-mcp', 'Chrome DevTools MCP', 'Shows your AI why a page is slow', '64.9k'],
      ['microsoft/playwright', 'Playwright', 'Lets your AI play the game and look for bugs', '104k'],
    ] },
  ],
};
