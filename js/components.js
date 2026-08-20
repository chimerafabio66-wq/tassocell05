function whatsappUrl(message='Olá! Vim pelo site da Tasso Cell e gostaria de saber mais sobre os celulares disponíveis.') {
  return `https://wa.me/${TASSO_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

function renderSharedComponents() {
  const header = document.querySelector('[data-component="header"]');
  if (header) header.innerHTML = `<header class="site-header"><div class="container nav"><a class="brand" href="index.html#inicio"><img src="assets/logo/tasso-cell-logo.jpg" alt="Tasso Cell"><span>Tasso Cell</span></a><nav><a href="index.html#catalog">Celulares</a><a href="index.html#ofertas">Ofertas</a><a href="index.html#como-funciona">Como funciona</a><a href="index.html#contato">Contato</a></nav><a class="nav-wa" target="_blank" href="${whatsappUrl()}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884z"/></svg><span>WhatsApp</span></a></div></header>`;
  const footer = document.querySelector('[data-component="footer"]');
  if (footer) footer.innerHTML = `<footer class="footer"><div class="container footer-grid"><div><strong>Tasso Cell</strong><p>Celulares seminovos selecionados.</p></div><div><a href="privacidade.html">Privacidade</a><a href="termos.html">Termos de uso</a></div><div><a target="_blank" href="${TASSO_CONFIG.instagram}">Instagram</a><a target="_blank" href="${whatsappUrl()}">WhatsApp</a></div></div><div class="container copyright">© ${new Date().getFullYear()} Tasso Cell. Todos os direitos reservados.</div></footer>`;
  document.querySelectorAll('[data-wa-general]').forEach(a => a.href = whatsappUrl());
  document.querySelectorAll('[data-tasso-address]').forEach(e => e.textContent = TASSO_CONFIG.address);
  document.querySelectorAll('[data-tasso-hours]').forEach(e => e.textContent = TASSO_CONFIG.hours);
  document.querySelectorAll('[data-tasso-phone]').forEach(e => e.textContent = TASSO_CONFIG.phoneDisplay);
}
