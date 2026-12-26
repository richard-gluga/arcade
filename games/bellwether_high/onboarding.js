// The existing, account-bound tutorial field stores the guide cursor.
// 0 = not started, 1–8 = active, 9 = finished, 11–18 = paused, 20 = declined.
export const STEPS = [
  {title:'Take a few steps', text:'Walk with WASD or arrows, click the ground, or use the phone stick. Walk a little to try it.', action:'Back to the campus', detail:'Walk a short distance across the courtyard. Near a person, door or object, the E button tells you what you can interact with. On a phone, tap E. Movement cancels an automatic walking route.'},
  {title:'Make a first connection', text:'Find a classmate, press E, then say hello. Watch the result and friendship points change.', action:'Find a classmate', detail:'A daily hello takes 10 game minutes and adds 10 friendship points. One heart is 20 points, so your first hello fills half a heart. Chatting again is free, with no second daily bonus. Gifts and time together are optional.'},
  {title:'Look after yourself', text:'Open your backpack. Try a snack if you need one, or save it for later.', action:'Open my backpack', detail:'Energy fuels activities. A higher Hunger bar means you are better fed. Food restores needs, up to 100; extra restoration is lost. Rest also helps. Earn pocket money from chores at home or café shifts, and buy supplies at Bits & Bobs. Your bag shows the actual benefit a snack would give you now.'},
  {title:'Learn something', text:'Study at the library or at home, or take a weekday class. The result shows your gains and costs.', action:'Find a study table', detail:'At the library door, press E to enter. Walk to the study tables and press E again, then choose Study quietly. It takes 45 minutes and 10 energy. Classes are another way to learn; the planner has their times. Learning unlocks projects and later school-year goals.'},
  {title:'Choose a longer-term goal', text:'Open Projects in your planner and look at the requirements. Small daily actions add up.', action:'See my projects', detail:'Project bars show what you have and what is missing. “New kid, new orbit” asks you to meet three people and attend a lesson; the rooftop is a longer project. Finish a ready project to claim its rewards. School spirit measures your progress, alongside friends and completed projects.'},
  {title:'Plant something for tomorrow', text:'Visit the community garden. Plant and water a plot, or tend an existing one.', action:'Find the garden', detail:'Planting uses one seed packet, 10 minutes and 3 energy. It also waters that plot today. Water again on later days; three watered nights produce a radish. Rain helps. Sell the harvest, cook with it or offer it to the deeply unqualified school goose.'},
  {title:'Make room for future plans', text:'Open the calendar and look at the next event. Check its time and requirements.', action:'Open my calendar', detail:'Each season lasts 28 days. Weekday classes, festivals and promises have schedules. You can miss an event and keep playing. Over four school years, pursue electives, clubs and graduation in “A bigger life” in the planner. Try one project and one friendship first; the mysteries can wait.'},
  {title:'Let tomorrow happen', text:'Head home, enter, and use your bed to sleep. Watered crops grow as the calendar advances.', action:'Head home to bed', detail:'At Willow Apartments, press E at the door. Inside, walk to the bed and press E, then choose Sleep until morning. You can sleep early. Energy recovers, daily actions refresh and crops grow. Menus pause the clock; actions still spend the minutes shown on their buttons.'}
];
export const step = s => s?.tutorial >= 1 && s.tutorial <= STEPS.length ? s.tutorial : 0;
export const pausedStep = s => s?.tutorial >= 11 && s.tutorial <= 18 ? s.tutorial - 10 : 0;
export const current = s => STEPS[step(s)-1];
export function begin(s){s.tutorial=pausedStep(s)||1;}
export function pause(s){if(step(s))s.tutorial+=10;}
export function next(s){if(!step(s))return false;s.tutorial++;return true;}
export function observe(s,before,{action,id}={}){
  if(!before||!step(s))return false;
  const n=step(s);
  const done=n===2&&(s.friends.some((f,i)=>f.points>before.friends[i].points)||action==='talk'&&['chat','gift','hang'].includes(id))
    ||n===3&&(s.energy>before.energy+1||s.hunger>before.hunger+1||action==='eat'&&s.inventory[id]<before.inventory[id])
    ||n===4&&(s.stats.classes>before.stats.classes||s.knowledge>before.knowledge||action==='activity'&&id==='study'&&s.minute>before.minute)
    ||n===6&&(s.stats.harvests>before.stats.harvests||s.plots.some((p,i)=>p.planted&&!before.plots[i].planted||p.watered>before.plots[i].watered))
    ||n===8&&s.day>before.day;
  return done?next(s):false;
}
export function canReview(s,panel,tab){return step(s)===3&&panel==='bag'||step(s)===5&&panel==='planner'&&tab==='projects'||step(s)===7&&panel==='calendar'||step(s)===6&&panel==='garden'&&s.plots.some(p=>p.planted&&p.watered===s.day);}
