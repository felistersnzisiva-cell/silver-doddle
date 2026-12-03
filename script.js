const restaurants = [
 {id:1,name:"Savanna Kitchen",category:"African",tags:"Kenyan classics · Grills",rating:"4.8",time:"25–35 min",fee:120,image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",items:[["Beef Pilau","Aromatic rice with tender beef",650],["Chicken Stew & Chapati","Homestyle chicken stew with two chapatis",580],["Grilled Tilapia","Served with fresh kachumbari",950]]},
 {id:2,name:"The Pizza Yard",category:"Pizza",tags:"Pizza · Italian",rating:"4.7",time:"30–40 min",fee:150,image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85",items:[["Margherita Pizza","Tomato, mozzarella and basil",850],["BBQ Chicken Pizza","Smoky BBQ chicken and cheese",1150],["Veggie Supreme","Fresh vegetables and mozzarella",990]]},
 {id:3,name:"Burger District",category:"Burgers",tags:"Burgers · Fast food",rating:"4.6",time:"20–30 min",fee:100,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",items:[["Classic Beef Burger","Beef patty, lettuce and house sauce",550],["Double Cheese Burger","Two patties and melted cheese",780],["Crispy Chicken Burger","Crunchy chicken and slaw",620]]},
 {id:4,name:"Crispy Corner",category:"Chicken",tags:"Chicken · Sides",rating:"4.5",time:"25–35 min",fee:130,image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85",items:[["Crispy Chicken Box","Golden chicken with fries",720],["Wings Combo","Saucy wings with a side",680],["Chicken Wrap","Grilled chicken in a soft wrap",490]]},
 {id:5,name:"Green Bowl Café",category:"Healthy",tags:"Healthy · Salads",rating:"4.9",time:"15–25 min",fee:100,image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",items:[["Power Green Bowl","Avocado, greens, grains and seeds",620],["Chicken Salad","Fresh salad with grilled chicken",700],["Fruit & Yoghurt Cup","Seasonal fruit and yoghurt",390]]},
 {id:6,name:"Sugar Cloud Bakery",category:"Desserts",tags:"Desserts · Bakery",rating:"4.8",time:"15–25 min",fee:100,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",items:[["Chocolate Cake Slice","Rich chocolate cake",350],["Strawberry Cheesecake","Creamy cheesecake with berries",420],["Cinnamon Rolls","Soft rolls with cinnamon glaze",300]]}
];
const $=id=>document.getElementById(id);
const money=n=>"KSh "+Number(n).toLocaleString("en-KE");
let activeCategory="All",searchTerm="",cart=[],currentRestaurant=null;
try{cart=JSON.parse(localStorage.getItem("sd-cart")||"[]")}catch{cart=[]}
const grid=$("restaurantGrid"),empty=$("emptyState");
function renderRestaurants(){
 const matches=restaurants.filter(r=>(activeCategory==="All"||r.category===activeCategory)&&(`${r.name} ${r.category} ${r.tags} ${r.items.map(i=>i[0]+" "+i[1]).join(" ")}`).toLowerCase().includes(searchTerm));
 grid.innerHTML=matches.map(r=>`<article class="restaurant-card"><div class="restaurant-image"><img src="${r.image}" alt="${r.name} food" loading="lazy"><span class="time-pill">◷ ${r.time}</span></div><div class="restaurant-info"><div class="restaurant-title"><h3>${r.name}</h3><span class="rating">★ ${r.rating}</span></div><p>${r.tags}</p><div class="card-bottom"><span>Delivery from ${money(r.fee)}</span><button class="view-menu" data-menu="${r.id}">View menu <span>→</span></button></div></div></article>`).join("");
 $("resultsLabel").textContent=`${matches.length} restaurant${matches.length===1?"":"s"} to explore`;empty.hidden=matches.length>0;
}
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x===b));renderRestaurants()});
$("searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("searchInput").value.trim().toLowerCase();activeCategory="All";document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));renderRestaurants();$("restaurants").scrollIntoView({behavior:"smooth"})});
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";searchTerm="";activeCategory="All";document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));renderRestaurants()});
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2400)}
function openModal(id){$(id).classList.add("open");$(id).setAttribute("aria-hidden","false");document.body.classList.add("modal-open")}
function closeModal(id){$(id).classList.remove("open");$(id).setAttribute("aria-hidden","true");if(!document.querySelector(".modal-wrap.open"))document.body.classList.remove("modal-open")}
function showMenu(id){const r=restaurants.find(x=>x.id===id);if(!r)return;currentRestaurant=r;$("menuContent").innerHTML=`<div class="menu-hero"><img src="${r.image}" alt=""><h2>${r.name}</h2></div><div class="menu-meta">★ ${r.rating} &nbsp; · &nbsp; ${r.tags} &nbsp; · &nbsp; ${r.time} &nbsp; · &nbsp; Delivery ${money(r.fee)}</div><div class="menu-options">${r.items.map((item,i)=>`<article class="menu-option"><div><b>${item[0]}</b><p>${item[1]}</p><strong>${money(item[2])}</strong></div><button class="add-btn" data-add="${i}">＋ Add</button></article>`).join("")}</div>`;openModal("menuModal")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-menu]");if(b)showMenu(Number(b.dataset.menu))});
$("menuContent").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b||!currentRestaurant)return;const item=currentRestaurant.items[Number(b.dataset.add)];addItem(currentRestaurant,item)});
function persist(){localStorage.setItem("sd-cart",JSON.stringify(cart))}
function addItem(r,item){
 if(cart.length&&cart[0].restaurantId!==r.id){if(!confirm(`Your basket contains food from ${cart[0].restaurant}. Start a new basket for ${r.name}?`))return;cart=[]}
 const key=r.id+"-"+item[0],found=cart.find(x=>x.key===key);if(found)found.qty++;else cart.push({key,restaurantId:r.id,restaurant:r.name,name:item[0],description:item[1],price:item[2],qty:1,fee:r.fee});
 persist();renderCart();toast(item[0]+" added to your basket");
}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0),fee=cart.length?cart[0].fee:0;
 $("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("subtotal").textContent=money(subtotal);$("deliveryFee").textContent=money(fee);$("total").textContent=money(subtotal+fee);$("checkoutTotal").textContent=money(subtotal+fee);
 $("cartRestaurant").textContent=cart.length?"ORDER FROM "+cart[0].restaurant.toUpperCase():"";
 $("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><b>${x.name}</b><small>${money(x.price)} each</small></div><div class="quantity"><button data-change="-1" data-key="${x.key}" aria-label="Remove one ${x.name}">−</button><b>${x.qty}</b><button data-change="1" data-key="${x.key}" aria-label="Add one ${x.name}">+</button></div></div>`).join(""):`<div class="cart-empty"><span>♡</span><b>Your basket is taking a little break.</b><small>Add something delicious to get started.</small></div>`;
}
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const item=cart.find(x=>x.key===b.dataset.key);if(!item)return;item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);persist();renderCart()});
function openCart(){$("cartDrawer").classList.add("open");$("overlay").classList.add("show");$("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){$("cartDrawer").classList.remove("open");$("overlay").classList.remove("show");$("cartDrawer").setAttribute("aria-hidden","true")}
$("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Your basket is empty. Add a meal first.");return}closeCart();openModal("checkoutModal")});
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length)return;const data=new FormData(e.currentTarget);const orderRef="SD"+Math.floor(100000+Math.random()*900000);const summary=cart.map(x=>`${x.qty} x ${x.name}`).join(", ");alert(`Thank you, ${data.get("name")}!\\n\\nDemo order ${orderRef}\\n${summary}\\n\\nTotal: ${$("total").textContent}\\nDelivery to: ${data.get("address")}\\n\\nThis is a front-end demonstration. No order was sent and no payment was collected.`);cart=[];persist();renderCart();e.currentTarget.reset();closeModal("checkoutModal")});
$("locationBtn").addEventListener("click",()=>{ $("locationInput").value=$("locationText").textContent;openModal("locationModal")});
$("locationForm").addEventListener("submit",e=>{e.preventDefault();$("locationText").textContent=$("locationInput").value.trim();closeModal("locationModal");toast("Delivery area updated")});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-wrap").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();document.querySelectorAll(".modal-wrap.open").forEach(m=>closeModal(m.id))}});
$("mobileMenu").addEventListener("click",()=>{const nav=$("mainNav"),open=nav.classList.toggle("open");$("mobileMenu").setAttribute("aria-expanded",String(open));$("mobileMenu").textContent=open?"×":"☰"});
$("mainNav").addEventListener("click",e=>{if(e.target.closest("a")){$("mainNav").classList.remove("open");$("mobileMenu").setAttribute("aria-expanded","false");$("mobileMenu").textContent="☰"}});
renderRestaurants();renderCart();
