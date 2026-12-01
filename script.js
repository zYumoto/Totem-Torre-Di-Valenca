const products = [
 {name:'Contrafilé com fritas',price:40,cat:'Pratos',desc:'Contrafilé grelhado com batatas fritas.',photo:'imagens/contrafile.webp',opts:['Mal passado','Ao ponto','Bem passado'],label:'Ponto da carne'},
 {name:'Filé à parmegiana',price:49,cat:'Pratos',desc:'Filé ao molho de tomate com queijo gratinado, arroz e fritas.',photo:'imagens/parmegiana.webp',opts:['Preparo padrão','Molho à parte'],label:'Preparo'},
 {name:'Suco de laranja',price:12,cat:'Bebidas',desc:'Suco de laranja servido no copo.',opts:['Com gelo','Sem gelo'],label:'Como prefere?'},
 {name:'Pudim da casa',price:16,cat:'Sobremesas',desc:'Pudim de leite com calda de caramelo.',opts:['Com calda','Calda à parte'],label:'Como prefere?'}
];
// Composição do cardápio demonstrativo usada pelo editor de itens.
products[0].ingredients = ['Contrafilé', 'Batatas fritas', 'Arroz', 'Vinagrete', 'Salada'];
products[1].ingredients = ['Filé empanado', 'Molho de tomate', 'Queijo gratinado', 'Arroz', 'Batatas fritas'];
products[2].ingredients = ['Suco de laranja'];
products[3].ingredients = ['Pudim de leite', 'Calda de caramelo'];
products.push(
  {name:'Combo da grelha',cat:'Combos',price:54,desc:'Contrafilé, fritas e suco de laranja.',ingredients:['Contrafilé','Batatas fritas','Suco de laranja'],label:'Ponto da carne',opts:products[0].opts},
  {name:'Combo de frango',cat:'Combos',price:43,desc:'Frango grelhado, arroz e limonada.',ingredients:['Frango grelhado','Arroz','Limonada'],label:'Montagem',opts:['Junto','Acompanhamento separado']},
  {name:'Porção de fritas',cat:'Porções',price:18,desc:'Batatas douradas com páprica e molho da casa.',ingredients:['Batatas fritas','Páprica','Molho da casa'],label:'Molho',opts:['Ao lado','Sobre as fritas']},
  {name:'Limonada com hortelã',cat:'Bebidas',price:14,desc:'Limão espremido, água e hortelã fresca.',ingredients:['Limão','Água','Hortelã'],label:'Gelo',opts:['Com gelo','Sem gelo']},
  {name:'Brownie com sorvete',cat:'Sobremesas',price:21,desc:'Brownie de chocolate, sorvete de creme e calda.',ingredients:['Brownie','Sorvete de creme','Calda de chocolate'],label:'Montagem',opts:['Junto','Sorvete separado']}
);
products.push(...[
  {
    "name": "Frango à parmegiana",
    "price": 39,
    "cat": "Pratos",
    "desc": "Frango empanado com molho de tomate, queijo, arroz e fritas.",
    "ingredients": [
      "Frango empanado",
      "Molho de tomate",
      "Queijo gratinado",
      "Arroz",
      "Batatas fritas"
    ],
    "icon": "🍗",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Picanha na chapa",
    "price": 59,
    "cat": "Pratos",
    "desc": "Picanha com arroz, farofa e vinagrete.",
    "ingredients": [
      "Picanha",
      "Arroz",
      "Farofa",
      "Vinagrete"
    ],
    "icon": "🥩",
    "label": "Ponto da carne",
    "opts": [
      "Mal passado",
      "Ao ponto",
      "Bem passado"
    ]
  },
  {
    "name": "Tilápia grelhada",
    "price": 45,
    "cat": "Pratos",
    "desc": "Tilápia com legumes, arroz e limão.",
    "ingredients": [
      "Tilápia",
      "Legumes",
      "Arroz",
      "Limão"
    ],
    "icon": "🐟",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Strogonoff de frango",
    "price": 36,
    "cat": "Pratos",
    "desc": "Frango cremoso com arroz e batata palha.",
    "ingredients": [
      "Frango grelhado",
      "Molho cremoso",
      "Arroz",
      "Batata palha"
    ],
    "icon": "🍛",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Espaguete à bolonhesa",
    "price": 34,
    "cat": "Pratos",
    "desc": "Massa com molho de carne e parmesão.",
    "ingredients": [
      "Espaguete",
      "Carne moída",
      "Molho de tomate",
      "Parmesão"
    ],
    "icon": "🍝",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Risoto de cogumelos",
    "price": 42,
    "cat": "Pratos",
    "desc": "Arroz arbóreo, cogumelos e parmesão.",
    "ingredients": [
      "Arroz arbóreo",
      "Cogumelos",
      "Parmesão"
    ],
    "icon": "🍄",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Salada Caesar",
    "price": 29,
    "cat": "Pratos",
    "desc": "Alface, frango, croutons e molho Caesar.",
    "ingredients": [
      "Alface",
      "Frango grelhado",
      "Croutons",
      "Molho Caesar",
      "Parmesão"
    ],
    "icon": "🥗",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Hambúrguer da casa",
    "price": 32,
    "cat": "Pratos",
    "desc": "Pão, carne, queijo, alface, tomate e molho.",
    "ingredients": [
      "Pão",
      "Hambúrguer",
      "Queijo",
      "Alface",
      "Tomate",
      "Molho da casa"
    ],
    "icon": "🍔",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Calabresa acebolada",
    "price": 28,
    "cat": "Porções",
    "desc": "Calabresa com cebola e limão.",
    "ingredients": [
      "Calabresa",
      "Cebola",
      "Limão"
    ],
    "icon": "🍖",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Iscas de frango",
    "price": 29,
    "cat": "Porções",
    "desc": "Frango crocante com molho da casa.",
    "ingredients": [
      "Frango empanado",
      "Molho da casa"
    ],
    "icon": "🍗",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Anéis de cebola",
    "price": 22,
    "cat": "Porções",
    "desc": "Cebola empanada crocante.",
    "ingredients": [
      "Cebola",
      "Empanado",
      "Molho da casa"
    ],
    "icon": "🧅",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Refrigerante",
    "price": 8,
    "cat": "Bebidas",
    "desc": "Refrigerante gelado.",
    "ingredients": [
      "Refrigerante"
    ],
    "icon": "🥤",
    "label": "Como prefere?",
    "opts": [
      "Gelado",
      "Sem gelo"
    ]
  },
  {
    "name": "Água mineral",
    "price": 6,
    "cat": "Bebidas",
    "desc": "Água mineral.",
    "ingredients": [
      "Água"
    ],
    "icon": "💧",
    "label": "Como prefere?",
    "opts": [
      "Gelado",
      "Sem gelo"
    ]
  },
  {
    "name": "Mousse de maracujá",
    "price": 15,
    "cat": "Sobremesas",
    "desc": "Mousse com calda de maracujá.",
    "ingredients": [
      "Mousse",
      "Calda de maracujá"
    ],
    "icon": "🍮",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  },
  {
    "name": "Combo hambúrguer",
    "price": 45,
    "cat": "Combos",
    "desc": "Hambúrguer da casa, fritas e refrigerante.",
    "ingredients": [
      "Pão",
      "Hambúrguer",
      "Queijo",
      "Alface",
      "Tomate",
      "Molho da casa",
      "Batatas fritas",
      "Refrigerante"
    ],
    "icon": "🍔",
    "label": "Preparo",
    "opts": [
      "Preparo padrão",
      "Acompanhamentos separados"
    ]
  }
]);
const ingredientIcons={"Contrafilé":"🥩","Batatas fritas":"🍟","Arroz":"🍚","Vinagrete":"🥗","Salada":"🥬","Filé empanado":"🥩","Molho de tomate":"🍅","Queijo gratinado":"🧀","Suco de laranja":"🍊","Pudim de leite":"🍮","Calda de caramelo":"🍯","Frango grelhado":"🍗","Limonada":"🍋","Páprica":"🌶️","Molho da casa":"🥣","Limão":"🍋","Água":"💧","Hortelã":"🌿","Brownie":"🍫","Sorvete de creme":"🍨","Calda de chocolate":"🍫","Frango empanado":"🍗","Picanha":"🥩","Farofa":"🥣","Tilápia":"🐟","Legumes":"🥦","Molho cremoso":"🥣","Batata palha":"🍟","Espaguete":"🍝","Carne moída":"🥩","Parmesão":"🧀","Arroz arbóreo":"🍚","Cogumelos":"🍄","Alface":"🥬","Croutons":"🍞","Molho Caesar":"🥣","Pão":"🍞","Hambúrguer":"🥩","Queijo":"🧀","Tomate":"🍅","Calabresa":"🌭","Cebola":"🧅","Empanado":"🍞","Refrigerante":"🥤","Mousse":"🍮","Calda de maracujá":"🍯"};
const originalIcons=['🥩','🍝','🍊','🍮','🥩','🍗','🍟','🍋','🍫'];
function foodIllustration(symbol){return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" rx="12" fill="#302820"/><ellipse cx="80" cy="53" rx="55" ry="40" fill="#e6d8bd"/><ellipse cx="80" cy="53" rx="46" ry="32" fill="#fff3dc"/><text x="80" y="72" text-anchor="middle" font-size="53" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">'+symbol+'</text></svg>');}
products.forEach((p,i)=>{if(!p.photo)p.photo=foodIllustration(p.icon||originalIcons[i]||'🍽️')});
const categories=['Pratos','Combos','Porções','Bebidas','Sobremesas'];
function exclusions(order){
  const names=order.removed.map(i=>products[order.id].ingredients[i]);
  return names.length ? '<div class="changes">Sem '+names.join(', ')+'</div>' : '';
}
function bag(){
  const lines=cart.map((o,i)=>'<div class="bag-line"><strong>'+o.qty+' × '+products[o.id].name+'</strong>'+exclusions(o)+button('Editar','edit '+i,'text')+'</div>').join('');
  return '<aside class="panel bag"><h2>Minha sacola</h2>'+(lines||'<p>Sua sacola está vazia.</p>')+'<div class="spread line">Total <b>'+money(total())+'</b></div>'+button('Revisar pedido','cart','primary',cart.length?'':'disabled')+'</aside>';
}
function ingredientsEditor(){
  return '<fieldset><legend>Ingredientes do item</legend><p class="muted">Retire ou recoloque os componentes. O preço base permanece o mesmo.</p>'+products[draft.id].ingredients.map((name,i)=>{
    const removed=draft.removed.includes(i);
    return '<div class="ingredient-card '+(removed?'is-removed':'')+'"><img class="ingredient-photo" src="'+foodIllustration(ingredientIcons[name]||'🍽️')+'" alt=""><div class="ingredient-name"><strong class="'+(removed?'excluded':'')+'">'+name+'</strong><small>'+(removed?'Retirado':'Incluído no prato')+'</small></div>'+button(removed?'＋ Recolocar':'− Tirar','ingredient '+i,'ingredient-toggle','aria-pressed="'+removed+'" aria-label="'+(removed?'Recolocar ':'Tirar ')+name+'"')+'</div>';
  }).join('')+(draft.removed.length===products[draft.id].ingredients.length?'<p role="status">Mantenha pelo menos um ingrediente para adicionar o item.</p>':'')+'</fieldset>';
}
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const amount=o=>(products[o.id].price+(o.extra?8:0))*o.qty;
let screen='home', category='Pratos', cart=[], draft, editing=-1, method='Pix', ticket=41;
const app=document.getElementById('app'),dialog=document.getElementById('dialog');
const button=(label,action,style='',attrs='')=>`<button type="button" class="${style}" data-action="${action}" ${attrs}>${label}</button>`;
const title=(section,heading,desc)=>`<div class="tag">${section}</div><h1 tabindex="-1">${heading}</h1><p>${desc}</p>`;
const group=(label,choices,current,action)=>`<fieldset><legend>${label}</legend><div class="row">${choices.map((c,i)=>button(c,action+' '+i,'',`aria-pressed="${i===current}"`)).join('')}</div></fieldset>`;
const total=()=>cart.reduce((n,o)=>n+amount(o),0);
const payments=['Pix','Cartão','No caixa'];
function go(s){screen=s;render();window.scrollTo(0,0);app.querySelector('h1')?.focus({preventScroll:true})}
function modal(t,d,buttons){document.getElementById('dt').textContent=t;document.getElementById('dd').textContent=d;document.getElementById('da').innerHTML=buttons;dialog.showModal()}
let service='Comer no local', statusIndex=0;
const stages=['Pedido recebido','Em preparo','Pronto para retirada'];
const actions=(...buttons)=>'<div class="actions">'+buttons.join('')+'</div>';
function render(){
 app.dataset.screen=screen;
 document.getElementById('step').textContent=({service:'ATENDIMENTO',payment:'PAGAMENTO',receipt:'COMPROVANTE',tracking:'RETIRADA',home:'BEM-VINDO',menu:'01 / 03',detail:'02 / 03',cart:'03 / 03',error:'PAGAMENTO',done:'RETIRADA'})[screen];
 let html='';
 if(screen==='home')html=`<section class="hero"><div>${title('Torre di Valença · Lounge & Bar','Faça seu pedido no totem','Escolha seu prato e retire no balcão.')}</div><figure><img src="imagens/contrafile.webp" alt="Contrafilé grelhado com fritas, arroz e vinagrete"><figcaption>O número para retirada aparece ao finalizar.</figcaption></figure><div class="actions">${button('Iniciar pedido','service','primary')}</div></section>`;
 if(screen==='service'){
   html=title('Atendimento','Onde vai comer?','Escolha como deseja receber o pedido.')+
     actions(button('Comer no local','serviceChoice 0','primary'),button('Levar para viagem','serviceChoice 1'),button('Voltar ao início','reset','text'));
 }
 if(screen==='payment'){
   html=title('Pagamento simulado','Como deseja pagar?',service)+
     '<section class="panel"><div class="spread">Total do pedido <strong class="price">'+money(total())+'</strong></div>'+
     group('Forma de pagamento',payments,payments.indexOf(method),'pay')+
     '<p>'+(method==='No caixa'?'A senha será emitida para atendimento no caixa.':'A confirmação simula o pagamento. Nenhum valor será cobrado.')+'</p></section>'+
     actions(button(method==='No caixa'?'Gerar senha para o caixa':'Simular aprovação','finish','primary'),button('Voltar ao carrinho','cart'),method==='No caixa'?'':button('Simular falha','error','text'));
 }
 if(screen==='receipt'){
   html=title('Comprovante demonstrativo','Resumo do pedido','Senha '+String(ticket).padStart(3,'0')+' · '+service)+
     '<section class="panel">'+cart.map(o=>'<div class="spread"><div><strong>'+o.qty+' × '+products[o.id].name+'</strong><br><small>'+products[o.id].opts[o.opt]+(o.extra?' · Com refrigerante':'')+'</small>'+exclusions(o)+'</div><b>'+money(amount(o))+'</b></div>').join('')+
     '<div class="line spread">Total <b>'+money(total())+'</b></div><div>'+method+' · Registro simulado</div></section>'+
     actions(button('Imprimir resumo','print','primary'),button('Voltar à senha','done'));
 }
 if(screen==='tracking'){
   html=title('Retirada simulada','Acompanhe seu pedido','Senha '+String(ticket).padStart(3,'0'))+
     '<ol class="panel timeline">'+stages.map((stage,i)=>'<li '+(i===statusIndex?'aria-current="step"':'')+'>'+stage+(i===statusIndex?' · Agora':'')+'</li>').join('')+'</ol>'+
     actions(statusIndex<2?button('Simular próxima etapa','advance','primary'):'',button('Ver comprovante','receipt'),button('Voltar à senha','done'));
 }
 if(screen==='menu'){
 html=title('Cardápio','Escolha seu prato','Toque no item para ver as opções.')+'<div class="catalog-layout"><section>'+group('Categorias',categories,categories.indexOf(category),'cat')+'<div class="cards">'+products.map((p,i)=>p.cat===category?`<article class="panel">${p.photo?`<img class="food" alt="${p.name}" src="${p.photo}">`:''}<div><div class="tag">${i===0?'Destaque da casa':p.cat}</div><h2>${p.name}</h2><p>${p.desc}</p><strong>${money(p.price)}</strong></div>${button('Escolher '+p.name,'pick '+i,'primary')}</article>`:'').join('')+'</div><div class="actions">'+button('Ver carrinho ('+cart.reduce((n,o)=>n+o.qty,0)+')','cart')+button('Voltar ao início','leave')+'</div></section>'+bag()+'</div>';
 }
 if(screen==='detail'){
 const p=products[draft.id];html=title('Personalização','Personalize seu pedido','Escolha as opções e a quantidade.')+`<div class="panel"><img class="detail-photo" src="${p.photo}" alt="${p.name}"><div><h2>${p.name}</h2><p>${p.desc}</p></div>${group(p.label,p.opts,draft.opt,'opt')}${ingredientsEditor()}${p.cat==='Pratos'?group('Adicional',['Sem adicional','Refrigerante + R$ 8'],Number(draft.extra),'extra'):''}<div>Quantidade <span class="muted">(máximo de 5)</span></div><div class="row">${button('−','qty -1','','aria-label="Diminuir quantidade" '+(draft.qty===1?'disabled':''))}<strong class="qty">${draft.qty}</strong>${button('+','qty 1','','aria-label="Aumentar quantidade" '+(draft.qty===5?'disabled':''))}</div><div class="spread line">Subtotal <b class="price">${money(amount(draft))}</b></div></div><div class="actions">${button(editing<0?'Adicionar e revisar pedido':'Salvar alterações','save','primary', draft.removed.length===p.ingredients.length?'disabled title="Mantenha pelo menos um ingrediente"':'')}${button('Voltar',editing<0?'menu':'cart')}</div>`;
 }
 if(screen==='cart'){
 html=title('Carrinho e pagamento','Revise seu pedido',cart.length?'Confira os itens antes de seguir para o pagamento.':'Seu carrinho está vazio.');
 if(cart.length)html+=cart.map((o,i)=>`<article class="panel"><div class="spread"><h2>${o.qty} × ${products[o.id].name}</h2><b>${money(amount(o))}</b></div><div>${products[o.id].opts[o.opt]}${o.extra?' · Com refrigerante':''}${exclusions(o)}</div><div class="row">${button('Editar','edit '+i)}${button('Remover','remove '+i)}</div></article>`).join('')+`<div class="panel"><div class="spread">Total do pedido <b class="price">${money(total())}</b></div><span>${service}</span></div>`;
 html+='<div class="actions">'+(cart.length?button('Ir para pagamento','payment','primary'):'')+button('Continuar escolhendo','menu')+(cart.length?button('Cancelar pedido','leave','text'):'')+'</div>';
 }
 if(screen==='error')html=title('Pagamento simulado','Pagamento não concluído','Seu carrinho está salvo. Tente de novo ou escolha outra forma de pagamento.')+'<div class="actions">'+button('Tentar novamente','finish','primary')+button('Trocar forma de pagamento','payment')+'</div>';
 if(screen==='done')html=title('Demonstração concluída','Pedido confirmado','Guarde a senha para retirar no balcão.')+`<div class="panel"><div class="tag">Senha para retirada</div><strong class="ticket">${String(ticket).padStart(3,'0')}</strong><span>Aguarde a chamada da sua senha.</span><span class="muted">Preparo estimado de exemplo: 15 a 25 minutos</span></div><p>${method} · ${money(total())} · Registro simulado</p><div class="actions">${button('Acompanhar preparo','tracking','primary')}${button('Ver comprovante','receipt')}${button('Fazer novo pedido','reset')}</div>`;
 app.innerHTML=html;
}
function act(value){
 const [a,b]=value.split(' '),i=Number(b);
 if(dialog.open)dialog.close();
 switch(a){
 case 'serviceChoice':service=i===1?'Para viagem':'Comer no local';return go('menu');
 case 'service':case 'payment':case 'tracking':case 'receipt':case 'done':return go(a);
 case 'print':window.print();return;
 case 'advance':statusIndex=Math.min(2,statusIndex+1);return go('tracking');
 case 'menu':case 'cart':case 'error':return go(a);
 case 'cat':category=categories[i];break;
 case 'pick':editing=-1;draft={id:i,opt:products[i].label==='Ponto da carne'?1:0,removed:[],extra:false,qty:1};return go('detail');
 case 'edit':editing=i;draft={...cart[i],removed:[...cart[i].removed]};return go('detail');
 case 'ingredient':
   if(draft.removed.includes(i)) draft.removed=draft.removed.filter(n=>n!==i);
   else draft.removed.push(i);
   break;
 case 'opt':draft.opt=i;break;
 case 'extra':draft.extra=Boolean(i);break;
 case 'qty':draft.qty=Math.min(5,Math.max(1,draft.qty+i));break;
 case 'save':if(draft.removed.length===products[draft.id].ingredients.length)return;if(editing<0)cart.push({...draft});else cart[editing]={...draft};return go('cart');
 case 'remove':return modal('Remover este item?',products[cart[i].id].name,button('Manter item','close')+button('Remover','drop '+i,'primary'));
 case 'drop':cart.splice(i,1);return go('cart');
 case 'pay':method=payments[i];break;
 case 'finish':if(!cart.length||!['payment','error'].includes(screen))return;statusIndex=0;ticket++;return go('done');
 case 'leave':if(cart.length)return modal('Cancelar o pedido?','Os itens serão retirados do carrinho.',button('Continuar pedido','close','primary')+button('Cancelar pedido','reset'));
 case 'reset':cart=[];method='Pix';category='Pratos';return go('home');
 case 'close':return;
 }
 render();app.querySelector('[data-action="'+value+'"]:not(:disabled)')?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b)act(b.dataset.action)});
document.getElementById('help').onclick=()=>modal('Precisa de ajuda?','Em um totem do restaurante, peça ajuda à equipe no balcão. Nesta demonstração, seu pedido fica aqui enquanto você consulta esta mensagem.',button('Voltar ao pedido','close','primary'));
render();
