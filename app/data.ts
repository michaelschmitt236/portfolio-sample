export const skills = [
{title:'General-Purpose Programming',items:['TypeScript','JavaScript','Python','C#','Java','Go','Rust']},
{title:'Systems Programming',items:['C','C++','Rust','Zig','Assembly']},
{title:'Web Development',items:['TypeScript','JavaScript','HTML5','CSS3','PHP']},
{title:'Backend Development',items:['TypeScript','C#','Python','Go','Java','Rust','PHP']},
{title:'Scripting & Automation',items:['Lua','Python','Bash','PowerShell','JavaScript']},
{title:'Database & Query Languages',items:['SQL','PL/SQL','T-SQL','GraphQL']},
];

export type SkillIcon = {name:string;slug?:string;color?:string;mono?:string};
export const skillRows:SkillIcon[][] = [
[
{name:'TypeScript',slug:'typescript',color:'3178C6'},
{name:'JavaScript',slug:'javascript',color:'F7DF1E'},
{name:'Python',slug:'python',color:'3776AB'},
{name:'C#',mono:'C#'},
{name:'Java',slug:'openjdk',color:'ED8B00'},
{name:'Go',slug:'go',color:'00ADD8'},
{name:'Rust',slug:'rust',color:'DEA584'},
],
[
{name:'C',slug:'c',color:'A8B9CC'},
{name:'C++',slug:'cplusplus',color:'00599C'},
{name:'Zig',slug:'zig',color:'F7A41D'},
{name:'Assembly',mono:'ASM'},
{name:'HTML5',slug:'html5',color:'E34F26'},
{name:'CSS3',slug:'css',color:'1572B6'},
{name:'PHP',slug:'php',color:'777BB4'},
],
[
{name:'Lua',slug:'lua',color:'2C2D72'},
{name:'Bash',slug:'gnubash',color:'4EAA25'},
{name:'PowerShell',mono:'Shell'},
{name:'SQL',mono:'SQL'},
{name:'PL/SQL',mono:'PL'},
{name:'T-SQL',mono:'TSQ'},
{name:'GraphQL',slug:'graphql',color:'E10098'},
],
];
export type Project = {name:string,url:string,description:string,role:string,category:string,accent:string,image:string};
export const projects:Project[] = [
{name:'mod.io',url:'https://mod.io/',image:'/projects/modio.jpg',description:'mod.io is a user-generated-content and modding platform that lets games add mod discovery, uploads, downloads, and moderation through an API. It provides an open-source C/C++ SDK and Unity/Unreal integrations, making it a strong match for your C background and interest in platform infrastructure and developer tooling.',role:'I designed and built the modding platform’s APIs, upload/download infrastructure, authentication, moderation, analytics, and the C/C++ SDK used by game developers. My work connected game clients, backend services, and developer tools.',category:'Developer Tools',accent:'#59d9ec'},
{name:'Game Jolt',url:'https://gamejolt.com/',image:'/projects/gamejolt.jpg',description:'Game Jolt is an indie-game distribution and community platform where developers publish games, share devlogs, and build player communities. It is less mainstream than Steam or itch.io and offers a practical environment for full-stack product work: storefronts, uploads, profiles, feeds, payments, and community features.',role:'I built the player-facing and creator-facing product, including game pages, uploads, profiles, communities, discovery, payments, and developer dashboards. I also owned the backend services, reliability, and infrastructure powering the web platform.',category:'Platforms',accent:'#b8e1ff'},
{name:'InstGame',url:'https://instgame.com/',image:'/projects/instgame.jpg',description:'InstGame is a free game-distribution platform for browser and downloadable PC games, aimed at players who want instant access and developers who need a simpler publishing and monetization alternative. It is a good fit for building the platform layer: game pages, downloads, payments, catalogs, and player-facing web experiences.',role:'I built the distribution platform itself, including the game catalog, player discovery, downloads, browser-game delivery, payments, publisher onboarding, and analytics. My work focused primarily on full-stack product and platform engineering.',category:'Platforms',accent:'#d7c5ff'},
{name:'indie.io',url:'https://www.indie.io/',image:'/projects/indieio.jpg',description:'indie.io is an indie-game publisher and platform ecosystem that includes distribution, Indie Pass, and the wiki.gg network. It is a strong match for the product/platform side of gaming: helping independent developers distribute, monetize, support, and grow games across many channels.',role:'I built the developer-facing platform, including publishing workflows, distribution integrations, analytics, creator dashboards, Indie Pass, and wiki.gg infrastructure. My focus was making game distribution, monetization, and support simpler for independent developers.',category:'Platforms',accent:'#cde9dc'},
];
