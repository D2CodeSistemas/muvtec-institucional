(() => {
  // Eventos locais de intenção, sem dados do formulário ou envio ao Google na prévia.
  function track(action, topic = 'geral') {
    window.dataLayer ||= [];
    window.dataLayer.push({event:'contato_muvtec',acao:action,solucao:topic});
  }
  const form = document.querySelector('#pedido');
  const subject = document.querySelector('#assunto');
  let scheduling = false;
  function choose(topic, schedule) {
    if (!subject) return;
    const opt = Array.from(subject.options).find(o => o.dataset.topic === topic);
    if (!opt) return;
    subject.value = opt.value;
    scheduling = schedule && topic === 'muvconecta';
    document.querySelector('#request-hint').hidden = !scheduling;
  }
  const url = new URL(location.href);
  if (form) {
    if (form.dataset.agendar) choose(form.dataset.agendar, true);
    else choose(url.searchParams.get('assunto'),url.searchParams.has('agendar'));
    if(url.searchParams.has('assunto')) history.replaceState(null,'',url.pathname+url.hash);
    subject.addEventListener('change', () => {
      scheduling = false;
      document.querySelector('#request-hint').hidden = true;
    });
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.dataset.topic) {
      const schedule = link.classList.contains('schedule');
      track(schedule?'agendamento':'formulario',link.dataset.topic);
      choose(link.dataset.topic, schedule);
    } else if (link.hostname === 'wa.me') track('whatsapp_direto');
    else if (link.protocol==='tel:') track('telefone');
    else if (link.protocol==='mailto:') track('email');
  });
  const wa = text => 'https://wa.me/5511997468782?text='+encodeURIComponent(text);
  const shortcut = document.querySelector('.zap');
  if (shortcut) shortcut.href = wa('Olá! Vim pelo site da MuvTec e gostaria de falar sobre pallets.');
  if (!form) return;
  form.querySelectorAll('button[type=submit]').forEach(button => button.disabled = false);
  const phone = document.getElementById('telefone');
  function validatePhone() {
    const digits = phone.value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/,'');
    phone.setCustomValidity(!phone.value || (/^\+?[0-9 ()-]+$/.test(phone.value) && /^[1-9]\d{9,10}$/.test(digits)) ? '' : 'Informe o telefone com DDD, por exemplo (11) 99999-9999.');
  }
  phone.addEventListener('input', validatePhone);
  form.addEventListener('focusin', () => track('inicio_formulario',form.dataset.agendar || 'geral'),{once:true});
  const submit = form.querySelector('[type=submit]');
  const status = document.getElementById('envio');
  const links = document.getElementById('alternativas');
  const original = submit.textContent;
  const val = id => document.getElementById(id).value.trim();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    validatePhone();
    if (submit.disabled || !form.reportValidity()) return;
    const topic = subject.selectedOptions[0].dataset.topic || 'outro';
    const body = {
      pagina:form.dataset.agendar ? 'muvconecta' : 'institucional',
      nome:val('nome'), empresa:val('empresa'), email:val('email'),
      telefone:val('telefone'), rota:val('rota'), website:val('website'),
      assunto:topic, agendar:scheduling
    };
    submit.disabled = true;
    submit.textContent = 'Enviando…';
    status.textContent = '';
    links.hidden = true;
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),45000);
    try {
      const result = await fetch('https://muvtec-crm-previa-816840f.azurewebsites.net/contato',{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),
        signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'
      });
      if (![200,201].includes(result.status)) throw Error(String(result.status));
      status.textContent = 'Solicitação registrada! A equipe da MuvTec entrará em contato. Se quiser conversar agora, use o WhatsApp.';
      for(const child of form.children) if(child!==status && child!==links) child.hidden=true;
      form.reset();
      track('contato_registrado',topic);
    } catch(error) {
      status.textContent = error.message==='400' ? 'Confira os dados preenchidos, incluindo o DDD, e tente de novo.' :
        'Não foi possível confirmar o envio. Seus dados continuam no formulário. Tente novamente em instantes ou fale com a equipe abaixo.';
      submit.disabled = false;
      submit.textContent = original;
    } finally {
      clearTimeout(timer);
      links.hidden = false;
      status.focus();
    }
  });
})();
