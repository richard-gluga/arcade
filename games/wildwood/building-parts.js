// Stable item IDs. Orientation and door halves are voxel states, not extra items.
const names=[
 ['Oak slab','#bd9467'],['Oak stairs','#bd9467'],['Oak stairs','#bd9467'],['Oak stairs','#bd9467'],['Oak stairs','#bd9467'],
 ['Oak door','#9d744b'],['Oak door','#9d744b'],['Oak door','#9d744b'],['Oak door','#9d744b'],['Oak door','#9d744b'],['Oak door','#9d744b'],['Oak door','#9d744b'],['Oak door','#9d744b'],
 ['Garden fence','#af8b60'],['Patchwork bed','#bc858b'],['Oak chair','#b98c5a'],['Oak chair','#b98c5a'],['Oak chair','#b98c5a'],['Oak chair','#b98c5a'],
 ['Dining table','#b6956c'],['Bookshelf','#8d7555'],['Potted fern','#719356'],['Rose plaster','#ce929c'],['Sky plaster','#8cb8cf'],['Sage plaster','#9bb48a'],['Ochre plaster','#d6b56f'],['Midnight plaster','#697694'],
 ['River mosaic','#69b3b3'],['Village noticeboard','#bc9a6d'],['Kitchen garden','#7d9958'],['Carpenter bench','#ac8054'],['Weaver loom','#c5a4b5'],['Market stall','#d7b56e'],['Explorer desk','#799fa4'],
 ['Azure crystal','#86c7e1'],['Sunlit tile','#ead08a'],['Violet stone','#a196c4'],['Star telescope','#b9ad78'],['Valley banner','#cc8f9a'],['Seed pouch','#9dac67'],['Garden herbs','#91b76b'],['Garden soup','#cfad6e'],['Builder’s mallet','#a88865'],['Trail map','#d5cba8'],
 ['Wayfinder flag','#d4b86c'],['Stone slab','#9ba4a1'],['Stone stairs','#9ba4a1'],['Stone stairs','#9ba4a1'],['Stone stairs','#9ba4a1'],['Stone stairs','#9ba4a1'],['Glazed roof tile','#76a5a0'],['Wildflower mosaic','#cfa8ba']
];
const cube=[[0,0,0,1,1,1]],slab=[[0,0,0,1,.5,1]],stairs=[...slab,[0,.5,.5,1,1,1]];
const chair=[[.1,.4,.1,.9,.55,.9],[.1,.55,.78,.9,1,.9],...[.15,.75].flatMap(x=>[.15,.75].map(z=>[x,0,z,x+.1,.4,z+.1]))];
const table=[[0,.7,0,1,.85,1],...[.1,.8].flatMap(x=>[.1,.8].map(z=>[x,0,z,x+.1,.7,z+.1]))];
export const isDoor=id=>id>=49&&id<=56;
export const doorLower=id=>isDoor(id)?id-(id%2===0?1:0):null;
export const doorOpen=id=>isDoor(id)&&[51,52,55,56].includes(id);
export const canonicalItem=id=>id>=45&&id<=48?45:isDoor(id)?49:id>=59&&id<=62?59:id>=90&&id<=93?90:id;
export const orientedItem=(id,rotation=0)=>{id=canonicalItem(id);return [45,59,90].includes(id)?id+((rotation%4+4)%4):id===49?49+(rotation%2?4:0):id;};
function rotate(box,turns){let [x,y,z,X,Y,Z]=box;for(let i=0;i<turns;i++)[x,z,X,Z]=[1-Z,x,1-z,X];return[x,y,z,X,Y,Z];}
export function blockBoxes(id){
 if(id===0||id===5||id===42||id===43)return [];
 if(id===44||id===89)return slab;
 if(id>=45&&id<=48||id>=90&&id<=93)return stairs.map(b=>rotate(b,id>=90?id-90:id-45));
 if(isDoor(id))return [[0,0,.08,1,1,.23]].map(b=>rotate(b,(id>=53?1:0)+(doorOpen(id)?1:0)));
 if(id===57)return [[.38,0,.38,.62,1,.62],[0,.25,.43,1,.38,.57],[0,.7,.43,1,.83,.57],[.43,.25,0,.57,.38,1],[.43,.7,0,.57,.83,1]];
 if(id===58)return [[.05,.15,.05,.95,.47,.95],[.05,0,.05,.2,.15,.2],[.8,0,.8,.95,.15,.95],[.05,.47,.72,.95,.6,.95]];
 if(id>=59&&id<=62)return chair.map(b=>rotate(b,id-59));
 if(id===63||id===77)return table;
 if(id===65)return [[.25,0,.25,.75,.5,.75],[.43,.5,.43,.57,.85,.57],[.15,.65,.3,.85,.8,.7]];
 if(id===72)return [[.45,0,.45,.55,1,.55],[.05,.45,.4,.95,1,.6]];
 if(id===73)return [[0,0,0,1,.25,1]];
 if(id===74)return [...table,[0,.85,.7,.3,1,1]];
 if(id===75)return [[.1,0,.2,.2,1,.8],[.8,0,.2,.9,1,.8],[.2,.25,.4,.8,.9,.6]];
 if(id===76)return [...table,[0,0,0,.1,1,.1],[.9,0,0,1,1,.1],[0,.9,0,1,1,1]];
 if(id===81)return [[.45,0,.45,.55,.7,.55],[.15,.6,.3,.85,.85,.6]];
 if(id===82||id===88)return [[.45,0,.45,.55,1,.55],[.55,.4,.4,.95,1,.6]];
 if(id>=83&&id<=87)return [];
 return cube;
}
export const NEW_PARTS=names.map(([name,color],n)=>{const id=n+44,boxes=blockBoxes(id),full=boxes===cube;return{id,name,color,placeable:id<83||id>87,solid:boxes.length>0,transparent:!full,full,hidden:canonicalItem(id)!==id,canonical:canonicalItem(id)};});
export const BLUEPRINTS=[
 {name:'River mosaic',item:71,source:'Restore the hidden garden or finish your first home.'},
 {name:'Star telescope',item:81,source:'Restore the broken observatory.'},
 {name:'Valley banner',item:82,source:'Welcome your first neighbour.'},
 {name:'Wayfinder flag',item:88,source:'Rescue the explorer in an abandoned mine.'},
 {name:'Glazed roof',item:94,source:'Complete the carpenter’s project chain.'},
 {name:'Wildflower mosaic',item:95,source:'Help your village flourish.'}
];
export const blueprintFor=id=>BLUEPRINTS.findIndex(b=>b.item===canonicalItem(id));
export const PART_RECIPES=NEW_PARTS.filter(p=>p.placeable&&!p.hidden).map(p=>({id:p.id,count:[44,45,57,66,67,68,69,70,71,79,80,89,90,94,95].includes(p.id)?4:1,cost:p.id===73?[[2,2],[83,1]]:[78,79,80].includes(p.id)?[[p.id,1],[3,3]]:p.id>=66&&p.id<=71?[[17,4],[28,1]]:[[8,p.id===58?6:4],[24,2]],bench:true,blueprint:blueprintFor(p.id),note:BLUEPRINTS.find(b=>b.item===p.id)?.source||({49:'A two-block door. F opens or closes it.',58:'A bed makes a furnished, enclosed room a home.',72:'Place and use to found your village.',73:'A garden supplies berries and herbs. F harvests ripe plants.',74:'A furnished home with this bench welcomes a carpenter.',75:'A loom welcomes a weaver.',76:'A stall welcomes a merchant.',77:'A desk welcomes the explorer you rescued.'}[p.id]||'A new detail for your home.')}));
PART_RECIPES.push({id:83,count:2,cost:[[28,2],[43,1]],note:'Plant a kitchen garden.'},{id:85,count:1,cost:[[84,3],[28,2]],note:'Garden soup restores hunger and health.'},{id:86,count:1,cost:[[29,2],[24,2]],bench:true,note:'Use lines, walls and floors in Survival.'});
