(function(){
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
  const money=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const normalize=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

  function findProducts(text){
    const q=normalize(text);
    return (window.PRODUCTS||[]).filter(p=>normalize(`${p.brand} ${p.model}`).split(' ').some(w=>w.length>2&&q.includes(w)));
  }
  function answer(raw){
    const q=normalize(raw);
    const products=window.PRODUCTS||[];
    if(!q.trim()) return 'Pode me dizer o que você procura? Posso ajudar com preços, modelos, armazenamento, bateria, ofertas, compra e WhatsApp.';
    if(/^(oi|ola|opa|e ai|bom dia|boa tarde|boa noite|hello)/.test(q)) return 'Olá! 👋 Sou o assistente da Tasso Cell. Posso te ajudar a encontrar um celular, comparar modelos, consultar preços ou falar com a loja pelo WhatsApp.';
    if(/(garantia|garantias)/.test(q)) return 'Os aparelhos anunciados pela Tasso Cell são seminovos e não possuem garantia. As condições de cada aparelho ficam descritas no anúncio.';
    if(/(whatsapp|zap|atendente|vendedor|falar com alguem|humano)/.test(q)) return `<a class="chat-link" target="_blank" href="${whatsappUrl('Olá! Vim pelo chatbot do site da Tasso Cell e gostaria de atendimento.')}" >💬 Falar com a Tasso Cell pelo WhatsApp</a>`;
    if(/(endereco|onde fica|localizacao|local)/.test(q)) return `A Tasso Cell fica em <strong>${esc(TASSO_CONFIG.address)}</strong>. Para confirmar atendimento e localização, posso te encaminhar para o WhatsApp.`;
    if(/(horario|abre|fecha|atendimento)/.test(q)) return `O atendimento informado no site é: <strong>${esc(TASSO_CONFIG.hours)}</strong>.`;
    if(/(instagram|insta)/.test(q)) return `<a class="chat-link" target="_blank" href="${esc(TASSO_CONFIG.instagram)}">📸 Abrir Instagram da Tasso Cell</a>`;
    if(/(oferta|ofertas|promocao|promocoes)/.test(q)) {
      const offers=products.slice(1,3); return offers.length ? `No momento, as ofertas cadastradas são:<br>${offers.map(p=>`📱 <strong>${esc(p.model)}</strong> — ${money(p.price)}`).join('<br>')}<br><br>Quer saber mais sobre algum deles?` : 'Não há ofertas cadastradas no momento.';
    }
    if(/(mais barato|barato|menor preco)/.test(q)) {
      const p=[...products].sort((a,b)=>a.price-b.price)[0]; return p?`O aparelho de menor preço cadastrado é o <strong>${esc(p.model)}</strong>, por <strong>${money(p.price)}</strong>.`:'Não há aparelhos cadastrados.';
    }
    if(/(mais caro|maior preco)/.test(q)) {
      const p=[...products].sort((a,b)=>b.price-a.price)[0]; return p?`O aparelho de maior preço cadastrado é o <strong>${esc(p.model)}</strong>, por <strong>${money(p.price)}</strong>.`:'Não há aparelhos cadastrados.';
    }
    const budget=q.match(/(?:ate|até|abaixo de|menos de)\s*r?\$?\s*([0-9.]+(?:,[0-9]+)?)/);
    if(budget){ const max=Number(budget[1].replace(/\./g,'').replace(',','.')); const list=products.filter(p=>p.price<=max).sort((a,b)=>a.price-b.price); return list.length?`Encontrei ${list.length} aparelho(s) até ${money(max)}:<br>${list.map(p=>`📱 <strong>${esc(p.model)}</strong> — ${money(p.price)}`).join('<br>')}`:`Não encontrei aparelho cadastrado até ${money(max)}. Se quiser, posso te mostrar as opções mais próximas desse valor.`; }
    const found=findProducts(raw);
    if(found.length){
      return found.map(p=>`📱 <strong>${esc(p.model)}</strong><br>• ${esc(p.storage)} • ${esc(p.condition)}<br>• ${money(p.price)}<br>• ${esc(p.battery)}`).join('<br><br>');
    }
    if(/(iphone|apple)/.test(q)) return listBrand('iPhone');
    if(/(samsung|galaxy)/.test(q)) return listBrand('Samsung');
    if(/(motorola|moto)/.test(q)) return listBrand('Motorola');
    if(/(xiaomi|redmi|poco)/.test(q)) return listBrand('Xiaomi');
    if(/(bateria|bateria boa|saude)/.test(q)) return 'Posso te mostrar a informação de bateria cadastrada em cada aparelho. Diga o modelo, por exemplo: “bateria do iPhone 11”.';
    if(/(preco|precos|valor|quanto custa|quanto ta|quanto esta)/.test(q)) return 'Claro! Me diga o modelo que você quer consultar, por exemplo: “preço do iPhone 11”.';
    if(/(comprar|compra|quero|reservar|fechar negocio)/.test(q)) return 'Ótimo! Escolha um aparelho no catálogo e, quando quiser negociar, posso te encaminhar direto para o WhatsApp da Tasso Cell.';
    if(/(catalogo|celulares|aparelhos|modelos|opcoes)/.test(q)) return products.length?`Hoje há ${products.length} aparelhos cadastrados no catálogo:<br>${products.map(p=>`📱 ${esc(p.model)} — ${money(p.price)}`).join('<br>')}`:'O catálogo está sem aparelhos cadastrados no momento.';
    return 'Posso ajudar com: <strong>preço, modelos, ofertas, bateria, armazenamento, garantia, localização, Instagram ou WhatsApp</strong>. Tente perguntar, por exemplo: “Qual o celular mais barato?”';
    function listBrand(brand){ const list=products.filter(p=>p.brand===brand); return list.length?`Encontrei estes ${esc(brand)} no catálogo:<br>${list.map(p=>`📱 <strong>${esc(p.model)}</strong> — ${money(p.price)}`).join('<br>')}`:`No momento não há ${esc(brand)} cadastrado no catálogo.`; }
  }
  function whatsappUrl(message){ return `https://wa.me/${TASSO_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`; }
  function init(){
    if(document.querySelector('.tasso-chat')) return;
    const root=document.createElement('div'); root.className='tasso-chat';
    root.innerHTML=`<button class="chat-fab" aria-label="Abrir assistente" title="Assistente Tasso Cell"><span class="chat-fab-icon">💬</span><span class="chat-fab-dot"></span></button><section class="chat-window" aria-label="Assistente Tasso Cell"><div class="chat-head"><div><strong>Assistente Tasso Cell</strong><small>Online • respostas automáticas</small></div><button class="chat-close" aria-label="Fechar">×</button></div><div class="chat-messages"></div><div class="chat-quick"><button>Celulares disponíveis</button><button>Mais barato</button><button>Ofertas</button><button>WhatsApp</button></div><form class="chat-form"><input autocomplete="off" placeholder="Digite sua pergunta..." aria-label="Mensagem"><button aria-label="Enviar">➤</button></form></section>`;
    document.body.appendChild(root);
    const fab=root.querySelector('.chat-fab'), win=root.querySelector('.chat-window'), close=root.querySelector('.chat-close'), msgs=root.querySelector('.chat-messages'), form=root.querySelector('.chat-form'), input=form.querySelector('input');
    const add=(html,who='bot')=>{const d=document.createElement('div');d.className=`chat-msg ${who}`;d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;};
    const open=()=>{win.classList.add('open');fab.classList.add('active');input.focus();if(!msgs.children.length)add('Olá! 👋 Sou o assistente da <strong>Tasso Cell</strong>. O que você gostaria de saber?');};
    fab.onclick=open; close.onclick=()=>{win.classList.remove('open');fab.classList.remove('active');};
    const send=text=>{if(!text.trim())return;add(esc(text),'user');setTimeout(()=>add(answer(text),'bot'),180);};
    form.onsubmit=e=>{e.preventDefault();const t=input.value;input.value='';send(t);};
    root.querySelectorAll('.chat-quick button').forEach(b=>b.onclick=()=>send(b.textContent));
  }
  document.addEventListener('DOMContentLoaded',init);
})();
