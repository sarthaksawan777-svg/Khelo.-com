const fallbackProducts = [
 {id:101,title:"English Willow Pro Bat",category:"Bats",price:8499,tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1624880357913-a8539238245b?auto=format&fit=crop&w=700&q=80"},
 {id:102,title:"Khelo Match Batting Gloves",category:"Protection",price:1899,tag:"PLAYER PICK",image:"https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=700&q=80"},
 {id:103,title:"Elite Cricket Pads",category:"Protection",price:2499,tag:"NEW DROP",image:"https://images.unsplash.com/photo-1593766827228-8737b1cd1473?auto=format&fit=crop&w=700&q=80"},
 {id:104,title:"Pro Cricket Training Jersey",category:"Clothing",price:999,tag:"LIGHTWEIGHT",image:"https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=700&q=80"},
 {id:105,title:"Club Cricket Shoes",category:"Shoes",price:3299,tag:"GRIP CONTROL",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
 {id:106,title:"Cricket Kit Duffle Bag",category:"Accessories",price:1599,tag:"TRAVEL READY",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"},
 {id:107,title:"Premium Practice Balls (Set)",category:"Accessories",price:699,tag:"TRAIN SMART",image:"https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&w=700&q=80"},
 {id:108,title:"Wicket Keeping Gloves",category:"Protection",price:2199,tag:"PRO SERIES",image:"https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=700&q=80"}
];
let products=[...fallbackProducts], activeFilter="All", searchTerm="", cart=JSON.parse(localStorage.getItem("kheloCart")||"[]"), wishlist=JSON.parse(localStorage.getItem("kheloWish")||"[]");
const $=s=>document.querySelector(s), money=n=>"₹"+Number(n).toLocaleString("en-IN");
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
function save(){localStorage.setItem("kheloCart",JSON.stringify(cart));localStorage.setItem("kheloWish",JSON.stringify(wishlist));updateCounts()}
function updateCounts(){$("#cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);$("#wishCount").textContent=wishlist.length;$("#drawerCount").textContent=`(${cart.reduce((a,x)=>a+x.qty,0)})`}
function renderProducts(){
 let list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.title} ${p.category}`).toLowerCase().includes(searchTerm.toLowerCase()));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><span class="tag">${p.tag||"KHELO PICK"}</span><button class="heart ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Save item">${wishlist.includes(p.id)?"♥":"♡"}</button><img src="${p.image}" alt="${p.title}" loading="lazy"></div><div class="product-info"><div class="product-category">${p.category}</div><h3>${p.title}</h3><div class="price-row"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">ADD +</button></div></div></article>`).join(""):`<div class="loading">NO GEAR FOUND. TRY ANOTHER SEARCH.</div>`;
}
function renderCart(){
 $("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><img src="${x.image}" alt=""><div class="cart-item-info"><b>${x.title}</b><small>${money(x.price)}</small><div class="qty"><button data-qty="${x.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-change="1">+</button><button class="remove" data-remove="${x.id}">Remove</button></div></div></div>`).join(""):`<p class="empty">Your bag is waiting for its first pick.</p>`;
 $("#cartTotal").textContent=money(cart.reduce((a,x)=>a+x.price*x.qty,0));updateCounts();
}
function renderWish(){$("#wishItems").innerHTML=wishlist.length?wishlist.map(id=>{let p=products.find(x=>x.id===id)||fallbackProducts.find(x=>x.id===id);return p?`<div class="cart-item"><img src="${p.image}" alt=""><div class="cart-item-info"><b>${p.title}</b><small>${money(p.price)}</small><div class="qty"><button class="add-btn" data-add="${p.id}">ADD TO BAG</button><button class="remove" data-unwish="${p.id}">Remove</button></div></div></div>`:""}).join(""):`<p class="empty">No saved gear yet.</p>`}
function openDrawer(id){$("#overlay").classList.remove("hidden");$(id).classList.add("open")}
function closeAll(){$("#overlay").classList.add("hidden");document.querySelectorAll(".drawer").forEach(x=>x.classList.remove("open"));$("#checkoutModal").classList.add("hidden")}
$("#productGrid").addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){const p=products.find(x=>x.id==add.dataset.add)||fallbackProducts.find(x=>x.id==add.dataset.add);if(p){let item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});save();renderCart();toast("Added to your bag");}return}
 const wish=e.target.closest("[data-wish]");if(wish){const id=Number(wish.dataset.wish);wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();renderWish();toast("Wishlist updated");}
});
$("#cartItems").addEventListener("click",e=>{let q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){let x=cart.find(p=>p.id==q.dataset.qty);x.qty+=Number(q.dataset.change);if(x.qty<1)cart=cart.filter(p=>p.id!==x.id)}if(r)cart=cart.filter(p=>p.id!=r.dataset.remove);save();renderCart()});
$("#wishItems").addEventListener("click",e=>{let a=e.target.closest("[data-add]"),r=e.target.closest("[data-unwish]");if(a){let p=products.find(x=>x.id==a.dataset.add)||fallbackProducts.find(x=>x.id==a.dataset.add);let x=cart.find(x=>x.id===p.id);x?x.qty++:cart.push({...p,qty:1});save();renderCart();toast("Added to your bag")}if(r){wishlist=wishlist.filter(x=>x!=r.dataset.unwish);save();renderWish();renderProducts()}});
$("#filters").addEventListener("click",e=>{let b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();$("#shop").scrollIntoView()}));
$("#sortSelect").addEventListener("change",renderProducts);
$("#searchToggle").onclick=()=>{$("#searchStrip").classList.toggle("hidden");$("#searchInput").focus()};
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value;renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})});
$("#clearSearch").onclick=()=>{$("#searchInput").value="";searchTerm="";renderProducts()};
$("#cartOpen").onclick=()=>{renderCart();openDrawer("#cartDrawer")};$("#wishlistToggle").onclick=()=>{renderWish();openDrawer("#wishDrawer")};$("#overlay").onclick=closeAll;document.querySelectorAll("[data-close]").forEach(x=>x.onclick=closeAll);
$("#checkoutBtn").onclick=()=>{if(!cart.length){toast("Your bag is empty");return}$("#checkoutModal").classList.remove("hidden")};
$("#checkoutForm").onsubmit=e=>{e.preventDefault();cart=[];save();renderCart();closeAll();e.target.reset();toast("Demo order placed! No payment was taken.")};
$("#newsletterForm").onsubmit=e=>{e.preventDefault();e.target.reset();toast("You're on the Khelo list!")};
async function loadProducts(){
 try{
  const res=await fetch("https://dummyjson.com/products/search?q=cricket&limit=12");
  if(!res.ok)throw new Error("API unavailable");
  const data=await res.json();
  // The public demo API is general-purpose; use it only if relevant cricket matches exist.
  const relevant=(data.products||[]).filter(p=>/cricket|batting|wicket|stumps/i.test(p.title+" "+p.description));
  if(relevant.length){products=relevant.map((p,i)=>({...p,id:2000+p.id,title:p.title,category:"Accessories",price:Math.round(p.price*83),image:p.thumbnail,tag:"API FIND"}));$("#apiNote").textContent="Showing cricket-related matches from DummyJSON. Prices are demo conversions and are not live seller prices."}
  else{$("#apiNote").textContent="Live API checked (DummyJSON), but it returned no reliable cricket-specific products. Showing the curated demo catalogue instead."}
 }catch(err){$("#apiNote").textContent="Could not reach the product API right now. Showing the built-in demo catalogue; the shop still works."}
 renderProducts();renderCart();renderWish();
}
updateCounts();loadProducts();
