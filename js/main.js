// ===== DADOS =====
const BURGERS = [
  {id:1,nome:"Paulino Clássico",desc:"Pão artesanal, carne 150g na brasa, alface, tomate e molho Paulino.",preco:22.90,img:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",badge:null},
  {id:2,nome:"Paulino Cheese",desc:"Clássico + queijo cheddar derretido na hora.",preco:24.90,img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",badge:"Cheese"},
  {id:3,nome:"Paulino Bacon",desc:"Clássico + bacon artesanal crocante.",preco:26.90,img:"https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80",badge:"Bacon"},
  {id:4,nome:"O do Tio Zé",desc:"Duplo burger, queijo meia-cura, cebola caramelizada, molho especial da casa.",preco:31.90,img:"https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80",badge:"Especial"},
  {id:5,nome:"A da Vó",desc:"Blend de costela, queijo canastra, rúcula fresca, tomate confit, molho de ervas.",preco:34.90,img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",badge:"Premium"},
  {id:6,nome:"Paulino Veggie",desc:"Hambúrguer de grão-de-bico e beterraba, queijo de castanha, molho vegano.",preco:23.90,img:"https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=600&q=80",badge:"Veggie"},
];

const ACOMPANHAMENTOS = [
  {id:"batata",nome:"Batata Rústica do Paulino",desc:"Com alecrim, alho e casca",icone:"🍟"},
  {id:"onion",nome:"Onion Rings da Tia",desc:"Cebola empanada na cerveja",icone:"🧅"},
  {id:"mandioca",nome:"Mandioca Frita",desc:"Croqueta por fora, macia por dentro",icone:"🌱"},
  {id:"chope",nome:"Chope Paulino (300ml)",desc:"Gelado, cremoso, parceria local",icone:"🍺"},
  {id:"limonada",nome:"Limonada de Hortelã",desc:"Feita na hora, pouco açúcar",icone:"🍋"},
  {id:"caipi",nome:"Caipirinha da Estação",desc:"Frutas da semana, cachaça boa",icone:"🍹"},
];

// ===== ESTADO =====
let cart = [];
const $ = (sel,ctx=document)=>ctx.querySelector(sel);
const $$ = (sel,ctx=document)=>[...ctx.querySelectorAll(sel)];

// ===== FORMATAÇÃO =====
const fmt = v => `R$ ${v.toFixed(2).replace('.',',')}`;

// ===== RENDER MENU =====
function renderMenu(){
  const grid = $('#menu-grid');
  grid.innerHTML = BURGERS.map((b,i)=>`<article class="card" role="listitem">
    <div class="card-img"><img src="${b.img}" alt="${b.nome}" loading="lazy" width="600" height="450">${b.badge?`<span class="card-badge ${b.badge==='Veggie'?'veggie':''}">${b.badge}</span>`:''}</div>
    <div class="card-conteudo">
      <h3 class="card-nome">${b.nome}</h3>
      <p class="card-desc">${b.desc}</p>
      <div class="card-linha">
        <span class="card-preco">${fmt(b.preco)}</span>
        <button class="btn-add" data-id="${b.id}" aria-label="Adicionar ${b.nome} ao pedido">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M19 12H5"/></svg>
          Adicionar
        </button>
      </div>
    </div>
  </article>`).join('');
}
function renderAcomp(){
  $('#acomp-grid').innerHTML = ACOMPANHAMENTOS.map(a=>`<div class="acomp-card"><div class="acomp-icone" aria-hidden="true">${a.icone}</div><div class="acomp-info"><h3>${a.nome}</h3><p>${a.desc}</p></div></div>`).join('');
}

// ===== CARRINHO =====
function atualizarCarrinho(){
  const itensEl = $('#cart-itens');
  const totalEl = $('#cart-total');
  const badgeEl = $('#cart-badge');
  const toggleEl = $('#cart-toggle');
  const checkoutEl = $('#btn-checkout');

  if(cart.length===0){
    itensEl.innerHTML = `<div class="cart-vazio"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><p>Seu carrinho tá vazio...<br>bora pedir um burger?</p></div>`;
  }else{
    itensEl.innerHTML = cart.map((item,i)=>`<div class="cart-item" role="listitem">
      <img class="cart-item-img" src="${item.img}" alt="${item.nome}" width="56" height="56" loading="lazy">
      <div class="cart-item-info">
        <span class="cart-item-nome">${item.nome}</span>
        <div class="cart-item-controles">
          <button class="qty-btn" data-id="${item.id}" data-acao="menos" aria-label="Diminuir ${item.nome}">−</button>
          <span class="cart-item-qty">${item.qtd}</span>
          <button class="qty-btn" data-id="${item.id}" data-acao="mais" aria-label="Aumentar ${item.nome}">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:.2rem">
        <span class="cart-item-preco">${fmt(item.preco*item.qtd)}</span>
        <button class="cart-remover" data-id="${item.id}" aria-label="Remover ${item.nome}">Remover</button>
      </div>
    </div>`).join('');
  }
  const total = cart.reduce((s,i)=>s+i.preco*i.qtd,0);
  const qtdTotal = cart.reduce((s,i)=>s+i.qtd,0);
  totalEl.textContent = fmt(total);
  badgeEl.textContent = qtdTotal;
  toggleEl.classList.toggle('tem-itens',qtdTotal>0);
  toggleEl.setAttribute('aria-label',`Abrir carrinho (${qtdTotal} itens)`);
  checkoutEl.disabled = cart.length===0;
}

function adicionarAoCarrinho(id){
  const burger = BURGERS.find(b=>b.id===id);
  const existente = cart.find(c=>c.id===id);
  if(existente){existente.qtd++}
  else{cart.push({id:burger.id,nome:burger.nome,preco:burger.preco,img:burger.img,qtd:1})}
  atualizarCarrinho();
  abrirCarrinho();
  mostrarToast(`${burger.nome} adicionado! 🍔`);
}
function alterarQtd(id,delta){
  const item = cart.find(c=>c.id===id);
  if(!item) return;
  item.qtd += delta;
  if(item.qtd<=0) cart = cart.filter(c=>c.id!==id);
  atualizarCarrinho();
}
function removerItem(id){
  cart = cart.filter(c=>c.id!==id);
  atualizarCarrinho();
}

// ===== DRAWER =====
function abrirCarrinho(){
  $('#cart-drawer').classList.add('aberto');
  $('#cart-overlay').classList.add('aberto');
  $('#cart-overlay').setAttribute('aria-hidden','false');
  $('#cart-toggle').setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
}
function fecharCarrinho(){
  $('#cart-drawer').classList.remove('aberto');
  $('#cart-overlay').classList.remove('aberto');
  $('#cart-overlay').setAttribute('aria-hidden','true');
  $('#cart-toggle').setAttribute('aria-expanded','false');
  document.body.style.overflow='';
}

// ===== WHATSAPP =====
function montarMsgWhats(){
  if(cart.length===0) return '';
  let msg = '*Espaço Paulinos — Novo Pedido*%0A%0A';
  cart.forEach(c=>{msg+=`• ${c.nome} x${c.qtd} — ${fmt(c.preco*c.qtd)}%0A`});
  const total = cart.reduce((s,c)=>s+c.preco*c.qtd,0);
  msg += `%0A*Total: ${fmt(total)}*%0A%0A`;
  msg += 'Olá! Gostaria de fazer este pedido para retirada/entrega.%0A';
  msg += 'Nome: %0AEndereço (se entrega): %0APagamento: ';
  return encodeURIComponent(msg);
}

// ===== TOAST =====
function mostrarToast(texto){
  const el = $('#toast');
  $('#toast-msg').textContent = texto;
  el.classList.add('mostrar');
  el.setAttribute('aria-hidden','false');
  clearTimeout(el._timer);
  el._timer = setTimeout(()=>{el.classList.remove('mostrar');el.setAttribute('aria-hidden','true')},2500);
}

// ===== EVENTOS (Suporte a Touch e Click) =====
$('#menu-grid').addEventListener('click',e=>{
  const btn = e.target.closest('.btn-add');
  if(btn) adicionarAoCarrinho(parseInt(btn.dataset.id,10));
});
$('#cart-itens').addEventListener('click',e=>{
  const btn = e.target.closest('.qty-btn');
  if(btn) alterarQtd(parseInt(btn.dataset.id,10),btn.dataset.acao==='mais'?1:-1);
  const rem = e.target.closest('.cart-remover');
  if(rem) removerItem(parseInt(rem.dataset.id,10));
});
$('#cart-toggle').addEventListener('click',abrirCarrinho);
$('#btn-fechar').addEventListener('click',fecharCarrinho);
$('#cart-overlay').addEventListener('click',fecharCarrinho);
$('#btn-checkout').addEventListener('click',()=>{
  const msg = montarMsgWhats();
  if(!msg) return;
  const telefone = '5511999998888';
  window.open(`https://wa.me/${telefone}?text=${msg}`,'_blank');
  fecharCarrinho();
});

// ESC fecha
document.addEventListener('keydown',e=>{if(e.key==='Escape') fecharCarrinho()});

// Botão hero scroll suave
$('#btn-ver-menu').addEventListener('click',()=>{document.getElementById('menu').scrollIntoView({behavior:'smooth'});});

// Init
renderMenu();
renderAcomp();
atualizarCarrinho();
