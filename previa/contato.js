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
  form.addEventListener('submit', e => {
    e.preventDefault();
    validatePhone();
    if (!form.reportValidity()) return;
    const val = id => document.getElementById(id).value.trim();
    const topic = subject.selectedOptions[0].dataset.topic;
    const message = [
      'Olá, sou '+val('nome')+', da empresa '+val('empresa')+'.',
      'E-mail: '+val('email'), 'Telefone/WhatsApp: '+val('telefone'),
      scheduling && topic==='muvconecta' ? 'Gostaria de agendar uma apresentação do MuvConecta. Quais horários vocês têm disponíveis?' : 'Vim pelo site da MuvTec. Meu interesse é '+val('assunto')+'.',
      val('rota') && 'Operação: '+val('rota')
    ].filter(Boolean).join('\n');
    if(e.submitter?.value==='email'){
      track('abrir_email',topic);
      location.assign('mailto:contato@muvtec.com.br?subject='+encodeURIComponent(scheduling?'Apresentação do MuvConecta':'Contato comercial | '+val('assunto'))+'&body='+encodeURIComponent(message));
      return;
    }
    track('abrir_whatsapp',topic);
    location.assign(wa(message));
  });
})();
