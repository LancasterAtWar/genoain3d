'use strict';
const photos=[
 [
  "70967_stereo.JPG",
  "Genoa Village, c. 1870s",
  "View from the west-northwest near Indian Field Road.",
  "Fields and a line of trees in the foreground, with the village and rolling hills beyond.",
  1
 ],
 [
  "village-reduced.jpg",
  "The original stereoview",
  "Genoa from the hillside near Indian Field Road. The opening view combines these two photographs.",
  "Two nearly identical prints of the village mounted side by side on a stereoview card."
 ],
 [
  "60065.jpg",
  "Gilkey’s Genoa Hotel, c. 1880",
  "F. A. Gilkey’s hotel stood between Salmon Creek and what is now South Street.",
  "A group outside a white two-story building with Genoa Hotel painted over the porch."
 ],
 [
  "Map1859.jpg",
  "Genoa in 1859",
  "From the <cite>Map of Cayuga and Seneca Counties, New York</cite> (1859).",
  "Map of Genoa showing the creek, road junctions and property owners in 1859."
 ],
 [
  "HamletDetail1875.jpg",
  "Genoa in 1875",
  "Detail from the <cite>County Atlas of Cayuga, New York</cite> (1875).",
  "Genoa’s streets, lots, millpond and railroad in the 1875 atlas."
 ],
 [
  "forks_anaglyph.JPG",
  "Forks of the Creek, c. 1870s",
  "The mills and bridge on Salmon Creek. Stereoview by Tuthill &amp; Teed of the Moravia and Groton Fine Art Galleries.",
  "An arched bridge crosses the creek above the dam, with mill buildings on either bank.",
  1
 ],
 [
  "anaglyph-forks1.JPG",
  "The Reeves family",
  "At home at Forks of the Creek. Stereoview by Tuthill &amp; Teed.",
  "Members of the Reeves family pose along a fence with a horse and carriage at left.",
  1
 ],
 [
  "anaglyph-forks2.JPG",
  "The Sill family",
  "At home at Forks of the Creek. Stereoview by Tuthill &amp; Teed.",
  "The Sill family stands by a picket fence in front of a two-story house with a porch.",
  1
 ],
 [
  "ithaca-stereo.JPG",
  "The Ithaca boatyards",
  "A stereoview looking down from West Hill.",
  "Boats and buildings in the Ithaca boatyards, with the town in the distance.",
  1
 ],
 [
  "railroad-stereo.JPG",
  "“The 6:20 Train”",
  "This 1870 stereoview by T. T. Tuthill is said to show the first steam train in Moravia.",
  "A steam locomotive in profile with a tender and cars extending to the right.",
  1
 ],
 [
  "kfhotel-stereo.JPG",
  "The Kendall House Hotel",
  "An inscription names the people on the porch in King Ferry as the hotel’s owner, Rufus J. Drake, his wife, Mary Bower Drake, and their children, Jay and Harriet. Stereoview by Tuthill &amp; Teed.",
  "The Drake family stands on the long, shaded porch of the Kendall House.",
  1
 ],
 [
  "Northville.jpg",
  "Northville in 1875",
  "Detail from the <cite>County Atlas of Cayuga, New York</cite> (1875).",
  "A map of Northville showing individual buildings and the village crossroads."
 ],
 [
  "brian-stereo.JPG",
  "The Brian farmhouse at Gettysburg",
  "Genoa men of the 111th New York fought beside this house during Pickett’s Charge. Mathew Brady photographed it two weeks after the battle in July 1863. Library of Congress.",
  "A small white farmhouse behind a fence and trees, with an outbuilding at left.",
  1
 ],
 [
  "kfmonument3-stereo.JPG",
  "The dedication platform",
  "West Genoa Cemetery, June 15, 1882.",
  "Rows of benches face a platform decorated with flags and greenery.",
  1
 ],
 [
  "kfmonument2-stereo.JPG",
  "The veiled monument",
  "West Genoa Cemetery, June 15, 1882.",
  "An American flag covers the monument before the unveiling.",
  1
 ],
 [
  "kfmonument-stereo.JPG",
  "The Soldiers’ Monument",
  "West Genoa Cemetery, June 15, 1882.",
  "Men in uniform flank the newly unveiled monument topped by a statue of a soldier.",
  1
 ],
 [
  "campwelcome-stereo.JPG",
  "Camp Welcome, 1876",
  "The Franklin family and friends on the shore of Cayuga Lake. Stereoview by Ernsberger &amp; Ray of Auburn.",
  "Campers sit in the shade beside the lake, with tents under the trees.",
  1
 ],
 [
  "franklin1-stereo.JPG",
  "At the camp table",
  "Camp Welcome, 1876. Stereoview by Ernsberger &amp; Ray of Auburn.",
  "Adults and children sit along both sides of a long outdoor table in front of tents.",
  1
 ],
 [
  "franklin2-stereo.JPG",
  "The tents at Camp Welcome",
  "Cayuga Lake, 1876. Stereoview by Ernsberger &amp; Ray of Auburn.",
  "Campers stand by canvas tents pitched in a wooded clearing.",
  1
 ],
 [
  "forks-verso.jpg",
  "The photographers’ imprint",
  "Back of a Tuthill &amp; Teed stereoview card from the Moravia and Groton Fine Art Galleries.",
  "Red card bearing the photographers’ names and the imprint of the Moravia and Groton Fine Art Galleries."
 ],
 [
  "johnson.jpg",
  "Joseph and Helen Johnson",
  "An excerpt from the 1875 New York State census for Genoa.",
  "Handwritten census entries for households in Genoa, including Joseph and Helen Johnson."
 ],
 ["genoain3d.jpg","The original exhibition","<em>Genoa in 3D</em> was first displayed at the Northville Arts Center in King Ferry, NY, from August through October 2026.","A row of exhibition panels hangs beneath the Genoa in 3D sign on a wood-paneled wall at the Northville Arts Center."]
];
const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const viewer = $('#viewer'), gallery = $('#gallery'), stage = $('#stage'), photo = $('#zoomed');
const menu = $('#chapters'), controls = all('.contents');
let current = 0, scale = 1, x = 0, y = 0, radius = 0;
let width = 0, height = 0, last = null, activeMenu;
const pointers = new Map();
function setMenu(open){
  menu.hidden = !open;
  controls.forEach(b=>b.setAttribute('aria-expanded',String(open)));
}
function mode(value){
  document.body.classList.toggle('flat',value==='2');
  all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===value)));
}
function showPhoto(n){
  current=(n+photos.length)%photos.length;
  const [file,title,description,alt,stereo]=photos[current];
  $('#photo-title').textContent=title;
  $('#caption').innerHTML=description;
  $('.position').textContent=(current+1)+' / '+photos.length;
  $('.tools .mode').hidden=!stereo;
  $('.zoom').style.marginLeft=stereo?'':'auto';
  photo.alt=alt;
  photo.className=stereo?'stereo':'';
  if(!viewer.open) viewer.showModal();
  pointers.clear();
  last=null;
  photo.style.visibility='hidden';
  scale=1; x=y=0;
  const source='images/'+file;
  photo.onload=()=>{fit();photo.style.visibility='visible'};
  photo.src=source;
  if(photo.complete && photo.naturalWidth) photo.onload();
}
function fit(){
  if(!photo.naturalWidth || !viewer.open)return;
  const r=Math.min(stage.clientWidth/photo.naturalWidth,stage.clientHeight/photo.naturalHeight);
  width=photo.naturalWidth*r;
  height=photo.naturalHeight*r;
  scale=1;x=y=0;
  draw();
}
function draw(){
  const left=(stage.clientWidth-width*scale)/2;
  const top=(stage.clientHeight-height*scale)/2;
  const bound=(a,b)=>b>=0?0:Math.min(-b,Math.max(b,a));
  x=bound(x,left);y=bound(y,top);
  photo.style.width=width*scale+'px';
  photo.style.height=height*scale+'px';
  photo.style.left=(left+x)+'px';
  photo.style.top=(top+y)+'px';
  stage.style.cursor=scale>1?'grab':'zoom-in';
  $('[data-step="-1"]').disabled=scale<=1;
  $('[data-step="1"]').disabled=scale>=12;
}
function zoom(factor,cx=0,cy=0){
  const to=Math.max(1,Math.min(12,scale*factor));
  x=cx+(x-cx)*to/scale;y=cy+(y-cy)*to/scale;
  scale=to;
  draw();
}
function point(e){
  const b=stage.getBoundingClientRect();
  return {x:e.clientX-b.left-b.width/2,y:e.clientY-b.top-b.height/2};
}
const distance=([a,b])=>Math.hypot(b.x-a.x,b.y-a.y);
stage.addEventListener('wheel',e=>{
  e.preventDefault();const p=point(e);
  zoom(Math.exp(-e.deltaY*.002),p.x,p.y);
},{passive:false});
stage.onpointerdown=e=>{
  if(e.button!==0)return;
  stage.setPointerCapture(e.pointerId);
  const p=point(e);
  pointers.set(e.pointerId,p);
  last=pointers.size===1?p:null;
  if(pointers.size===2)radius=distance([...pointers.values()]);
};
stage.onpointermove=e=>{
  const old=pointers.get(e.pointerId);
  if(!old)return;
  const p=point(e);
  pointers.set(e.pointerId,p);
  if(pointers.size===2){
    const pair=[...pointers.values()],r=distance(pair);
    if(radius)zoom(r/radius,(pair[0].x+pair[1].x)/2,(pair[0].y+pair[1].y)/2);
    radius=r;
  }else if(pointers.size===1){
    if(last && Math.hypot(last.x-p.x,last.y-p.y)>5)last=null;
    x+=p.x-old.x;y+=p.y-old.y;draw();
  }
};
stage.onpointerup=e=>{
  pointers.delete(e.pointerId);
  if(last && !pointers.size){
    if(scale>1)fit();else zoom(2.5,last.x,last.y);
  }
  last=null;
};
stage.onpointercancel=e=>{pointers.delete(e.pointerId);last=null};
new ResizeObserver(()=>{if(viewer.open)fit()}).observe(stage);
viewer.onclose=()=>{photo.removeAttribute('src');pointers.clear()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(b?.matches('.contents')){
    activeMenu=b;setMenu(menu.hidden);return;
  }
  setMenu(false);
  if(!b){
    if(e.target.matches('dialog:not(#viewer)')){
      const rect=e.target.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target.close();
    }
    return;
  }
  if(b.hasAttribute('data-photo'))showPhoto(Number(b.dataset.photo));
  if(b.dataset.mode)mode(b.dataset.mode);
  if(b.dataset.dialog)document.getElementById(b.dataset.dialog).showModal();
  if(b.hasAttribute('data-close'))b.closest('dialog').close();
  if(b.hasAttribute('data-browse')){
    viewer.close();
    if(!gallery.open)gallery.showModal();
    gallery.querySelector('[data-photo="'+current+'"]').focus();
  }
  if(b.hasAttribute('data-step'))zoom(1.65**Number(b.dataset.step));
  if(b.hasAttribute('data-fit'))fit();
  if(b.matches('.prev'))showPhoto(current-1);
  if(b.matches('.next'))showPhoto(current+1);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !menu.hidden){setMenu(false);activeMenu?.focus()}
  if(!viewer.open)return;
  if(e.key==='ArrowRight')showPhoto(current+1);
  if(e.key==='ArrowLeft')showPhoto(current-1);
  if(e.key==='+'||e.key==='=')zoom(1.65);
  if(e.key==='-')zoom(1/1.65);
  if(e.key==='0')fit();
});
document.addEventListener('focusin',e=>{
  if(!menu.hidden && !e.target.closest('header'))setMenu(false);
});
