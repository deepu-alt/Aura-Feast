// AURA FEAST — client-side catering planner.
// Replace the WhatsApp number and contact details below with the business's real details.
const BUSINESS = {
  whatsapp: "91 8688625693", // country code + number, digits only
  phone: "+91 8688625693",
  email: "hello@AuraFeast.in"
};

const dishes = [
  {id:1,name:"Paneer Tikka",cat:"Starters",price:75,desc:"Char-grilled paneer, peppers & house spices.",img:"photo-1567188040759-fb8a883dc6d8"},
  {id:2,name:"Veg Seekh Kebab",cat:"Starters",price:65,desc:"Smoky vegetable kebabs with mint chutney.",img:"photo-1601050690597-df0568f70950"},
  {id:3,name:"Crispy Corn",cat:"Starters",price:55,desc:"Golden corn tossed with a gentle spice mix.",img:"photo-1626082927389-6cd097cdc6ec"},
  {id:4,name:"Chicken 65",cat:"Starters",price:95,desc:"A South Indian favourite with curry leaves.",img:"photo-1604908176997-125f25cc6f3d"},
  {id:6,name:"Chicken Dum Biryani",cat:"Biryani",price:145,desc:"Slow-cooked dum biryani with whole spices.",img:"photo-1633945274405-b6c8069047b0"},
  {id:7,name:"Paneer Butter Masala",cat:"Main course",price:95,desc:"Creamy tomato gravy with soft paneer.",img:"photo-1631452180519-c014fe946bc7"},
  {id:8,name:"Dal Makhani",cat:"Main course",price:75,desc:"Slow-simmered black lentils finished with cream.",img:"photo-1546833999-b9f581a1996d"},
  {id:9,name:"Veg Korma",cat:"Main course",price:85,desc:"Seasonal vegetables in a delicate cashew gravy.",img:"photo-1585937421612-70a008356fbe"},
  {id:11,name:"Tandoori Roti",cat:"Indian breads",price:18,desc:"Whole-wheat roti from the tandoor.",img:"photo-1628294895950-9805252327bc"},
  {id:12,name:"Jeera Rice",cat:"Rice & pulao",price:45,desc:"Fluffy basmati rice tempered with cumin.",img:"photo-1516684732162-798a0062be99"},
  {id:13,name:"Veg Pulao",cat:"Rice & pulao",price:70,desc:"Aromatic rice with garden vegetables.",img:"photo-1596797038530-2c107229654b"},
  {id:15,name:"Double ka Meetha",cat:"Desserts",price:45,desc:"Hyderabadi bread pudding with nuts.",img:"photo-1563805042-7684c019e1cb"},
  {id:17,name:"Masala Chaas",cat:"Beverages",price:25,desc:"Refreshing spiced buttermilk with herbs.",img:"photo-1570197788417-0e82375c9371"}
];
const categories=["All","Starters","Biryani","Main course","Indian breads","Rice & pulao","Desserts","Beverages"];
const selected=new Set();
let currentEvent="Wedding", menuCategory="All", builderCategory="All";
const money=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const imgUrl=(id,w=600)=>
    id.endsWith(".jpeg")
? 'images/${id}'
:
`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const $=id=>document.getElementById(id);

function renderMenu(category="All"){
  const items=dishes.filter(d=>category==="All"||d.cat===category);
  $("dishGrid").innerHTML=items.map(d=>`<article class="dish-card"><div class="dish-photo"><img loading="lazy" src="${imgUrl(d.img,650)}" alt="${d.name}"><span class="dish-tag">${d.cat}</span></div><div class="dish-info"><h3>${d.name}</h3><p>${d.desc}</p><div class="dish-bottom"><span class="dish-price">${money(d.price)} <small>/ person</small></span><button class="add-dish" data-add="${d.id}" aria-label="Add ${d.name}">+</button></div></div></article>`).join("");
}
function renderFilters(){
  $("builderFilters").innerHTML=categories.map(c=>`<button class="filter-tab ${c===builderCategory?"selected":""}" data-filter="${c}">${c}</button>`).join("");
}
function renderBuilderDishes(){
  const items=dishes.filter(d=>builderCategory==="All"||d.cat===builderCategory);
  $("builderDishes").innerHTML=items.map(d=>`<div class="builder-dish"><span>${d.name}<small>${d.cat} · ${money(d.price)}/person</small></span><button class="${selected.has(d.id)?"in-cart":""}" data-toggle="${d.id}" aria-label="${selected.has(d.id)?"Remove":"Add"} ${d.name}">${selected.has(d.id)?"✓":"+"}</button></div>`).join("");
}
function renderSummary(){
  const guests=Math.max(1,Number($("guestCount").value)||1);
  const chosen=dishes.filter(d=>selected.has(d.id));
  const perPerson=chosen.reduce((sum,d)=>sum+d.price,0);
  $("summaryEvent").textContent=currentEvent;
  $("summaryGuests").textContent=guests.toLocaleString("en-IN");
  $("summaryServing").textContent=document.querySelector('input[name="serving"]:checked').value;
  $("dishCount").textContent=chosen.length;
  $("selectedDishes").innerHTML=chosen.length?chosen.map(d=>`<div class="selected-item"><span>${d.name}</span><b>${money(d.price)}</b></div>`).join(""):'<p class="empty-summary">Your menu is waiting to be created.</p>';
  $("estimatedTotal").textContent=money(perPerson*guests);
  $("perPerson").textContent=chosen.length?`${money(perPerson)} per person × ${guests} guests`:"Choose dishes to see your estimate";
}
function toggleDish(id){
  if(selected.has(id))selected.delete(id);else selected.add(id);
  renderBuilderDishes();renderSummary();
}
function showToast(message){
  const toast=$("toast");toast.textContent=message;toast.classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600);
}
function whatsappLink(message){return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;}
function openWhatsApp(message){
  if(!BUSINESS.whatsapp||BUSINESS.whatsapp==="919000000000"){
    showToast("Demo contact is set. Update the WhatsApp number in script.js before taking real enquiries.");
  }
  window.open(whatsappLink(message),"_blank","noopener");
}
function builderMessage(){
  const guests=Math.max(1,Number($("guestCount").value)||1);
  const chosen=dishes.filter(d=>selected.has(d.id));
  if(!chosen.length){showToast("Please select at least one dish first.");return null;}
  const total=chosen.reduce((s,d)=>s+d.price,0)*guests;
  return `Hello Saffron & Sage! I'd like to enquire about catering.\n\nOccasion: ${currentEvent}\nGuests: ${guests}\nMenu: ${chosen.map(d=>d.name).join(", ")}\nServing: ${document.querySelector('input[name="serving"]:checked').value}\nEstimated total: ${money(total)}\nEvent date: ${$("eventDate").value||"Not decided"}\nLocation: ${$("eventLocation").value||"Not decided"}\nSpecial requirements: ${$("specialNotes").value||"None"}\n\nPlease contact me with availability and a final quote.`;
}

// Navigation and category filters
$("menuToggle").addEventListener("click",()=>{const open=$("mainNav").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
$("menuTabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;menuCategory=b.dataset.category;document.querySelectorAll(".menu-tab").forEach(x=>x.classList.toggle("selected",x===b));renderMenu(menuCategory);});
$("dishGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);selected.add(id);renderBuilderDishes();renderSummary();showToast("Added to your event menu.");});
$("builderFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;builderCategory=b.dataset.filter;renderFilters();renderBuilderDishes();});
$("builderDishes").addEventListener("click",e=>{const b=e.target.closest("[data-toggle]");if(b)toggleDish(Number(b.dataset.toggle));});
$("eventOptions").addEventListener("click",e=>{const b=e.target.closest("[data-event]");if(!b)return;currentEvent=b.dataset.event;document.querySelectorAll(".event-option").forEach(x=>x.classList.toggle("selected",x===b));renderSummary();});
$("guestPresets").addEventListener("click",e=>{const b=e.target.closest("[data-guests]");if(!b)return;$("guestCount").value=b.dataset.guests;document.querySelectorAll("#guestPresets button").forEach(x=>x.classList.toggle("selected",x===b));renderSummary();});
$("guestCount").addEventListener("input",()=>{document.querySelectorAll("#guestPresets button").forEach(x=>x.classList.toggle("selected",Number(x.dataset.guests)===Number($("guestCount").value)));renderSummary();});
document.querySelectorAll('input[name="serving"]').forEach(r=>r.addEventListener("change",renderSummary));
$("clearMenu").addEventListener("click",()=>{selected.clear();renderBuilderDishes();renderSummary();showToast("Your selected dishes have been cleared.");});
$("sendEnquiry").addEventListener("click",()=>{const msg=builderMessage();if(msg)openWhatsApp(msg);});
document.querySelectorAll(".package-select").forEach(b=>b.addEventListener("click",()=>{
  const presets={Budget:[2,5,7,10,14],Standard:[1,2,5,7,8,10,12,14,16],Premium:[1,2,3,5,6,7,8,9,10,13,14,15,16],Royal:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]};
  selected.clear();presets[b.dataset.package].forEach(id=>selected.add(id));
  renderBuilderDishes();renderSummary();showToast(`${b.dataset.package} package added to your planner.`);location.hash="#builder";
}));

$("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("contactName").value.trim(),phone=$("contactPhone").value.trim();
  if(!name||!phone){showToast("Please add your name and phone number.");return;}
  const message=`Hello Saffron & Sage! I'd like to enquire about catering.\nName: ${name}\nPhone: ${phone}\nEmail: ${$("contactEmail").value||"Not provided"}\nEvent: ${$("contactEvent").value}\nDetails: ${$("contactMessage").value||"Please contact me."}`;
  $("contactFeedback").textContent="Your enquiry is ready in WhatsApp. Please press Send there to share it.";
  openWhatsApp(message);
});

// Keep the navigation highlight in sync with the visible page section.
const sections=[...document.querySelectorAll("main section[id]")];
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}
  }),{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(s=>observer.observe(s));
}
$("year").textContent=new Date().getFullYear();
$("displayPhone").textContent=BUSINESS.phone;$("displayEmail").textContent=BUSINESS.email;
const today=new Date();$("eventDate").min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
renderMenu();renderFilters();renderBuilderDishes();renderSummary();