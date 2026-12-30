import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import * as THREE from "three";

const products = [
  {id:1,name:"Sculpted Wool Coat",category:"Women",type:"Outerwear",price:1280,color:"Oat",colors:["Oat","Black","Camel"],sizes:["XS","S","M","L"],image:"https://images.unsplash.com/photo-1548624149-f3e3a7c4b5f5?auto=format&fit=crop&w=1000&q=85",tag:"New arrival",description:"A precise, softly structured silhouette in a sumptuous Italian wool blend."},
  {id:2,name:"Roma Tailored Blazer",category:"Men",type:"Tailoring",price:940,color:"Charcoal",colors:["Charcoal","Black"],sizes:["46","48","50","52","54"],image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85",tag:"Bestseller",description:"Clean lines and considered proportions meet everyday refinement."},
  {id:3,name:"Luna Leather Tote",category:"Accessories",type:"Leather goods",price:790,color:"Espresso",colors:["Espresso","Black","Ivory"],sizes:["One size"],image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",tag:"Exclusive",description:"An everyday essential, crafted with a sculptural profile and tactile finish."},
  {id:4,name:"Silk Column Dress",category:"Women",type:"Eveningwear",price:1120,color:"Ivory",colors:["Ivory","Bordeaux"],sizes:["XS","S","M","L"],image:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",tag:"Limited",description:"Fluid silk falls into a long, effortless line for after-dark occasions."},
  {id:5,name:"Milano Leather Loafer",category:"Men",type:"Footwear",price:680,color:"Black",colors:["Black","Cognac"],sizes:["40","41","42","43","44"],image:"https://images.unsplash.com/photo-1614252369475-5314699f1e7c?auto=format&fit=crop&w=1000&q=85",tag:"New arrival",description:"A timeless loafer with a refined shape and polished leather upper."},
  {id:6,name:"Linea Mini Bag",category:"Accessories",type:"Leather goods",price:560,color:"Bordeaux",colors:["Bordeaux","Black","Cream"],sizes:["One size"],image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",tag:"Trending",description:"A compact statement piece designed to move from day to evening."}
];

function ThreeShowcase(){
  const host=useRef(null);
  useEffect(()=>{
    const el=host.current;if(!el)return;
    const scene=new THREE.Scene();scene.background=new THREE.Color("#191916");
    const camera=new THREE.PerspectiveCamera(38,el.clientWidth/el.clientHeight,.1,100);camera.position.set(0,0,6.4);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setSize(el.clientWidth,el.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;el.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff,1.15));
    const key=new THREE.DirectionalLight(0xf3dfba,3.2);key.position.set(3,4,5);scene.add(key);
    const rim=new THREE.PointLight(0xc59a58,28,20);rim.position.set(-3,-1,3);scene.add(rim);
    const group=new THREE.Group();scene.add(group);
    const gold=new THREE.MeshPhysicalMaterial({color:"#b99a63",metalness:.88,roughness:.2,clearcoat:1,clearcoatRoughness:.12});
    const dark=new THREE.MeshPhysicalMaterial({color:"#39352e",metalness:.72,roughness:.28});
    const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.12,.28,220,24,2,5),gold);group.add(knot);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.72,.018,12,180),new THREE.MeshStandardMaterial({color:"#d7c49c",metalness:.8,roughness:.25}));ring.rotation.x=Math.PI/2.8;group.add(ring);
    const sphere=new THREE.Mesh(new THREE.IcosahedronGeometry(.19,2),dark);sphere.position.set(1.75,.55,.25);group.add(sphere);
    const points=new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:90},(_,i)=>new THREE.Vector3((Math.random()-.5)*5,(Math.random()-.5)*3.4,(Math.random()-.5)*2))),new THREE.PointsMaterial({color:"#d6c29a",size:.018,transparent:true,opacity:.65}));scene.add(points);
    let frame=0,rx=0,ry=0,targetX=0,targetY=0;
    const move=e=>{const r=el.getBoundingClientRect();targetY=((e.clientX-r.left)/r.width-.5)*.55;targetX=((e.clientY-r.top)/r.height-.5)*.35;};
    el.addEventListener("pointermove",move);
    const animate=()=>{frame=requestAnimationFrame(animate);group.rotation.y+=(targetY-group.rotation.y)*.035;group.rotation.x+=(targetX+Math.sin(Date.now()*.00035)*.08-group.rotation.x)*.035;knot.rotation.z+=.002;ring.rotation.z-=.0015;renderer.render(scene,camera);};
    animate();
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};window.addEventListener("resize",resize);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",resize);el.removeEventListener("pointermove",move);renderer.dispose();el.replaceChildren();};
  },[]);
  return <div className="three-host" ref={host}><div className="three-fallback">A study in form</div></div>;
}

function ProductCard({product,onOpen,onAdd}){
  const [liked,setLiked]=useState(false);
  return <motion.article className="product-card" layout initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55}}>
    <div className="product-photo" onClick={()=>onOpen(product)} role="button" tabIndex="0" onKeyDown={e=>e.key==="Enter"&&onOpen(product)}>
      <img src={product.image} alt={product.name} loading="lazy"/>
      <span className="product-tag">{product.tag}</span>
      <button className={`wish ${liked?"is-liked":""}`} aria-label="Add to wishlist" onClick={e=>{e.stopPropagation();setLiked(!liked)}}><Heart size={17} fill={liked?"currentColor":"none"}/></button>
      <button className="quick-add" onClick={e=>{e.stopPropagation();onOpen(product)}}>Discover piece <ArrowUpRight size={15}/></button>
    </div>
    <div className="product-meta"><div><p className="product-name">{product.name}</p><span className="muted">{product.color} · {product.type}</span></div><strong>€{product.price.toLocaleString("en-US")}</strong></div>
  </motion.article>
}

function App(){
  const [activeCategory,setActiveCategory]=useState("All");
  const [sort,setSort]=useState("featured");
  const [search,setSearch]=useState("");
  const [searchOpen,setSearchOpen]=useState(false);
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [selected,setSelected]=useState(null);
  const [size,setSize]=useState("");
  const [color,setColor]=useState("");
  const [qty,setQty]=useState(1);
  const [toast,setToast]=useState("");
  const [menuOpen,setMenuOpen]=useState(false);
  const [newsletter,setNewsletter]=useState("");
  const [subscribed,setSubscribed]=useState(false);
  const {scrollYProgress}=useScroll();
  const progress=useTransform(scrollYProgress,[0,1],[0,1]);
  const filtered=useMemo(()=>{
    let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&`${p.name} ${p.category} ${p.type}`.toLowerCase().includes(search.toLowerCase()));
    if(sort==="low")list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==="high")list=[...list].sort((a,b)=>b.price-a.price);
    return list;
  },[activeCategory,sort,search]);
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const count=cart.reduce((s,i)=>s+i.qty,0);
  const notify=(m)=>{setToast(m);window.setTimeout(()=>setToast(""),2400)};
  const openProduct=p=>{setSelected(p);setSize(p.sizes[0]);setColor(p.color);setQty(1)};
  const addToCart=()=>{
    if(!selected)return;
    const item={...selected,size,color,qty};
    setCart(old=>{const ix=old.findIndex(x=>x.id===item.id&&x.size===item.size&&x.color===item.color);if(ix<0)return [...old,item];return old.map((x,i)=>i===ix?{...x,qty:x.qty+item.qty}:x)});
    setSelected(null);setCartOpen(true);notify("Added to your bag");
  };
  const changeQty=(idx,delta)=>setCart(old=>old.map((x,i)=>i===idx?{...x,qty:Math.max(1,x.qty+delta)}:x));
  const removeItem=idx=>setCart(old=>old.filter((_,i)=>i!==idx));
  const scrollTo=id=>{document.getElementById(id)?.scrollIntoView({behavior:"smooth"});setMenuOpen(false)};
  return <div className="site-shell">
    <motion.div className="scroll-progress" style={{scaleX:progress}}/>
    <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS OVER €500 <span>·</span> MADE TO BE KEPT</div>
    <header className="header">
      <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      <nav className="nav-left"><button onClick={()=>scrollTo("shop")}>WOMEN</button><button onClick={()=>scrollTo("shop")}>MEN</button><button onClick={()=>scrollTo("collections")}>COLLECTIONS</button></nav>
      <a className="wordmark" href="#top" onClick={e=>{e.preventDefault();scrollTo("top")}}>VELORÉ</a>
      <div className="nav-right"><button className="icon-btn search-toggle" aria-label="Search" onClick={()=>setSearchOpen(!searchOpen)}><Search size={18}/></button><button className="bag-button" onClick={()=>setCartOpen(true)}>BAG <span>{count}</span></button></div>
      <AnimatePresence>{menuOpen&&<motion.div className="mobile-panel" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><button onClick={()=>scrollTo("shop")}>Women</button><button onClick={()=>scrollTo("shop")}>Men</button><button onClick={()=>scrollTo("collections")}>Collections</button><button onClick={()=>scrollTo("story")}>Our story</button></motion.div>}</AnimatePresence>
    </header>
    <AnimatePresence>{searchOpen&&<motion.div className="search-bar" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><Search size={17}/><input autoFocus placeholder="Search the collection..." value={search} onChange={e=>{setSearch(e.target.value);scrollTo("shop")}}/><button onClick={()=>{setSearch("");setSearchOpen(false)}}><X size={17}/></button></motion.div>}</AnimatePresence>
    <main id="top">
      <section className="hero">
        <img className="hero-image" src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90" alt="Luxury fashion editorial campaign"/>
        <div className="hero-shade"/>
        <motion.div className="hero-copy" initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1,ease:[.2,.7,.2,1]}}>
          <span className="eyebrow light">COLLEZIONE · AUTUNNO / INVERNO 2026</span>
          <h1>The art of<br/><em>being timeless.</em></h1>
          <p>Quiet confidence. Uncompromising craft.<br/>A new expression of Italian elegance.</p>
          <button className="light-cta" onClick={()=>scrollTo("shop")}>DISCOVER THE COLLECTION <ArrowRight size={15}/></button>
        </motion.div>
        <span className="hero-index">01 — 04</span><button className="hero-scroll" onClick={()=>scrollTo("shop")}>SCROLL TO DISCOVER <ArrowDown size={14}/></button>
      </section>
      <section className="intro section-pad"><span className="eyebrow">THE VELORÉ POINT OF VIEW</span><p>Elegance is not what you wear.<br/><em>It is how you move through the world.</em></p><span className="intro-rule"/></section>
      <section className="shop section-pad" id="shop">
        <div className="section-heading"><div><span className="eyebrow">CURATED FOR THE CONSIDERED</span><h2>The collection</h2></div><span className="result-count">{filtered.length.toString().padStart(2,"0")} PIECES</span></div>
        <div className="shop-controls"><div className="filters">{["All","Women","Men","Accessories"].map(c=><button key={c} className={activeCategory===c?"active":""} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div><label className="sort-control"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={13}/></label></div>
        <motion.div layout className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onOpen={openProduct}/>)}</motion.div>
        {filtered.length===0&&<p className="empty-results">No pieces found. Try another search.</p>}
      </section>
      <section className="collections section-pad" id="collections"><div className="section-heading"><div><span className="eyebrow">A STUDY IN CONTRAST</span><h2>Curated worlds</h2></div><span className="muted">Three expressions. One point of view.</span></div>
        <div className="collection-grid"><button className="collection-tile" onClick={()=>{setActiveCategory("Women");scrollTo("shop")}}><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85" alt="Women's collection"/><span>01 / WOMEN</span><strong>Soft structure</strong><i>Explore <ArrowUpRight size={16}/></i></button><button className="collection-tile" onClick={()=>{setActiveCategory("Men");scrollTo("shop")}}><img src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85" alt="Men's collection"/><span>02 / MEN</span><strong>Modern heritage</strong><i>Explore <ArrowUpRight size={16}/></i></button><button className="collection-tile" onClick={()=>{setActiveCategory("Accessories");scrollTo("shop")}}><img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85" alt="Accessories collection"/><span>03 / OBJECTS</span><strong>Made to accompany</strong><i>Explore <ArrowUpRight size={16}/></i></button></div>
      </section>
      <section className="craft"><div className="craft-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1300&q=85" alt="Fashion craftsmanship editorial"/></div><div className="craft-copy" id="story"><span className="eyebrow light">OUR PHILOSOPHY</span><h2>Less, but<br/><em>with meaning.</em></h2><p>We believe in pieces that earn their place. Thoughtful materials, enduring silhouettes and the quiet art of Italian craft — made for a life well lived.</p><button className="light-cta" onClick={()=>notify("Our story is coming soon")}>DISCOVER OUR STORY <ArrowRight size={15}/></button></div></section>
      <section className="atelier section-pad"><div className="atelier-copy"><span className="eyebrow">OBJECTS OF DESIRE · 001</span><h2>Form follows<br/><em>feeling.</em></h2><p>An exploration of balance, material and movement. A digital sculpture inspired by the gestures of fine craftsmanship.</p><span className="atelier-note">INTERACTIVE 3D STUDY · MOVE YOUR CURSOR TO EXPLORE</span></div><ThreeShowcase/></section>
      <section className="newsletter"><span className="eyebrow light">A LETTER FROM VELORÉ</span><h2>Stay in the <em>know.</em></h2><p>Private previews, considered stories and new collections.</p><form onSubmit={e=>{e.preventDefault();if(newsletter.includes("@")){setSubscribed(true);setNewsletter("")}}}><input type="email" required placeholder="Your email address" value={newsletter} onChange={e=>setNewsletter(e.target.value)}/><button aria-label="Subscribe"><ArrowRight/></button></form>{subscribed&&<span className="subscribed"><Check size={14}/> Thank you. You are on the list.</span>}</section>
    </main>
    <footer className="footer"><a className="footer-logo" href="#top">VELORÉ</a><span>THE ART OF BEING TIMELESS</span><div><button onClick={()=>scrollTo("shop")}>SHOP</button><button onClick={()=>scrollTo("story")}>OUR STORY</button><button onClick={()=>notify("Contact: concierge@velore.example")}>CONTACT</button></div><small>© 2026 VELORÉ. CONCEPT BRAND — ALL RIGHTS RESERVED.</small></footer>
    <AnimatePresence>{selected&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><motion.div className="product-modal" initial={{y:35,opacity:0}} animate={{y:0,opacity:1}} exit={{y:25,opacity:0}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><div className="modal-image"><img src={selected.image} alt={selected.name}/></div><div className="modal-info"><span className="eyebrow">{selected.category} / {selected.type}</span><h2>{selected.name}</h2><strong className="modal-price">€{selected.price.toLocaleString("en-US")}</strong><p>{selected.description}</p><div className="choice-block"><label>COLOUR — {color}</label><div className="swatches">{selected.colors.map(c=><button key={c} className={color===c?"chosen":""} title={c} onClick={()=>setColor(c)}><span style={{background:({Oat:"#c8bba6",Black:"#171717",Camel:"#a7794f",Charcoal:"#454545",Espresso:"#4b3025",Ivory:"#eee9df",Bordeaux:"#652b3c",Cognac:"#a65d35",Cream:"#d9cdb8"})[c]||"#aaa"}}/></button>)}</div></div><div className="choice-block"><label>SIZE</label><div className="sizes">{selected.sizes.map(s=><button key={s} className={size===s?"chosen":""} onClick={()=>setSize(s)}>{s}</button>)}</div></div><div className="quantity-row"><label>QUANTITY</label><div><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><span>{qty}</span><button onClick={()=>setQty(qty+1)}><Plus size={14}/></button></div></div><button className="add-button" onClick={addToCart}>ADD TO BAG — €{(selected.price*qty).toLocaleString("en-US")} <ArrowRight size={16}/></button><span className="modal-footnote">Complimentary delivery on orders over €500</span></div></motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{cartOpen&&<motion.div className="overlay cart-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setCartOpen(false)}><motion.aside className="cart-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"tween",duration:.32}} onClick={e=>e.stopPropagation()}><div className="cart-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Shopping bag ({count})</h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="cart-empty"><ShoppingBag size={30}/><p>Your bag is waiting for something special.</p><button onClick={()=>setCartOpen(false)}>DISCOVER THE COLLECTION <ArrowRight size={14}/></button></div>:<><div className="cart-items">{cart.map((item,i)=><div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}><img src={item.image} alt={item.name}/><div className="cart-item-info"><strong>{item.name}</strong><span>{item.color} · Size {item.size}</span><b>€{(item.price*item.qty).toLocaleString("en-US")}</b><div className="cart-qty"><button onClick={()=>changeQty(i,-1)}><Minus size={12}/></button>{item.qty}<button onClick={()=>changeQty(i,1)}><Plus size={12}/></button><button className="remove" onClick={()=>removeItem(i)}>Remove</button></div></div></div>)}</div><div className="cart-summary"><p><span>Subtotal</span><strong>€{total.toLocaleString("en-US")}</strong></p><small>Shipping and taxes calculated at checkout.</small><button onClick={()=>notify("Checkout is a demo — no payment is collected.")}>CONTINUE TO CHECKOUT <ArrowRight size={15}/></button></div></>}</motion.aside></motion.div></AnimatePresence>
    <AnimatePresence>{toast&&<motion.div className="toast" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}}>{toast}</motion.div>}</AnimatePresence>
  </div>
}
export default App;