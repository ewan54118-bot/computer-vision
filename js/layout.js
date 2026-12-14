/* Normalize the existing controls into a compact, full-width parameter dock.
   Move existing nodes so file selections, IDs and delegated handlers stay intact. */
(function(){
'use strict';
function prepareBench(){
 const body=document.querySelector('.controls>.panel-body');
 if(!body)return;
 const hints=document.createElement('div');hints.className='control-hints';
 body.querySelectorAll('.control-group').forEach(group=>{
  const title=group.querySelector('.control-title')?.textContent;
  if(title){group.setAttribute('role','group');group.setAttribute('aria-label',title);}
  // A few personal-input controls have a label and input without a field wrapper.
  [...group.children].forEach(label=>{
   if(!label.matches('label.field-top'))return;
   const input=label.nextElementSibling;
   if(!input?.matches('input,select'))return;
   const field=document.createElement('div');field.className='field';
   label.before(field);field.append(label,input);
  });
  // Keep related action buttons together instead of reserving a grid cell per icon.
  [...group.children].forEach(button=>{
   if(!button.matches('button')||button.parentNode!==group)return;
   const actions=document.createElement('div');actions.className='control-actions';
   button.before(actions);let next=button;
   while(next?.matches('button')){const sibling=next.nextElementSibling;actions.append(next);next=sibling;}
  });
  // Read-only formula groups belong with the supporting descriptions.
  if(group.querySelector('.formula')&&!group.querySelector('input,select')){
   group.classList.add('control-reference');hints.append(group);
  }
 });
 body.querySelectorAll('.control-note,.personal-help,.control-group>small').forEach(node=>{
  if(!node.closest('.control-reference'))hints.append(node);
 });
 if(hints.children.length)body.append(hints);
 // Keep the research prompt across both theory columns instead of extending one side.
 const theory=document.querySelector('.bench-center>.theory');
 const note=theory?.querySelector('.innovation-note');
 if(note)theory.querySelector('.panel-body').append(note);
}
// Use ordinary grid tracks and measured row spans, preserving DOM reading order,
// links, canvases and listeners. Observe natural card heights so opened details,
// translated text and resized images immediately close the space beneath them.
const packedGrids=new Map(),owners=new WeakMap();let pending=0;
const packSelector='.studio-explain-grid,.modules-grid,.course-grid,.evidence-grid,.notebook-grid,.learn-chapter-grid,.practical-grid,.practical-analysis-grid,.practical-insight-aside';
const sizeObserver=new ResizeObserver(entries=>{
 let changed=false;
 for(const entry of entries){
  const grid=owners.get(entry.target),info=packedGrids.get(grid);
  if(!info)continue;
  if(entry.target!==grid)changed=true;
  else if(info.observedWidth===undefined||Math.abs(entry.contentRect.width-info.observedWidth)>.5){info.observedWidth=entry.contentRect.width;changed=true;}
 }
 if(changed)schedulePack();
});
function schedulePack(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;pack();});}
function pack(root=document.querySelector('#main')){
 if(!root)return;
 for(const [grid,info]of packedGrids){
  if(grid.isConnected)continue;
  sizeObserver.unobserve(grid);info.items.forEach(item=>sizeObserver.unobserve(item));packedGrids.delete(grid);
 }
 const grids=[...(root.matches?.(packSelector)?[root]:[]),...root.querySelectorAll(packSelector)];
 for(const grid of grids){
  let info=packedGrids.get(grid);
  if(!info){info={items:new Set(),width:0};packedGrids.set(grid,info);owners.set(grid,grid);sizeObserver.observe(grid);}
  for(const item of info.items){if(item.parentElement!==grid){sizeObserver.unobserve(item);info.items.delete(item);}}
  for(const item of grid.children){if(!info.items.has(item)){info.items.add(item);owners.set(item,grid);sizeObserver.observe(item);}}
  const style=getComputedStyle(grid);info.width=grid.getBoundingClientRect().width;
  if(!info.width)continue;
  const columns=style.gridTemplateColumns.split(/\s+/).filter(Boolean).length;
  const enabled=style.display==='grid'&&columns>1;
  grid.classList.toggle('compact-pack',enabled);
  const gap=parseFloat(getComputedStyle(grid).getPropertyValue('--compact-gap'))||12;
  for(const item of info.items){
   if(!enabled||getComputedStyle(item).display==='none'){item.style.removeProperty('grid-row-end');continue;}
   const span=Math.ceil(item.getBoundingClientRect().height+gap);
   if(item.style.gridRowEnd!=='span '+span)item.style.gridRowEnd='span '+span;
  }
 }
}
const main=document.querySelector('#main');
if(main)new MutationObserver(schedulePack).observe(main,{childList:true,subtree:true});
window.CompactLayout={prepareBench,pack};
schedulePack();
})();
