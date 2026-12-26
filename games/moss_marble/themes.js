const palette=(main,light,dark,skin,hair,gold,glow,cape)=>({main,light,dark,skin,hair,gold,glow,cape});
export const THEMES=Object.freeze({
 woodland:{id:'woodland',title:'The Verdant Kingdom',short:'Woodland',icon:'♧',chapter:'THE VERDANT KINGDOM',tagline:'Where little legends grow.',description:'Mushroom scouts, fox riders and living stone towers in a sunlit forest.',accent:'#d9cf91',background:0x8da898,sun:0xffe2a4,fill:0xaed8da,ground:0x536c4d,tiles:[0x779e45,0xc9c7ab],rock:0x657366,edge:0xa99d72,glow:0xcde877,select:0xffef9f,
  names:{p:'Mushroom Scout',n:'Fox Rider',b:'Grove Oracle',r:'Ancient Treant',q:'Bloom Queen',k:'Oak King'},
  sides:{w:{name:'The Mossguard',short:'Mossguard',ink:'#c4df8c',crest:'✦'},b:{name:'Moonstone Court',short:'Moonstone',ink:'#d6c0ff',crest:'☾'}},
  palettes:{w:palette(0x437a4b,0xb0d574,0x213e30,0xf5cfa0,0x603823,0xe2b957,0xb8ed78,0x284f37),b:palette(0x796496,0xcfb8f1,0x30253f,0xe2d1e9,0x473354,0xc6c5e9,0xca9fff,0x493557)}},
 frost:{id:'frost',title:'The Frostbound Court',short:'Frost',icon:'❄',chapter:'THE FROSTBOUND COURT',tagline:'A crown beneath the aurora.',description:'Snow scouts, wolf riders and crystal guardians on an island of ice.',accent:'#b7e8ed',background:0x506e88,sun:0xd6eeff,fill:0x9ed7ff,ground:0x354c74,tiles:[0x4c8ca7,0xd5e6e9],rock:0x537d9a,edge:0xb1d9df,glow:0x7fe8ef,select:0xffe6a0,
  names:{p:'Snow Scout',n:'Winter Wolf Rider',b:'Aurora Seer',r:'Glacier Sentinel',q:'Crystal Queen',k:'Frost King'},
  sides:{w:{name:'Aurora Guard',short:'Aurora',ink:'#c4f4ff',crest:'❄'},b:{name:'Midnight Court',short:'Midnight',ink:'#d9aff7',crest:'☾'}},
  palettes:{w:palette(0x7db8c7,0xe9faf4,0x274a66,0xffdfbb,0xd9e4e5,0xe0c88c,0x80eeff,0xb6e2e7),b:palette(0x514680,0xc19adc,0x242547,0xd1bded,0x382d5c,0xa8b8d9,0xcc88ff,0x3a3062)}},
 ember:{id:'ember',title:'The Ember Citadel',short:'Ember',icon:'♨',chapter:'THE EMBER CITADEL',tagline:'Small heroes. Burning courage.',description:'Imp scouts, dragon riders and obsidian colossi above a river of molten gold.',accent:'#f1bb7e',background:0x55474a,sun:0xffbd7c,fill:0xae9cd9,ground:0x321f2c,tiles:[0x493c45,0xbd8e6c],rock:0x393540,edge:0x93664d,glow:0xff8b3f,select:0x8bf3f5,
  names:{p:'Cinder Imp',n:'Dragon Rider',b:'Flame Magus',r:'Obsidian Colossus',q:'Phoenix Queen',k:'Forge King'},
  sides:{w:{name:'Dawnfire Legion',short:'Dawnfire',ink:'#ffd29b',crest:'☀'},b:{name:'Ashen Court',short:'Ashen',ink:'#d6b7ec',crest:'◆'}},
  palettes:{w:palette(0xb65232,0xffbd63,0x492e2c,0xffbc83,0x63342b,0xecc06b,0xffa43e,0x872f28),b:palette(0x5c4668,0xb991c4,0x292337,0xbb9ec6,0x352538,0xa7a2b9,0xd28dff,0x3c2849)}},
 clockwork:{id:'clockwork',title:'The Clockwork Observatory',short:'Clockwork',icon:'⚙',chapter:'THE CLOCKWORK OBSERVATORY',tagline:'Every move, a little invention.',description:'Tiny automatons, mechanical steeds and gear-crowned royals in a brass sky palace.',accent:'#edcf8c',background:0x719493,sun:0xffe0a0,fill:0x9dcfd9,ground:0x3c5e62,tiles:[0x447c7d,0xd9c8a0],rock:0x556f71,edge:0xbd985c,glow:0x71e2d9,select:0xffe7a4,
  names:{p:'Clockwork Page',n:'Brass Cavalier',b:'Astral Engineer',r:'Gear Bastion',q:'Empress Automata',k:'Clockwork Sovereign'},
  sides:{w:{name:'Brass Assembly',short:'Brass',ink:'#ffe0a1',crest:'⚙'},b:{name:'Cobalt Syndicate',short:'Cobalt',ink:'#a6d9f1',crest:'◆'}},
  palettes:{w:palette(0x9d793e,0xe5c888,0x344f50,0xd9b573,0x795536,0xe8c573,0x83eddd,0x287775),b:palette(0x385876,0x93c7d9,0x223345,0x9eabbf,0x303f56,0xc5c3d5,0x8ebeff,0x324c79)}}
});
export const themeFor=id=>typeof id==='string'&&Object.hasOwn(THEMES,id)?THEMES[id]:THEMES.woodland;
export const THEME_IDS=Object.freeze(Object.keys(THEMES));
