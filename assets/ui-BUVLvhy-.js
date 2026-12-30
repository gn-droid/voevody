var e=new URLSearchParams(location.search).get(`skin`)||`ink`,t=t=>`url("${new URL(`./skins/${e}/ui/${t}.webp`,location.href).href}")`;for(let e of[`rig`,`shchity`,`gorshok`,`godynnyk`,`shchyt`,`lapot`,`dzvin`,`zhar`,`kruzhok`,`kruzhok0`,`kruzhok1`,`ramka`,`kolo`,`doshka`,`planka`,`rushnyk`,`logo`,`zastavka`,`voevoda`,`zoloto`,`drova`,`kaminnia`,`banka`,`misiats`])document.documentElement.style.setProperty(`--`+e,t(e));var n=`<h2>Як грати</h2><dl class="help">
<dt>Ходити й бити</dt><dd>Натисни на світлу клітинку або на ворога. Наведи на ворога, щоб побачити прогноз. Пальцем: перший дотик показує прогноз, другий б'є.</dd>
<dt>Стріляти</dt><dd>Пищальники й кікімори б'ють здалеку. Далі шести клітин шкоди вдвічі менше, а впритул до ворога стріляти не можна.</dd>
<dt>Ряди</dt><dd>Поки цілий передній загін, того, хто стоїть за ним, врукопашну не дістати. Стріли й крилаті дістають.</dd>
<dt>Знахарі</dt><dd>Натисни на свій поранений загін, щоб підняти полеглих. Трав мало.</dd>
<dt>Накази</dt><dd>Воєвода віддає один наказ за раунд. Він витрачає Волю, але не хід загону. Клавіші 1,&nbsp;2,&nbsp;3.</dd>
<dt>Чекати, оборона</dt><dd>W: походити пізніше. D: стати в оборону.</dd>
<dt>Камера</dt><dd>Тягни мишею або крути колесо. На трекпаді веди двома пальцями, щипок наближає. Ще працюють стрілки, + та −. Тримай портрет воєводи, щоб глянути його очима.</dd>
<dt>Клавіші</dt><dd>Tab обирає ціль, Enter б'є, Esc скасовує наказ або відкриває меню.</dd></dl>`,r={get:()=>localStorage.getItem(`voevody.quiet`)===`1`,set:e=>localStorage.setItem(`voevody.quiet`,e?`1`:`0`)};export{t as n,r,n as t};