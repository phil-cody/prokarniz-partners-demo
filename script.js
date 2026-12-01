'use strict';
const products={
 cornice:{kicker:'ДЛЯ ШТОР И ТЮЛЯ',title:'Карниз как часть интерьера',description:'Обсудим оформление окна, способ крепления и конфигурацию карниза. Технические параметры и доступные исполнения подберём по вашему запросу.',interest:'Карнизы'},
 automatic:{kicker:'ДВИЖЕНИЕ И КОМФОРТ',title:'Автоматика под задачу проекта',description:'Для выбора автоматического карниза важно учесть размеры, вес штор, расположение питания и способ управления. Доступные варианты и совместимость уточним при обсуждении.',interest:'Автоматические карнизы'},
 roller:{kicker:'ЛАКОНИЧНАЯ ГЕОМЕТРИЯ',title:'Свет в нужной пропорции',description:'Обсудим размер окна, требуемое затемнение и место установки. Материал, цвет и конструкцию рулонной шторы согласуем по задаче вашего объекта.',interest:'Рулонные шторы'},
 blinds:{kicker:'РИТМ И СВЕТ',title:'Приватность без лишних деталей',description:'Подберём направление для обсуждения жалюзи: конфигурация окна, назначение помещения, управление светом и общий стиль. Доступные материалы и исполнения уточним отдельно.',interest:'Жалюзи'}
};
const partners={
 design:{title:'Вписать оконную систему\nв вашу идею',description:'Обсудим решения под планировку, оформление окна и сценарии освещения. Отправьте задачу — определим, какие данные нужны для подбора.',points:['Конфигурация окна и способ крепления','Визуальная концепция и материалы','Вопросы для согласования с монтажниками'],role:'Дизайнер / архитектор',button:'Обсудить проект'},
 salon:{title:'Дополнить предложение\nвашего салона',description:'Расскажите об ассортименте и клиентах салона. Обсудим подходящие категории продукции и возможный формат работы с «Прокарниз».',points:['Категории продукции под ваш ассортимент','Материалы для презентации клиентам','Коммерческие условия и порядок заказа'],role:'Салон штор',button:'Обсудить сотрудничество'},
 install:{title:'Начать с технической\nстороны проекта',description:'Обсудим конфигурацию объекта, требования к установке и параметры системы. Договоримся, какие чертежи и характеристики нужны до начала работ.',points:['Размеры, крепление и монтажные ограничения','Питание и управление для автоматики','Технические вопросы по выбранной системе'],role:'Монтажная компания',button:'Обсудить задачу'}
};
const form=document.querySelector('#partner-form');
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
window.matchMedia('(min-width: 651px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
let chosenRole='Дизайнер / архитектор';
document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{
 const item=products[button.dataset.product];
 document.querySelectorAll('[data-product]').forEach(el=>{el.classList.toggle('active',el===button);el.setAttribute('aria-pressed',String(el===button));});
 document.querySelector('#product-kicker').textContent=item.kicker;
 document.querySelector('#product-title').textContent=item.title;
 document.querySelector('#product-description').textContent=item.description;
 document.querySelector('#product-request').dataset.interest=item.interest;
}));
document.querySelector('#product-request').addEventListener('click',event=>{form.elements.interest.value=event.currentTarget.dataset.interest;});
document.querySelectorAll('[data-partner]').forEach(button=>button.addEventListener('click',()=>{
 const item=partners[button.dataset.partner];chosenRole=item.role;
 document.querySelectorAll('[data-partner]').forEach(el=>{el.classList.toggle('active',el===button);el.setAttribute('aria-pressed',String(el===button));});
 const heading=document.querySelector('#partner-title');heading.replaceChildren();
 item.title.split('\n').forEach((line,index)=>{if(index)heading.append(document.createElement('br'));heading.append(document.createTextNode(line));});
 document.querySelector('#partner-description').textContent=item.description;
 const list=document.querySelector('#partner-points');list.replaceChildren(...item.points.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 document.querySelector('#partner-request').textContent=item.button;
}));
document.querySelector('#partner-request').addEventListener('click',()=>{form.elements.role.value=chosenRole;});
const dialog=document.querySelector('#feedback-dialog');
const title=document.querySelector('#dialog-title');
const dialogText=document.querySelector('#dialog-text');
let previousFocus=null;
function showDialog(heading,text,symbol){previousFocus=document.activeElement;title.textContent=heading;dialogText.textContent=text;document.querySelector('.dialog-symbol').textContent=symbol;dialog.showModal();document.querySelector('.dialog-done').focus();}
function closeDialog(){dialog.close();if(previousFocus)previousFocus.focus();}
document.querySelectorAll('.dialog-close,.dialog-done').forEach(button=>button.addEventListener('click',closeDialog));
dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)closeDialog();}});
dialog.addEventListener('cancel',()=>{if(previousFocus)previousFocus.focus();});
function showPolicy(){showDialog('О данных в прототипе','Эта страница показывает дизайн и сценарий формы. Введённые данные не отправляются, не сохраняются и не передаются третьим лицам. Для рабочего сайта перед запуском будут размещены согласованные политика обработки персональных данных, согласие и реквизиты оператора.','⌑');}
document.querySelectorAll('#policy-open,#footer-policy').forEach(button=>button.addEventListener('click',showPolicy));
const error=document.querySelector('#form-error');
function clearErrors(){form.querySelectorAll('[aria-invalid]').forEach(el=>{el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');});error.hidden=true;}
function invalid(field,message){error.textContent=message;error.hidden=false;field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','form-error');field.focus();}
form.addEventListener('input',clearErrors);
form.addEventListener('change',clearErrors);
form.addEventListener('submit',event=>{
 event.preventDefault();clearErrors();
 const name=form.elements.name;const phone=form.elements.phone;const role=form.elements.role;const consent=form.elements.consent;
 if(name.value.trim().length<2){invalid(name,'Укажите имя: минимум два символа.');return;}
 const digits=phone.value.replace(/\D/g,'');
 if(!/^[+\d\s().\-]+$/.test(phone.value)||digits.length<10||digits.length>15){invalid(phone,'Укажите телефон: от 10 до 15 цифр с кодом страны.');return;}
 if(!role.value){invalid(role,'Выберите ваше направление.');return;}
 if(!consent.checked){invalid(consent,'Подтвердите согласие с условиями обработки данных.');return;}
 showDialog('Форма проверена','Все обязательные поля заполнены корректно. Это прототип: заявка не отправлена, данные не сохраняются и не передаются компании.','✓');
});
