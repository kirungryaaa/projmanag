const $=id=>document.getElementById(id)
const fmt=n=>n.toLocaleString('ru-RU').replace(/(?<=\d)(?=\d{3}$)/,'\u00a0').replaceAll('\u00a0\u00a0','\u00a0')
const rub=n=>fmt(n)+' ₽'
const tabs=[...document.querySelectorAll('nav button')]
function page(i){
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 document.querySelectorAll('section').forEach((s,j)=>s.hidden=j!==i)
 window.scrollTo(0,0)
 tabs[i].focus({preventScroll:true})
}
tabs.forEach((b,i)=>b.onclick=()=>page(i))
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>page(+b.dataset.page))
const params=[['reg','Регистрации',1000,6000,100,4000],['rate','Доля пришедших',20,90,.5,37.5],['cap','Мест в зале',500,3500,50,1500]]
$('ranges').innerHTML=params.map(([id,title,min,max,step,value])=>`<label for="${id}" class="read">${title}<output id="${id}Val" for="${id}"></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">`).join('')
const sponsors=[['Генеральный партнёр',1200000],['Питчинг',450000],['Практический поток',150000],['Партнёрская зона',400000],['Питание',400000],['Застройка',250000]]
$('partners').innerHTML=sponsors.map(([title,sum],i)=>`<label class="row"><input type="checkbox" value="${sum}" ${i===0?'checked':''}>${title}<b>${rub(sum)}</b></label>`).join('')
const rows=[
 ['Партнёры не покроют расходы','К 1 марта нужно подтвердить хотя бы половину партнёрского пакета. Если денег мало, пересмотрите расходы на декор, сувениры и питание.','Отдел партнёрств и финансовый менеджер'],
 ['Площадка не подойдёт','Проверьте договор к 28 февраля. Держите в запасе ещё две площадки. Часть программы можно перенести в корпуса ИТМО.','Отдел администрирования'],
 ['Зал может переполниться','За месяц до события проверьте, не превысили ли регистрации 3 000. Сверьте явку с вместимостью, ограничьте запись и откройте лист ожидания.','PR и администраторы'],
 ['Гостей может оказаться мало','Если за месяц до события меньше 2 500 регистраций, попросите спикеров поддержать анонс. Напомните о встрече за неделю и за день.','SMM и PR'],
 ['Организатор выбывает','Если руководитель отдела недоступен больше двух недель, передайте задачи дублёру по чек-листу.','Руководитель проекта'],
 ['Спикер отменяет участие','За 14 дней проверьте подтверждения, пригласите замену из резерва и обновите программу.','Отдел по работе со спикерами']
]
$('list').innerHTML=rows.map(([title,action,owner])=>`<details><summary>${title}</summary><p>${action}</p><p><b>${owner}</b></p></details>`).join('')
// Fan-shaped seating blocks share a stage. Fill inner rows first.
let seats='<path d="M123 4H237V25H123Z" fill="#d6d2bb"/><text x="180" y="19" text-anchor="middle" style="fill:#080807;font-size:12px;font-weight:700">СЦЕНА</text>'
for(let row=0;row<12;row++){
 let radius=53+row*11.7, per=4+row
 for(let zone=0;zone<4;zone++)for(let j=0;j<per;j++){
  let angle=-1.23+zone*.63+.57*(j+.5)/per
  seats+='<circle cx="'+(180+radius*Math.sin(angle))+'" cy="'+(6+radius*Math.cos(angle))+'" r="'+Math.min(3.35,radius*.195/per)+'" stroke-width=".85"/>'
 }
}
$('hall').innerHTML=seats
const dots=[...$('hall').querySelectorAll('circle')]
const show=(id,v)=>$(id).textContent=v
function render(){
 const [registrations,rate,cap]=params.map(([id])=>{
  let el=$(id),n=+el.value
  el.style.setProperty('--p',(100*(n-el.min)/(el.max-el.min))+'%')
  show(id+'Val',fmt(n)+(id==='rate'?' %':''))
  el.setAttribute('aria-valuetext',$(id+'Val').textContent)
  return n
 })
 const guests=Math.round(registrations*rate/100),left=cap-guests
 show('guests',fmt(guests));show('gapname',left<0?'Не хватает мест':'Свободных мест');show('gap',fmt(Math.abs(left)))
 $('plan').setAttribute('aria-pressed',registrations===4000&&rate===37.5&&cap===1500)
 $('last').setAttribute('aria-pressed',rate===60)
 dots.forEach((d,i)=>{
  const seat=(i+.5)/dots.length*Math.max(guests,cap)
  let col=seat>cap?'#ff5c26':'#d6d2bb'
  d.setAttribute('fill',seat>guests?'none':col);d.setAttribute('stroke',col)
 })
 let advice=left<0?'Нужен зал на '+fmt(guests)+' мест. При такой явке текущий зал рассчитан примерно на '+fmt(Math.floor(cap*100/rate))+' регистраций.':guests<1500?'До цели не хватает '+fmt(1500-guests)+' чел. При такой явке нужно собрать не меньше '+fmt(Math.ceil(150000/rate))+' регистраций.':left===0?'Все места заняты. Откройте лист ожидания на случай новых заявок.':'Цель по явке выполнена. Всем хватает мест.'
 if(cap<1500)advice+=' Для цели в 1 500 гостей зал слишком мал.'
 show('advice',advice)
 const idx=+$('scenario').value,table=estimates[idx],cost=table.at(-1)[1]
 const partners=[...document.querySelectorAll('#partners input:checked')].reduce((v,b)=>v+Number(b.value),0)
 const income=partners+(idx?250000:0),balance=income-cost
 show('scope',['Внешнюю аренду и целевые 250 000 ₽ здесь не учитываем. Нужна бесплатная площадка.','Два дня аренды, призовой фонд 100 000 ₽ и резерв 10 %.','Два дня аренды, призовой фонд 300 000 ₽ и резерв 10 %.'][idx])
 show('balanceLabel',balance<0?'Не хватает по смете':balance>0?'Остаток по смете':'Смета покрыта')
 show('balance',rub(Math.abs(balance)));show('income',rub(income));show('cost',rub(cost))
 for(const [id,sum] of [["expense",cost],["funds",income]]){ const bar=$(id);bar.setAttribute("width",340);bar.style.transform="scaleX("+sum/Math.max(income,cost)+")" }
 document.querySelector("#finance .controls").dataset.balance=$("balanceLabel").textContent+" "+rub(Math.abs(balance))
 show('ratio',rub(Math.round(cost/guests))+' на гостя при прогнозе '+fmt(guests)+' чел. Смета рассчитана на 1 500 гостей.')
 $('items').innerHTML=table.map(([name,val])=>`<div class="row">${name}<b>${rub(val)}</b></div>`).join('')
 const warnings=[balance<0||partners<1425000,idx===0||cap<1500,left<0||registrations>3000,guests<1500||registrations<2500||rate<37.5,false,false]
 const count=warnings.filter(Boolean).length
 show('alerts',count+' из 6');show('badge',count?'('+count+')':'')
 ;[...$('list').children].forEach((e,i)=>e.classList.toggle('flag',warnings[i]))
 $('summary').innerHTML=[['Места',left<0?'Дефицит '+fmt(-left):'Хватает'],['До цели по явке',fmt(Math.max(0,1500-guests))+' чел.'],['Доля пакета',fmt(Math.round(partners/28500))+' %'],['Дефицит средств',rub(Math.max(0,-balance))]].map(([l,v])=>`<div class="row">${l}<b>${v}</b></div>`).join('')+'<p>Проверяем пороги на контрольные даты. Даже если места есть, при 3 000 регистраций стоит уточнить прогноз. Команду и спикеров проверьте отдельно.</p>'
}
$('last').onclick=()=>{$('rate').value=60;render()}
$('plan').onclick=()=>{params.forEach(([id,,,,,value])=>$(id).value=value);render()}
$('reset').onclick=()=>{
 $('scenario').selectedIndex=0
 document.querySelectorAll('#partners input').forEach((el,i)=>el.checked=i===0)
 document.querySelectorAll('details').forEach(el=>el.open=false)
 $('plan').click();page(0)
}
document.addEventListener('input',render)
render()
