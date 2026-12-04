(()=>{
'use strict';
const lang=document.documentElement.lang.startsWith('en')?'en':document.documentElement.lang.startsWith('es')?'es':'pt';
const copy={pt:{title:'Privacidade e cookies',intro:'Utilizamos recursos essenciais para o site funcionar e guardar sua escolha. Google Fonts e Google Analytics são opcionais e só são carregados com sua autorização. Você pode continuar apenas com o essencial.',policy:'Ler a Política de Privacidade',agree:'Aceitar opcionais',essential:'Somente essenciais',settings:'Preferências',scope:'Ao clicar em “Aceitar opcionais”, você autoriza as fontes externas e as estatísticas de navegação. A autorização do formulário é solicitada separadamente.',preferences:'Suas preferências de privacidade',close:'Fechar preferências',necessaryTitle:'Essenciais',necessaryBody:'Funcionamento, segurança, sessão e registro da sua escolha. Recursos estritamente necessários da infraestrutura não são desativados neste painel.',always:'Sempre ativos',fontsTitle:'Fontes externas · Google Fonts',fontsBody:'Permite carregar a tipografia do site a partir do Google. Esse serviço recebe dados técnicos da conexão, como IP e informações do navegador. Sem autorização, utilizamos fontes do dispositivo.',analyticsTitle:'Estatísticas de navegação · Google Analytics',analyticsBody:'Ajuda a entender como o site é usado, por exemplo, quais páginas recebem visitas. Você pode autorizar esta opção separadamente das fontes.',none:'O site não utiliza cookies de publicidade nem pixels de redes sociais. As métricas técnicas da infraestrutura estão descritas na Política de Privacidade.',retention:'Sua preferência fica neste navegador por até 180 dias. Você pode alterá-la ou retirar a autorização a qualquer momento pelo rodapé.',save:'Salvar preferências',footer:'Preferências de cookies',saved:'Preferências salvas.',temporary:'Escolha aplicada nesta página. O navegador não permitiu guardá-la; o aviso poderá aparecer novamente.',notice:'Aviso de privacidade e cookies'},en:{title:'Privacy and cookies',intro:'We use essential resources to operate the site and remember your choice. Google Fonts and Google Analytics are optional and only load with your permission. You can continue with essentials only.',policy:'Read the Privacy Policy',agree:'Accept optional',essential:'Essentials only',settings:'Preferences',scope:'By choosing “Accept optional”, you allow external fonts and website analytics. Authorization for the contact form is requested separately.',preferences:'Your privacy preferences',close:'Close preferences',necessaryTitle:'Essentials',necessaryBody:'Operation, security, sessions and recording your choice. Strictly necessary infrastructure resources cannot be disabled in this panel.',always:'Always active',fontsTitle:'External fonts · Google Fonts',fontsBody:'Allows the site typography to load from Google. This service receives technical connection data such as IP and browser information. Without permission, we use device fonts.',analyticsTitle:'Website analytics · Google Analytics',analyticsBody:'Helps us understand how the site is used, for example, which pages receive visits. You can allow analytics separately from external fonts.',none:'The website does not use advertising cookies or social media pixels. Infrastructure technical metrics are described in the Privacy Policy.',retention:'Your preference stays in this browser for up to 180 days. You can change it or withdraw permission at any time using the footer.',save:'Save preferences',footer:'Cookie preferences',saved:'Preferences saved.',temporary:'Choice applied on this page. Your browser did not allow it to be saved, so the notice may appear again.',notice:'Privacy and cookie notice'},es:{title:'Privacidad y cookies',intro:'Utilizamos recursos esenciales para el funcionamiento del sitio y para recordar su elección. Google Fonts y Google Analytics son opcionales y solo se cargan con su autorización. Puede continuar solo con lo esencial.',policy:'Leer la Política de Privacidad',agree:'Aceptar opcionales',essential:'Solo esenciales',settings:'Preferencias',scope:'Al elegir “Aceptar opcionales”, autoriza las fuentes externas y las estadísticas de navegación. La autorización del formulario se solicita por separado.',preferences:'Sus preferencias de privacidad',close:'Cerrar preferencias',necessaryTitle:'Esenciales',necessaryBody:'Funcionamiento, seguridad, sesión y registro de su elección. Los recursos estrictamente necesarios de la infraestructura no se desactivan en este panel.',always:'Siempre activos',fontsTitle:'Fuentes externas · Google Fonts',fontsBody:'Permite cargar la tipografía del sitio desde Google. Este servicio recibe datos técnicos de la conexión, como IP e información del navegador. Sin autorización, utilizamos fuentes del dispositivo.',analyticsTitle:'Estadísticas de navegación · Google Analytics',analyticsBody:'Ayuda a entender cómo se utiliza el sitio, por ejemplo, qué páginas reciben visitas. Puede autorizar esta opción por separado de las fuentes externas.',none:'El sitio no utiliza cookies publicitarias ni píxeles de redes sociales. Las métricas técnicas de la infraestructura se describen en la Política de Privacidad.',retention:'Su preferencia permanece en este navegador hasta 180 días. Puede modificarla o retirar la autorización en cualquier momento desde el pie de página.',save:'Guardar preferencias',footer:'Preferencias de cookies',saved:'Preferencias guardadas.',temporary:'Elección aplicada en esta página. El navegador no permitió guardarla; el aviso puede volver a aparecer.',notice:'Aviso de privacidad y cookies'}}[lang];
const key='expert_energy_privacy_v2',legacyKey='expert_energy_privacy_v1';
const version=2,policyVersion='2026-12-04-v1.3',maxAge=180*24*60*60*1000;
const analyticsId='G-HDRJHG0J5G',analyticsDisableKey='ga-disable-'+analyticsId;
let choice=null,legacyFonts=false,returnFocus=null;
let analyticsScript=null,analyticsLoaded=false,analyticsConfigured=false;

function readChoice(raw,expectedVersion,expectedPolicy){
  try{
    const saved=JSON.parse(raw);
    if(saved?.version===expectedVersion&&saved.policyVersion===expectedPolicy&&Number.isFinite(saved.expiresAt)&&saved.expiresAt>Date.now()&&typeof saved.externalFonts==='boolean'&&(expectedVersion===1||typeof saved.analytics==='boolean'))return saved;
  }catch{}
  return null;
}

try{
  choice=readChoice(localStorage.getItem(key),version,policyVersion);
  legacyFonts=readChoice(localStorage.getItem(legacyKey),1,'2026-11-15-v1.1')?.externalFonts===true;
}catch{}

function fontsAllowed(){
  return choice?.externalFonts??legacyFonts;
}

function applyAnalytics(){
  const allowed=choice?.analytics===true;
  window[analyticsDisableKey]=!allowed;

  if(!analyticsScript){
    if(!allowed)return;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{
      analytics_storage:'denied',
      ad_storage:'denied',
      ad_user_data:'denied',
      ad_personalization:'denied'
    });
    window.gtag('js',new Date());

    analyticsScript=document.createElement('script');
    analyticsScript.async=true;
    analyticsScript.src='https://www.googletagmanager.com/gtag/js?id='+analyticsId;
    analyticsScript.addEventListener('load',()=>{
      analyticsLoaded=true;
      applyAnalytics();
    },{once:true});
    analyticsScript.addEventListener('error',()=>{
      analyticsScript.remove();
      analyticsScript=null;
    },{once:true});
    window.gtag('consent','update',{analytics_storage:'granted'});
    document.head.append(analyticsScript);
    return;
  }

  window.gtag('consent','update',{analytics_storage:allowed?'granted':'denied'});
  if(allowed&&analyticsLoaded&&!analyticsConfigured){
    analyticsConfigured=true;
    window.gtag('config',analyticsId,{
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:location.origin+location.pathname
    });
  }
}
const policyURL=(lang==='pt'?'privacy.html':`privacy-${lang}.html`)+'#servicos';
function apply(){const allowed=fontsAllowed();const previous=document.getElementById('authorized-google-fonts');if(allowed&&!previous){const link=document.createElement('link');link.id='authorized-google-fonts';link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Manrope:wght@400;500;600;650;700;750;800&display=swap';document.head.append(link);}else if(!allowed&&previous)previous.remove();document.documentElement.dataset.externalFonts=allowed?'allowed':'blocked';applyAnalytics();}
apply();
const banner=document.createElement('section');banner.className='consent-banner';banner.setAttribute('aria-labelledby','cookie-title');banner.setAttribute('role','region');banner.innerHTML=`<div class="consent-symbol" aria-hidden="true">◈</div><div class="consent-copy"><h2 id="cookie-title">${copy.title}</h2><p>${copy.intro} <a href="${policyURL}" target="_blank" rel="noopener">${copy.policy} ↗</a></p><small>${copy.scope}</small></div><div class="consent-actions"><button type="button" class="consent-action" data-consent="agree">${copy.agree}</button><button type="button" class="consent-action" data-consent="essential">${copy.essential}</button><button type="button" class="consent-settings" data-consent="settings">${copy.settings} ↗</button></div>`;document.body.append(banner);
const dialog=document.createElement('dialog');dialog.className='cookie-dialog';dialog.id='cookie-preferences';dialog.setAttribute('aria-labelledby','cookie-preferences-title');dialog.innerHTML=`<div class="cookie-dialog-heading"><h2 id="cookie-preferences-title">${copy.preferences}</h2><button type="button" class="cookie-close" aria-label="${copy.close}">×</button></div><div class="cookie-category"><div><h3>${copy.necessaryTitle}</h3><span>${copy.always}</span></div><p>${copy.necessaryBody}</p></div><label class="cookie-category cookie-toggle"><div><h3>${copy.fontsTitle}</h3><input type="checkbox" id="cookie-external-fonts" aria-label="${copy.fontsTitle}"></div><p>${copy.fontsBody}</p></label><label class="cookie-category cookie-toggle"><div><h3>${copy.analyticsTitle}</h3><input type="checkbox" id="cookie-analytics" aria-label="${copy.analyticsTitle}"></div><p>${copy.analyticsBody}</p></label><p class="cookie-extra">${copy.none}</p><p class="cookie-extra">${copy.retention}</p><a class="cookie-policy" href="${policyURL}" target="_blank" rel="noopener">${copy.policy} ↗</a><div class="cookie-modal-actions"><button type="button" class="consent-action" id="cookie-save">${copy.save}</button><button type="button" class="consent-action" id="cookie-essential">${copy.essential}</button></div><p class="sr-only" role="status" id="cookie-status"></p>`;document.body.append(dialog);
function layoutNotice(){document.body.classList.toggle('cookie-notice-open',!banner.hidden);document.body.style.setProperty('--cookie-notice-height',banner.hidden?'0px':Math.ceil(banner.getBoundingClientRect().height)+'px');}
function render(){banner.hidden=!!choice||dialog.open;layoutNotice();}
function save(externalFonts,analytics,action){choice={version,policyVersion,essential:true,externalFonts,analytics,action,recordedAt:new Date().toISOString(),expiresAt:Date.now()+maxAge};let persisted=true;try{localStorage.setItem(key,JSON.stringify(choice));}catch{persisted=false;}apply();if(dialog.open)dialog.close();render();const status=document.getElementById('cookie-choice-status')||document.body.appendChild(Object.assign(document.createElement('p'),{id:'cookie-choice-status',className:'sr-only'}));status.setAttribute('role','status');status.textContent=persisted?copy.saved:copy.temporary;}
function openPreferences(){returnFocus=document.activeElement;dialog.querySelector('#cookie-external-fonts').checked=fontsAllowed();dialog.querySelector('#cookie-analytics').checked=choice?.analytics===true;dialog.showModal();document.body.classList.add('cookie-modal-open');render();}
banner.querySelector('[data-consent="agree"]').onclick=()=>save(true,true,'accept_optional');banner.querySelector('[data-consent="essential"]').onclick=()=>save(false,false,'essential_only');banner.querySelector('[data-consent="settings"]').onclick=openPreferences;
dialog.querySelector('.cookie-close').onclick=()=>dialog.close();dialog.querySelector('#cookie-save').onclick=()=>save(dialog.querySelector('#cookie-external-fonts').checked,dialog.querySelector('#cookie-analytics').checked,'custom');dialog.querySelector('#cookie-essential').onclick=()=>save(false,false,'essential_only');dialog.addEventListener('close',()=>{document.body.classList.remove('cookie-modal-open');render();if(returnFocus?.isConnected&&!returnFocus.closest('[hidden]'))returnFocus.focus({preventScroll:true});});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelectorAll('[data-cookie-preferences]').forEach(button=>{button.textContent=copy.footer;button.onclick=openPreferences;});
window.addEventListener('storage',e=>{
  if(e.storageArea!==localStorage)return;
  if(e.key===null){
    choice=null;
    legacyFonts=false;
  }else if(e.key===key){
    choice=readChoice(e.newValue,version,policyVersion);
  }else if(e.key===legacyKey){
    legacyFonts=readChoice(e.newValue,1,'2026-11-15-v1.1')?.externalFonts===true;
  }else return;
  apply();
  render();
});
if('ResizeObserver' in window)new ResizeObserver(layoutNotice).observe(banner);window.addEventListener('resize',layoutNotice);render();
})();
