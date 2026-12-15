const $=id=>document.getElementById(id)
const fmt=n=>n.toLocaleString('ru-RU').replace(/^(\d)(\d{3})$/,'$1 $2')
const rub=n=>fmt(n)+' ₽'
const sections=[
 [['venue','Зал'],['forecast','Явка'],['streams','Потоки'],['finance','Бюджет'],['costs','Сметы'],['control','Расходы'],['calendar','Сроки'],['roles','Команда'],['risks','Риски'],['result','Итог']],
 [['history','История'],['brand','Стиль'],['facts','Arena 2026'],['team','Отделы'],['change','Изменения'],['map','Участники'],['test','Практикум']]
]
const block=(id,heading,poster,controls)=>'<section id="'+id+'"><div class="poster">'+poster+'</div><div class="controls"><h2>'+heading+'</h2>'+controls+'</div></section>'
const buttons=(id,items)=>'<div class="choices" id="'+id+'">'+items.map((v,i)=>'<button aria-pressed="'+(!i)+'">'+v+'</button>').join('')+'</div>'
const group=(id,fn)=>{let set=[...$(id).children];set.forEach((b,i)=>b.onclick=()=>{set.forEach(v=>v.setAttribute('aria-pressed',b===v));fn(i)});set[0].click()}
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'
const meter=(label,ratio,value,light=false)=>'<div class="measure">'+row(label,value)+'<div><i style="transform:scaleX('+Math.min(1,ratio)+');background:var(--'+(light?'sand':'accent')+')"></i></div></div>'
const slide=(id,title,min,max,step,value)=>'<label class="read" for="'+id+'">'+title+'<output id="'+id+'Val" for="'+id+'"></output></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">'
const figure=(n,alt)=>'<button class="figure" aria-label="Увеличить макет"><img src="arena'+n+'.webp" alt="'+alt+'"></button>'
const check=(id,title)=>'<label class="row"><input type="checkbox" id="'+id+'">'+title+'</label>'
const streams=['Think Big','Практика','Стартап','Self-made']
const raci=[["Бюджет и смета","A","I","C","C","I","I","I","R"],["Площадка","A","R","I","C","C","I","I","C"],["Программа и спикеры","A","C","R","C","I","C","C","I"],["Партнёры","A","I","C","R","C","I","C","C"],["Айдентика и носители","A","C","C","C","R","C","C","I"],["Продвижение и регистрация","A","I","C","C","C","R","R","I"],["Волонтёры и проведение","A","R","C","C","I","I","C","I"],["Обратная связь и отчёт","A","C","I","C","I","C","R","R"]]
const roles=['Руководитель','Администраторы','Спикеры','Партнёрства','Дизайн','SMM','PR','Финансы']
const levels=['Исполняет','Утверждает','Консультирует','Получает информацию']
const marks=['R','A','C','I']
$('venue').insertAdjacentHTML('afterend',
 block('forecast','При какой явке зал заполнится?','<span>Зал заполнится при явке</span><strong id="breakpoint"></strong><div id="curve"></div><div class="key2">Оранжевая линия показывает число гостей. Пунктир обозначает вместимость.</div>','<p>Сравните план, опыт июня и свой прогноз при одном числе регистраций. Измените явку, чтобы передвинуть точку на графике.</p>'+slide('rate2','Явка, %',20,90,.5,37.5)+'<div id="compare"></div><button class="next" id="fit">Подобрать вместимость</button><p id="fitted" role="status"></p>')+
 block('streams','В какой зал пойдут гости?','<span>Четыре параллельных потока</span><div id="split"></div><p id="flowNote"></p>','<p>Выберите поток и задайте, какую долю гостей он привлечёт. Остальные три делят оставшихся гостей поровну. Это учебный сценарий.</p>'+buttons('tracks',streams)+slide('share','Доля гостей, %',10,70,1,40)+'<p id="trackDesc"></p>'+figure(16,'Афиша, анонс и бейдж 2027 года')+'<p>Цвет на бейдже помогает найти нужный зал. Нажмите на макеты, чтобы рассмотреть их.</p>'))
$('finance').insertAdjacentHTML('afterend',
 block('costs','На чём можно сэкономить?','<span>Общая стоимость трёх вариантов</span><div id="totals"></div><p id="saving"></p>',buttons('compareCosts',['Без аренды','Пессимистичный','Оптимистичный'])+'<p>Выберите смету, чтобы увидеть крупнейшие статьи. Расходы на аренду одинаковы в двух вариантах с внешней площадкой.</p><div id="major"></div><button id="apply" class="next">Применить эту смету</button>')+
 block('control','Укладываемся в смету?','<span>Индекс выполнения стоимости</span><strong id="cpi"></strong><div id="ev"></div><p id="cpiNote"></p>','<p>Разыграйте ежемесячную проверку. Сколько работ команда уже выполнила и какую часть бюджета потратила?</p>'+slide('done','Выполнили, %',5,100,5,55)+slide('spent','Потратили, %',5,125,5,60)+'<details><summary>Как читать индекс CPI</summary>Делим бюджетную стоимость выполненных работ на фактические расходы. При индексе 1 работа идёт по смете. Если индекс упадёт ниже 0,95, в плане Arena предусмотрен переход на пессимистичный вариант.</details>')+
 block('calendar','Что происходит в этом месяце?','<span>Ноябрь 2026 – июнь 2027</span><div id="gantt"></div>','<p>В календаре отмечены месяцы, на которые приходится хотя бы часть работы. Выберите месяц, чтобы узнать ближайшую задачу.</p>'+buttons('months',['Ноя','Дек','Янв','Фев','Мар','Апр','Май','Июн'])+'<div id="milestone"></div><h3>Проверка готовности</h3><p>Снимите отметку, чтобы увидеть связанный риск.</p>'+check('signed','Договор аренды подписан к 28 февраля')+check('deputy','У каждого отдела есть дублёр')+check('speaker','Спикеры подтвердили участие за 14 дней'))+
 block('roles','Кто ведёт работу?','<span>Матрица ответственности RACI</span><h3 id="roleTitle"></h3><div id="roleInfo"></div>',buttons('mode',['По задаче','По отделу'])+'<label for="job" id="jobLabel">Пакет работ</label><select id="job"></select><p id="guide"></p><details><summary>Зачем четыре роли?</summary>Исполнитель ведёт задачу. Руководитель принимает итоговое решение. Консультант помогает до принятия решения. Остальным сообщают результат. В каждой строке матрицы только один утверждающий.</details>'))
$('risks').querySelector('.controls').insertAdjacentHTML('afterbegin','<h2>Где сосредоточены риски?</h2><p>По вертикали растёт влияние, по горизонтали вероятность. Выберите код на матрице. Подчёркнутые риски требуют проверки в текущем сценарии.</p><div id="matrix">'+[['', '2 5','1'],['4','3 6',''],['','','']].map((line,i)=>'<span>'+['Выс.','Сред.','Низ.'][i]+'</span>'+line.map(s=>'<div>'+(s?s.split(' ').map(n=>'<button data-risk="'+n+'">R'+n+'</button>').join(''):'')+'</div>').join('')).join('')+'<span></span><span>Низкая</span><span>Средняя</span><span>Высокая</span></div>')
$('sim').insertAdjacentHTML('beforeend',block('result','Что изменилось после ваших решений?','<span>Проверка сценария</span><strong id="resultTitle"></strong><div id="report"></div>','<p>Сохраните расчёт, измените параметры, затем сравните два плана. Для демонстрации на другом устройстве скопируйте ссылку.</p><button class="next" id="save">Запомнить расчёт</button><div id="diff" aria-live="polite"></div><button class="next" id="shareLink">Скопировать ссылку</button><p role="status" id="shared"></p><input id="url" readonly hidden aria-label="Ссылка на расчёт"><button class="next" data-page="history">Посмотреть историю клуба</button>'))
let track=0,variant=1,baseline=null,snapshot=null
const metrics=['Гости','Места в запасе','Баланс, ₽','Риски']
const extra=['signed','deputy','speaker']
const nums=['reg','rate','cap','share','done','spent','scenario']
const state=()=>[...nums.map(id=>+$(id).value),track,...extra.map(id=>+$(id).checked),...[...$('partners').querySelectorAll('input')].map(n=>+n.checked)]
function loadState(a){
 if(a.length!==17||a.some(x=>!Number.isFinite(x))||![0,1,2].includes(a[6])||![0,1,2,3].includes(a[7]))return
 nums.forEach((id,i)=>$(id).value=a[i])
 track=a[7];extra.forEach((id,i)=>$(id).checked=!!a[i+8])
 $('partners').querySelectorAll('input').forEach((el,i)=>el.checked=!!a[11+i])
 $('tracks').children[track].click()
}
const jobs=[['Бюджет',0,1],['Площадка',1,3],['Партнёры',2,5],['Спикеры',2,4],['Макеты',2,3],['Регистрация',4,7],['Питчинг',4,6],['Программа',6,7],['Волонтёры',6,7],['Монтаж',7,7],['Отчёт',7,7]]
group('months',i=>{
 $('gantt').innerHTML='<div><span></span>'+['Н','Д','Я','Ф','М','А','М','И'].map((n,j)=>'<b class="'+(i===j?'chosen':'')+'">'+n+'</b>').join('')+'</div>'+jobs.map(([l,a,b])=>'<div><span>'+l+'</span>'+Array.from({length:8},(_,k)=>'<i class="'+(k>=a&&k<=b?'active ':'')+(i===k?'chosen':'')+'"></i>').join('')+'</div>').join('')
 $('milestone').innerHTML='<h3>'+['Ноябрь 2026','Декабрь 2026','Январь 2027','Февраль','Март','Апрель','Май','Июнь'][i]+'</h3><p>'+['Финансовый менеджер собирает три сметы. Сразу разделите фиксированные расходы и те, которые можно сократить.','До 31 декабря подготовьте предложение для партнёров. Запросите цены у нескольких площадок.','Начните переговоры с партнёрами и спикерами. Дизайнеры готовят шаблоны для четырёх потоков.','К 28 февраля нужен договор аренды. От него зависят навигация, сетка залов и расстановка стендов.','К 1 марта проверьте, подтверждена ли половина пакета. Откройте регистрацию и приём заявок на питчинг.','Закрепите договорённости с партнёрами и соберите заявки на конкурс стартапов.','Отберите проекты, проверьте число регистраций за месяц до конференции. Подготовьте навигацию.','За две недели проверьте спикеров. 19 июня запланирован монтаж, 20 июня проходит Arena. Затем соберите отзывы и отчёт.'][i]+'</p>'
})
group('mode',mode=>{
 const list=mode?roles:raci.map(r=>r[0])
 $('job').innerHTML=list.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')
 $('jobLabel').textContent=mode?'Роль в команде':'Пакет работ'
 $('job').onchange=()=>{
 let j=+$('job').value
 showTitle(list[j])
 const data=mode?raci.map(a=>[a[0],a[j+1]]):roles.map((a,k)=>[a,raci[j][k+1]])
 $('roleInfo').innerHTML=marks.map((m,i)=>{let names=data.filter(d=>d[1]===m).map(d=>d[0]);return names.length?'<h4>'+m+' / '+levels[i]+'</h4><p>'+names.join(', ')+'</p>':''}).join('')
 $('guide').textContent=mode?'Посмотрите, где отдел выполняет работу, а где участвует в согласовании.':'Задачу выполняют те, кто отмечен буквой R. Буква A обозначает руководителя проекта.'
 }
 function showTitle(text){$('roleTitle').textContent=text}
 $('job').onchange()
})
function scenarioChart(i){
 variant=i
 const values=estimates.map(a=>a.at(-1)[1])
 $('totals').innerHTML=values.map((n,j)=>meter(['Базовый','Пессимистичный','Оптимистичный'][j],n/values[2],rub(n),i!==j)).join('')
 $('saving').textContent=i===0?'Бесплатный зал для всех гостей ещё нужно найти.': 'Разница двух смет с арендой составляет '+rub(values[2]-values[1])+'.'
 const table=estimates[i],limit=table.findIndex(r=>r[0]==='Итого')
 $('major').innerHTML=table.slice(0,limit).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([name,n])=>meter(name,n/values[i],rub(n))).join('')+row('Резерв',rub(i?table.at(-2)[1]:0))
}
group('compareCosts',scenarioChart)
$('compareCosts').children[1].click()
$('apply').onclick=()=>{$('scenario').value=variant;render();jump('finance')}
function extended(g,rate,reg,cap,cost,balance,warnings){
 $('rate2').value=rate
 for(let id of ['share','rate2','done','spent']){
  const el=$(id);show(id+'Val',fmt(+el.value));el.style.setProperty('--p',(100*(el.value-el.min)/(el.max-el.min))+'%')
 }
 const threshold=100*cap/reg, ymax=Math.max(cap,reg),y=v=>176-150*v/ymax
 show('breakpoint',threshold>100?'Мест хватит':fmt(+threshold.toFixed(1))+' %')
 $('curve').innerHTML='<svg viewBox="0 0 340 212" role="img" aria-label="Прогноз при явке от нуля до ста процентов"><path d="M22 20V176H316" stroke="#d6d2bb" fill="none"/><path d="M22 176L316 '+y(reg)+'" stroke="#ff5c26" stroke-width="3"/><path d="M22 '+y(cap)+'H316" stroke="#d6d2bb" stroke-dasharray="5 4"/><circle r="6" fill="#ff5c26" stroke="#fff" cx="'+(22+rate*2.94)+'" cy="'+y(g)+'"/><text x="24" y="16">'+fmt(g)+' гостей при явке '+fmt(rate)+' %</text><text x="22" y="201">0 %</text><text x="167" y="201" text-anchor="middle">50 %</text><text x="316" y="201" text-anchor="end">100 %</text></svg>'
 $('compare').innerHTML=[['План, 37,5 %',37.5],['Как в 2026 году, 60 %',60],['Ваш расчёт',rate]].map(([label,v])=>row(label,fmt(Math.round(v*reg/100))+' чел.')).join('')
 let primary=Math.round(g*$('share').value/100),other=g-primary,j=0
 $('split').innerHTML=streams.map((s,i)=>{let n=track===i?primary:Math.floor(other/3)+(j++<other%3?1:0);return meter(s,n/g,fmt(n)+' чел.',i!==track)}).join('')
 show('flowNote','Всего '+fmt(g)+' чел. Мест '+fmt(cap)+'. '+(g>cap?'Распределение по потокам не решит проблему переполнения.':'Проверьте вместимость каждого зала отдельно.'))
 show('trackDesc',['Основатели рассказывают, как запускали компании.','Воркшопы и работа с искусственным интеллектом.','Команды представляют стартапы на питчинге.','Спикеры обсуждают лидерство и работу с командой.'][track])
 const a=+$('done').value,b=+$('spent').value,q=a/b
 show('cpi',q.toFixed(2).replace('.',','))
 $('ev').innerHTML=meter('Стоимость работ',a/125,rub(Math.round(cost*a/100)),true)+meter('Фактические расходы',b/125,rub(Math.round(cost*b/100)))
 show('cpiNote',q<.95?$('scenario').value==='2'?'Индекс ниже 0,95. Перейдите на пессимистичную смету.':'Индекс ниже 0,95. Проверьте перерасход по статьям.':q<1?'Есть перерасход, но порог 0,95 ещё не пройден.':q===1?'Расходы соответствуют объёму работы.':'Выполненные работы стоят больше, чем команда потратила.')
 document.querySelectorAll('[data-risk]').forEach(btn=>{let on=warnings[btn.dataset.risk-1];btn.classList.toggle('on',on);btn.setAttribute('aria-label',btn.textContent+(on?', проверить':''))})
 let tally=warnings.filter(Boolean).length
 snapshot=[g,cap-g,balance,tally]
 show('resultTitle',g>=1500&&reg>=4000&&g<=cap&&balance>=0?'План покрыт':'Нужны решения')
 $('report').innerHTML=row('Регистрации',fmt(reg)+' / 4 000')+row('Участники',fmt(g)+' / 1 500')+row(g>cap?'Не хватает мест':'Свободных мест',fmt(Math.abs(cap-g)))+row('Баланс',rub(balance))+row('Риски для проверки',tally+' из 6')+'<p>'+(g!==1500?'При другом числе гостей пересчитайте объёмы закупок. ':'')+(tally?'Откройте отмеченные пункты в матрице рисков.':'Все заданные проверки пройдены. Договоры и цены ещё нужно подтвердить.')+'</p>'
 $('diff').innerHTML=baseline?'<p>Было / сейчас</p>'+metrics.map((n,i)=>row(n,fmt(baseline[i])+' / '+fmt(snapshot[i]))).join(''):''
 $('url').hidden=true;show('shared','')
}
const events=[
 ['Октябрь 2025','Команда пробует канбан','С октября по апрель команда провела 12 спринтов и поставила 97 задач. Доску вели несколько энтузиастов. Обязанности по отделам ещё не распределяли.'],
 ['Весна 2026','Клуб обновляет стиль','За три месяца команда разработала шаблоны и правила для публикаций. По чек-листу редактор проверяет шрифты, цвета и актуальность макета.'],
 ['7 июня 2026','Arena проверяет новый стиль','Клуб оформил в одном стиле больше десяти видов носителей. Семь спикеров выступили на Ломоносова, 9. Зал оказался тесным.'],
 ['Август 2026','Появляются девять отделов','После смены руководства команда описала роли и процессы. При передаче дел организаторы могут использовать эти инструкции.'],
 ['20 июня 2027','План следующей Arena','Организаторы хотят собрать 1 500 участников и открыть четыре потока. Это будет первая крупная проверка новой структуры.']
]
const gallery=[[4,'До изменений','У анонсов разная композиция. Общее у них прежде всего сочетание оранжевого и чёрного.'],[6,'Палитра','Основные цвета задают узнаваемый фон. Акцентные цвета помогают обозначить отдельный поток.'],[7,'Логотип','Сокращённые варианты помогают разместить знак на небольших носителях.'],[8,'Афиши','Карточка спикера и программа повторяют графику общей афиши.'],[9,'Площадка','Бейджи, плакаты и ролл-апы продолжают стиль анонсов.'],[10,'Навигация','Указатели помогают ориентироваться на площадке.'],[16,'План 2027','Цвет связывает поток на афише, в публикации и на бейдже. Это предложение на следующий год.']]
const departments=[['Продукт',4,'Один человек в резерве. По календарю отдел ведёт заявки на питчинг и отбор проектов.'],['Администрирование',4,'Бронирует площадку, оформляет приказы и набирает волонтёров.'],['Соцсети',2,'Ведут каналы клуба и вместе с PR отвечают за продвижение.'],['PR',3,'Помогает с регистрацией, собирает обратную связь.'],['Дизайн',3,'Два человека в резерве. Отдел отвечает за стиль, афиши и навигацию.'],['Спикеры',2,'Собирают программу и готовят замену на случай отказа спикера.'],['Партнёрства',1,'Отдел ведёт переговоры с партнёрами и проверяет объём поддержки.'],['Консалтинг',2,'Входит в структуру клуба. В матрице Arena отдельный пакет этому отделу не назначен.'],['Закрытый клуб',2,'Отдельное направление для студентов и выпускников с бизнесом. Его запуск не входит в проект Arena.']]
const parties=[['ИТМО и партнёры','Высокие влияние и интерес','Университет, генеральный партнёр и основатель клуба участвуют в решениях о деньгах и площадке. Заранее согласуйте смету и даты.'],['Участники','Высокий интерес','Студенты, оргкоманда и волонтёры ждут информацию о залах и программе. Обновляйте расписание и правила входа.'],['Спикеры и подрядчики','Высокое влияние','Подтвердите программу со спикерами. Передайте подрядчикам требования к оборудованию, доступу и монтажу.'],['Медиапартнёры','Ниже влияние и интерес','Передайте анонсы и уточните сроки публикаций. В смете медиапартнёры поддерживают охват без денежного взноса.']]
$('study').innerHTML=block('history','Как менялся клуб','<span id="when"></span><h3 id="eventTitle"></h3><p id="eventDesc"></p>',buttons('dates',['Канбан','Ребрендинг','Arena 2026','Отделы','Arena 2027'])+'<p>Выберите событие. Весной команда обновила стиль, а к перестройке работы приступила уже после июньской конференции.</p><details><summary>Как выявили проблемы?</summary>Авторы сравнили две версии базы знаний, макеты и публикации за сезон 2025/26. Все трое работали в клубе. Отдельный опрос о внутренних процессах не проводили.</details>')+
 block('brand','От афиши до бейджа','<div id="art"></div><p id="artDesc"></p>',buttons('artTabs',gallery.map(r=>r[1]))+'<p>Нажмите на изображение, чтобы рассмотреть детали. Сравните шрифты и расположение даты на старых афишах с материалами конференции.</p>')+
 block('facts','Что показала первая Arena?','<span id="factLabel"></span><strong id="factValue"></strong><div id="factBars"></div>',buttons('factTabs',['Явка','Отзывы','Команда','Партнёры'])+'<p id="factDesc"></p><details><summary>Можно ли измерить эффект дизайна?</summary>Оценка относится ко всей конференции. Чтобы выделить вклад оформления, нужен отдельный опрос или сравнение нескольких вариантов. Макеты подтверждают, что команда смогла воспроизвести новый стиль на разных носителях.</details>')+
 block('team','Чем занимаются девять отделов?','<span>Участие в отделах</span><div id="deptGraph"></div>',buttons('deptTabs',departments.map(r=>r[0]))+'<p id="deptDesc"></p><p>В клубе 19 человек, из них трое в резерве. Некоторые входят сразу в несколько отделов, поэтому числа на графике нельзя складывать для подсчёта людей.</p>')+
 block('change','Как передать опыт новичкам?','<span>Модель Курта Левина</span><h3 id="levTitle"></h3><p id="levDesc"></p>',buttons('levTabs',['Размораживание','Изменение','Замораживание'])+'<div id="levData"></div><p>Опыт первой конференции помогает объяснить, зачем команде правила. Проверить их при большой нагрузке предстоит в 2027 году.</p>')+
 block('map','С кем сверять решения?','<span>Карта заинтересованных сторон</span><h3 id="partyHeading"></h3><p id="partyText"></p>',buttons('parties',parties.map(r=>r[0]))+'<p>Влияние показывает, кто может изменить ход проекта. Интерес отражает, насколько человеку или организации важен результат.</p>')+
 block('test','Какое решение вы примете?','<span id="round"></span><h3 id="question"></h3><p id="explain" aria-live="polite"></p>','<div id="answers"></div><button class="next" id="continue" hidden>Следующий вопрос</button><button class="next" data-page="venue">Перейти к симулятору</button>')
const put=(id,s)=>$(id).textContent=s
group('dates',i=>['when','eventTitle','eventDesc'].forEach((id,k)=>put(id,events[i][k])))
group('artTabs',i=>{$('art').innerHTML=figure(gallery[i][0],gallery[i][1]);put('artDesc',gallery[i][2])})
document.addEventListener('click',e=>{
 let pic=e.target.closest('.figure')
 if(pic){$('large').src=pic.firstElementChild.src;$('large').alt=pic.firstElementChild.alt;$('gallery').showModal()}
 let btn=e.target.closest('[data-page]');if(btn)jump(btn.dataset.page)
})
$('closePic').onclick=()=>$('gallery').close()
group('factTabs',i=>{
 const [s,v,b,d]=[
 ['Пришли на площадку','Более 900',meter('Регистрации',1,'1 500',true)+meter('Участники',.6,'≈60 %'),'Около ста гостей учились в других вузах. В тесном зале было сложно перемещаться и общаться. Для прогноза 2027 года используем округлённую явку.'],
 ['Средняя оценка','4,76 из 5',meter('Оценка по пятибалльной шкале',.952,'4,76',true)+meter('Готовы вернуться или позвать друга',.94,'94 %'),'В плане следующей конференции команда ставит цель удержать оценку на том же уровне. Доля ответивших на опрос в работе не указана.'],
 ['В оргкоманде','18 человек',row('Технические специалисты','2')+row('Волонтёры','около 10'),'К конференции привлекли дополнительных людей. Состав оргкоманды конкретного события и постоянный состав клуба различаются.'],
 ['Бюджет Arena 2026','≈120 000 ₽',meter('Вклад партнёров в 2026 году',120000/1206895,'≈120 000 ₽',true)+meter('Нужно в 2027 году',1,'1 206 895 ₽'),'В 2026 году расходы покрыли партнёры. Теперь даже скромный вариант с арендой требует от них примерно в десять раз больше.']
 ][i];put('factLabel',s);put('factValue',v);$('factBars').innerHTML=b;put('factDesc',d)
})
group('deptTabs',i=>{$('deptGraph').innerHTML=departments.map(([s,n],k)=>meter(s,n/4,n,k!==i)).join('');put('deptDesc',departments[i][2])})
group('levTabs',i=>{put('levTitle',['Заметить проблему','Изменить работу','Закрепить порядок'][i]);put('levDesc',['Поручения терялись в переписке. При смене состава следующая команда заново искала контакты и договорённости.','Обновили шаблоны и закрепили роли. Например, публикацию проверяют по чек-листу, а за материалы отвечает дизайн.','Команда описала подготовку встреч, поиск спикеров и партнёров, набор волонтёров. При передаче задач можно открыть конкретную инструкцию.'][i]);$('levData').innerHTML=row('Отделы','0 → 9')+row('Процессы','1 → 14')+row('Карточки должностей','0 → около 20')})
group('parties',i=>{put('partyHeading',parties[i][1]);put('partyText',parties[i][2])})
const quiz=[
 ['Зал на 1 500 мест, явка 60 %. Сколько регистраций соответствует вместимости?',['1 500','2 500','4 000'],1,'Делим 1 500 на 0,6. После 2 500 регистраций нужен новый прогноз и лист ожидания.'],
 ['На аренду ИТМО одобрил 250 000 ₽. Хватит ли ещё 1,2 млн ₽ от партнёра для пессимистичной сметы?',['Да','Нет'],1,'До 1 456 895 ₽ не хватает 6 895 ₽. И это при условии, что весь вклад можно направить на расходы.'],
 ['До выступления две недели. Спикер не подтвердил участие. Кто ищет замену?',['Отдел по работе со спикерами','Отдел дизайна','Партнёры'],0,'Отдел по работе со спикерами выбирает замену из резерва. Затем команда обновляет программу.'],
 ['Выполнили 45 % работ и потратили половину бюджета. Какой индекс CPI?',['1,11','1,00','0,90'],2,'Делим 45 на 50. Индекс ниже 0,95, поэтому команде пора пересмотреть расходы.'],
 ['Что поможет сохранить опыт после выпуска организатора?',['Ещё один общий чат','Дублёр и инструкция','Обновление палитры'],1,'Это пример закрепления изменений по Левину. Задачу можно передать вместе с описанием процесса.']
]
let step=0,score=0
function ask(){
 const [question,options,correct,why]=quiz[step]
 put('round','Ситуация '+(step+1)+' из '+quiz.length);put('question',question);put('explain','')
 $('answers').innerHTML=options.map(s=>'<button>'+s+'</button>').join('')
 $('continue').hidden=true
 ;[...$('answers').children].forEach((b,i)=>b.onclick=()=>{
  if(i===correct)score++
  for(let x of $('answers').children)x.disabled=true
  $('answers').children[correct].classList.add('correct')
  put('explain',(i===correct?'Верно. ':'Проверим. ')+why)
  $('continue').hidden=false
  put('continue',step===quiz.length-1?'Результат '+score+' из '+quiz.length+'. Начать заново':'Следующая ситуация')
 })
}
$('continue').onclick=()=>{if(++step===quiz.length){step=0;score=0}ask()}
ask()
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
 show('fitted','')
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
 const warnings=[balance<0||partners<1425000,!$('signed').checked||idx===0||cap<1500,left<0||registrations>3000,guests<1500||registrations<2500||rate<37.5,!$('deputy').checked,!$('speaker').checked]
 const count=warnings.filter(Boolean).length
 show('alerts',count+' из 6');extended(guests,rate,registrations,cap,cost,balance,warnings)
 ;[...$('list').children].forEach((e,i)=>e.classList.toggle('flag',warnings[i]))
 $('summary').innerHTML=[['Места',left<0?'Дефицит '+fmt(-left):'Хватает'],['До цели по явке',fmt(Math.max(0,1500-guests))+' чел.'],['Доля пакета',fmt(Math.round(partners/28500))+' %'],['Дефицит средств',rub(Math.max(0,-balance))]].map(([l,v])=>`<div class="row">${l}<b>${v}</b></div>`).join('')+'<p>Проверяем пороги на контрольные даты. Даже если места есть, при 3 000 регистраций стоит уточнить прогноз. Готовность команды и спикеров отметьте в разделе «Сроки».</p>'
}
let route=0
function switchRoute(i){
 route=i
 $('sim').hidden=!!i;$('study').hidden=!i
 ;[0,1].forEach(j=>$('route'+j).setAttribute('aria-pressed',j===i))
 $('rail').innerHTML=sections[i].map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('')
 mark()
}
function jump(id){
 let i=sections.findIndex(list=>list.some(([n])=>n===id))
 if(i<0)return
 if(route!==i)switchRoute(i)
 if(location.hash!=='#'+id)history.replaceState(null,'','#'+id)
 $(id).scrollIntoView({block:'start'})
 mark()
}
function mark(){
 let selected=0
 sections[route].forEach(([id],i)=>{if($(id).getBoundingClientRect().top<innerHeight*.34)selected=i})
 const rail=$('rail'),el=rail.children[selected]
 if(!el||el.hasAttribute('aria-current'))return
 rail.querySelector('[aria-current]')?.removeAttribute('aria-current')
 el.setAttribute('aria-current','location')
 rail.scrollLeft=el.offsetLeft-(rail.clientWidth-el.offsetWidth)/2
}
let ticking=false
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{mark();ticking=false})}},{passive:true})
for(let i of [0,1])$('route'+i).onclick=()=>{history.replaceState(null,'','#'+sections[i][0][0]);switchRoute(i);window.scrollTo(0,0)}
addEventListener('hashchange',()=>jump(location.hash.slice(1)))
$('rail').onclick=e=>{if(e.target.hash){e.preventDefault();history.replaceState(null,'',e.target.hash);jump(e.target.hash.slice(1))}}
$('fit').onclick=()=>{
 let g=Math.round($('reg').value*$('rate').value/100)
 $('cap').value=Math.ceil(Math.max(1500,g)/50)*50;render()
 show('fitted',g>3500?'Выбрано 3 500 мест. Прогноз выше предела симулятора. Снизьте лимит регистраций.':'Подобрали зал на '+fmt(+$('cap').value)+' мест с учётом цели в 1 500 гостей.')
}
$('rate2').oninput=()=>$('rate').value=$('rate2').value
$('save').onclick=()=>{baseline=[...snapshot];render();put('save','Обновить сохранённый расчёт')}
$('shareLink').onclick=async()=>{
 let url='https://projmanag.vercel.app/?plan='+state().join(',')+'#result'
 $('url').value=url;$('url').hidden=false
 try{await navigator.clipboard.writeText(url);show('shared','Ссылка скопирована.')}catch{show('shared','Выделите и скопируйте ссылку.');$('url').select()}
}
document.querySelectorAll('[data-risk]').forEach(b=>b.onclick=()=>{let d=$('list').children[b.dataset.risk-1];d.open=true;d.scrollIntoView({block:'center'})})
$('last').onclick=()=>{$('rate').value=60;render()}
$('plan').onclick=()=>{params.forEach(([id,,,,,value])=>$(id).value=value);render()}
extra.forEach(id=>$(id).checked=true)
group('tracks',i=>{track=i;render()})
const initial=state()
$('reset').onclick=()=>{
 baseline=null;put('save','Запомнить расчёт');step=score=0;ask()
 document.querySelectorAll('details').forEach(el=>el.open=false)
 for(const id of ['months','mode','dates','artTabs','factTabs','deptTabs','levTabs','parties'])$(id).children[0].click()
 $('compareCosts').children[1].click()
 history.replaceState(null,'',location.pathname)
 loadState(initial);switchRoute(0);window.scrollTo(0,0)
}
document.addEventListener('input',e=>{if(e.target.id!=='job')render()})
switchRoute(0);render()
$('toc').onclick=()=>$('contents').showModal()
$('tocClose').onclick=()=>$('contents').close()
$('contentsList').innerHTML=sections.map((list,i)=>'<h3>'+['Собрать Arena','Как менялся клуб'][i]+'</h3>'+list.map(([id,title])=>'<button data-page="'+id+'">'+title+'</button>').join('')).join('')
$('contentsList').onclick=()=>$('contents').close()
const shared=new URLSearchParams(location.search).get('plan')
if(shared)loadState(shared.split(',').map(Number))
if(location.hash)requestAnimationFrame(()=>jump(location.hash.slice(1)))
