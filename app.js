const artworks=[{title:'Footwear, off the clock',type:'footwear',label:'PERSONAL FOOTWEAR CONCEPTS',images:['37']},{title:'Characters with a story',type:'characters',label:'CHARACTER DESIGN / ARLO & JINX',images:['40']},{title:'Dr. Elara Voss',type:'characters',label:'CHARACTER EXPLORATION',images:['41']},{title:'Dustline Rush',type:'game',label:'GAME ART / WORLDS & ASSETS',images:['43']},{title:'Snake & Break',type:'game',label:'GAME ART / ENVIRONMENTS',images:['44','45']},{title:'Timeless elegance',type:'game',label:'GRAPHIC DESIGN / EDITORIAL',images:['46']}];
const projects={trail:{title:'Trailform 01 — From research to reality',intro:'An outdoor footwear exploration connecting terrain, movement and material. Follow the project from the initial problem and market research through inspiration, construction, colour and final visualisation.',images:['04','05','06','07','08','11','14','15','17','19','20','21','22','23','26']},urban:{title:'Urbanstride — Driven by individuality',intro:'A lifestyle footwear concept inspired by street culture and the Nissan Silvia S15. Explore the visual references, colour studies and final silhouette.',images:['27','28','30','34','35','36']}};
const accessoryProjects = {
  'travel-backpack': {
    title: 'Modular travel backpack',
    intro: 'How can a traveller take a laptop out for the day while leaving the rest of their luggage behind? This concept pairs a 30-litre laptop backpack with a larger travel shell. The studies follow the design from shoulder-strap geometry to the rails and clips that guide the inner pack into place.',
    captions: [
      'The brief brings a detachable laptop bag and a larger travel backpack into one carry system.',
      'Three user profiles describe how commuters, frequent travellers and multi-destination backpackers carry their technology.',
      'A comparison of Mokobara, Peak Design, Thule and Aer examines laptop access and internal organisation.',
      'Photographic references show four existing packs worn on the body.',
      'Annotated backpack sketches locate the shoulder straps and show how their width, padding and contour affect fit.',
      'Spine and hip studies inform the position of the load against the back.',
      'Early sketches explore the lid, zipper paths and profile of the pack from several angles.',
      'Assembly sketches show the inner pack sliding onto guide rails inside the open travel shell.',
      'Front, side and rear views define the black laptop pack and its padded back panel.',
      'The olive shell opens down the front to reveal its lining and the attachment rails.',
      'Final 3D views place the removable laptop pack alongside closed and open versions of the outer shell.'
    ]
  },
  'watch-case': {
    title: 'Leather watch case',
    intro: 'A pair of watches sits side by side beneath a single wraparound flap. Rounded ends give the case its compact profile, while separate cushions support each watch. The boards trace that form from pencil sketches through patterns and assembly details to the finished leather cases.',
    captions: [
      'Pencil sketches explore a rounded leather case with a folding flap and two watch supports.',
      'An open-case sketch accompanies the brief for storing two watches together.',
      'Alternative enclosures compare rectangular boxes, rounded shells and different ways to open the case.',
      'Closed views show how the curved flap follows the outline of the rust-coloured leather body.',
      'An open view reveals two padded supports, a central divider and three snap fasteners.',
      'Technical drawings show the case closed, open and from the side, including its end construction.',
      'Finished cases in ochre, taupe and rust show the wraparound flap in several leather finishes.',
      'Numbered callouts connect the assembled case to close-up photographs of its lining, stitching and end details.',
      'Dimensioned body patterns lay out the outer leather, lining and reinforcing layers.',
      'Small tab and end-panel patterns break down the layers that form the rounded sides.',
      'Shaped insert patterns describe the supports beneath the lining and the central separator.',
      'Rectangular cushion patterns and slotted support pieces complete the set of components.'
    ]
  }
};
for (const [slug, project] of Object.entries(accessoryProjects)) {
  projects[slug] = {
    title: project.title,
    intro: project.intro,
    images: project.captions.map((caption, index) => ({
      src: `assets/${slug}/${String(index + 1).padStart(2, '0')}.webp`,
      caption
    }))
  };
}
const grid=document.querySelector('#art-grid');artworks.forEach((art,i)=>{const card=document.createElement('button');card.className='art-card';card.dataset.type=art.type;card.innerHTML=`<div class="art-image"><img src="assets/1-${art.images[0]}.webp" alt="${art.title}" loading="lazy"></div><div class="art-info"><div><h3>${art.title}</h3><p>${art.label}</p></div><span aria-hidden="true">↗</span></div>`;card.setAttribute('aria-label','View '+art.title);card.addEventListener('click',()=>openGallery(art));grid.append(card)});
const dialog=document.querySelector('#gallery'),galleryBody=document.querySelector('#gallery-body');let lastFocus;
function openGallery(data){lastFocus=document.activeElement;document.querySelector('#dialog-title').textContent=data.title;galleryBody.replaceChildren();if(data.intro){const p=document.createElement('p');p.textContent=data.intro;galleryBody.append(p)}
  data.images.forEach((page, index) => {
    const img = document.createElement('img');
    img.loading = index ? 'lazy' : 'eager';
    if (typeof page === 'string') {
      img.src = `assets/1-${page}.webp`;
      img.alt = `${data.title} — portfolio page ${index + 1}`;
      galleryBody.append(img);
      return;
    }
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    img.src = page.src;
    img.alt = '';
    img.width = 2300;
    img.height = 1631;
    caption.textContent = page.caption;
    figure.append(img, caption);
    galleryBody.append(figure);
  });
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');document.querySelector('#close-dialog').focus()}
function closeGallery(){dialog.close()}document.querySelector('#close-dialog').addEventListener('click',closeGallery);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeGallery()}});dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus()});document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>openGallery(projects[b.dataset.project])));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.art-card').forEach(c=>c.hidden=button.dataset.filter!=='all'&&c.dataset.type!==button.dataset.filter);if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.fromTo('.art-card:not([hidden])',{opacity:0,y:15},{opacity:1,y:0,duration:.4,stagger:.06});window.ScrollTrigger?.refresh()}));
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.from('h1',{y:70,opacity:0,duration:1.15,ease:'power3.out'});gsap.from('.portrait-wrap',{rotation:15,y:60,opacity:0,duration:1.3,delay:.15,ease:'power3.out'});gsap.from('.hero-bottom',{y:25,opacity:0,duration:.8,delay:.4});gsap.to('.asterisk',{rotation:130,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});gsap.utils.toArray('.about-heading,.skills article,.work-heading,.project-heading,.project-bottom,.motion-panel,.play-heading,.quote p').forEach(el=>gsap.from(el,{y:35,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));if(matchMedia('(pointer:fine)').matches){const hero=document.querySelector('.hero'),portrait=document.querySelector('.portrait-wrap');const move=e=>{const r=hero.getBoundingClientRect();gsap.to(portrait,{x:(e.clientX/r.width-.5)*24,y:((e.clientY-r.top)/r.height-.5)*18,rotation:5+(e.clientX/r.width-.5)*5,duration:1,ease:'power2.out'})};const reset=()=>gsap.to(portrait,{x:0,y:0,rotation:5,duration:.8});hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',reset);return()=>{hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',reset)}}});}
