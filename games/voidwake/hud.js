// Live percentages and recharge clocks must not replace a button under a
// pointer or keyboard focus. Structural changes still replace obsolete actions.
const identity=node=>node.nodeType===1?node.tagName+'|'+[...node.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+'='+a.value).sort().join('|'):node.nodeType;
export function patchHud(parent,html){
 const template=document.createElement('template');template.innerHTML=html;
 function children(target,source){
  const next=[...source.childNodes];
  next.forEach((fresh,i)=>{
   const old=target.childNodes[i];
   if(!old){target.append(fresh.cloneNode(true));return;}
   if(identity(old)!==identity(fresh)){old.replaceWith(fresh.cloneNode(true));return;}
   if(old.nodeType!==1){if(old.nodeValue!==fresh.nodeValue)old.nodeValue=fresh.nodeValue;return;}
   for(const attr of [...old.attributes])if(!fresh.hasAttribute(attr.name))old.removeAttribute(attr.name);
   for(const attr of fresh.attributes)if(old.getAttribute(attr.name)!==attr.value)old.setAttribute(attr.name,attr.value);
   children(old,fresh);
  });
  while(target.childNodes.length>next.length)target.lastChild.remove();
 }
 children(parent,template.content);
}
