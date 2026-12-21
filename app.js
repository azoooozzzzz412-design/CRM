'use strict';
const C=CRM,O=Office,store=new C.Store(),$=id=>document.getElementById(id),h=C.esc;
const icons={
grid:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 10h18M12 10v11"/>',
dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 9h6M9 13h6M9 17h4"/>',
sheet:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>',
doc:'<path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h7"/>',
chart:'<path d="M3 3v18h18M7 17v-5M12 17V7m5 10V4"/>',
award:'<circle cx="12" cy="8" r="5"/><path d="m9 12-2 9 5-3 5 3-2-9"/>',
briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18M10 13v2h4v-2"/>',
building:'<path d="m3 9 9-6 9 6M5 10v8m5-8v8m4-8v8m5-8v8M3 21h18M3 9h18"/>',
branch:'<path d="M4 21V6l8-3v18M12 10h8v11M2 21h20M7 9h2M7 13h2M7 17h2M15 14h2M15 17h2"/>',
users:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v2"/>',
tool:'<path d="M14 6a5 5 0 0 0-6-3l3 3-4 4-3-3a5 5 0 0 0 6 6l8 8 3-3-8-8a5 5 0 0 0 1-4Z"/>',
contract:'<path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h4"/>',
spark:'<path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/>',
book:'<path d="M4 4h7c2 0 3 1 3 3v14c0-2-1-3-3-3H4zM14 7c0-2 1-3 3-3h3v14h-3c-2 0-3 1-3 3"/>',
bell:'<path d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4l-2 4ZM10 20h4"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="M10 3h4l.6 3 2 .9 2.6-1.7 2 3.5-2.1 2v2.6l2.1 2-2 3.5-2.6-1.7-2 .9-.6 3h-4l-.6-3-2-.9-2.6 1.7-2-3.5 2.1-2v-2.6l-2.1-2 2-3.5 2.6 1.7 2-.9.6-3Z"/>',
history:'<path d="M3 11a9 9 0 1 1 2 6M3 5v6h6M12 7v5l3 2"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="m5 12 4 4L19 6"/>',
checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3m4 0h3"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 16v4h16v-4"/>',
print:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 12h1"/>',
edit:'<path d="m4 20 4-1 12-12-4-4L4 15zM14 5l4 4"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
restore:'<path d="M3 9a9 9 0 1 1 2 7M3 3v6h6M12 8v8m-4-4h8"/>',
x:'<path d="m6 6 12 12M18 6 6 18"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
back:'<path d="m9 6 6 6-6 6M15 12H3"/>',
folder:'<path d="M3 5h7l2 3h9v13H3z"/>',
shield:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="m9 12 2 2 4-5"/>',
alert:'<path d="m12 3 10 18H2zM12 9v5M12 17h.01"/>',
save:'<path d="M4 3h13l3 3v15H4zM8 3v6h8V3M8 21v-8h8v8"/>',
chevron:'<path d="m9 6 6 6-6 6"/>',
};
const icon=name=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||icons.grid)+'</svg>';
const state=()=>store.data;
const collectionNames={tasks:'المهام',entities:'دليل البيانات',sheets:'الجداول',docs:'المستندات',system:'النظام',settings:'الإعدادات',alerts:'التنبيهات'};
const baseNav=[['dashboard','لوحة القيادة','dashboard'],['tasks','متابعة الأعمال','list'],['entities','دليل البيانات','book'],['sheets','الجداول','sheet'],['docs','المستندات','doc'],['annual','الإنجازات السنوية','award'],['reports','التقارير','chart']];
let extendSelection=false;
let view='dashboard',filters={},entityType='',libraryQuery='',searchQuery='',logQuery='',editing=null,selected='A1',rangeStart='A1',rangeEnd='A1',dirty=false,saveTimer=null,editorLogged=false,dialogSubmit=null,confirmSubmit=null,fileHandler=null,toastTimer=null,docSelection=null;
const setDefaultFilters=()=>({q:'',section:'',status:'',sort:'newest',year:String(C.day().slice(0,4)),page:1});
filters=setDefaultFilters();
const entityName=id=>state().entities.find(e=>e.id===id)?.name||'';
const taskName=id=>state().tasks.find(t=>t.id===id)?.name||state().trash.find(t=>t.collection==='tasks'&&t.record.id===id)?.record.name||'';
const sectionName=id=>state().settings.sections.find(s=>s.id===id)?.name||'قسم غير متاح';
const ownerName=t=>entityName(t.ownerId)||t.owner||'—';
const statusName=id=>C.statuses.find(s=>s.id===id)?.name||'—';
const typeName=id=>C.entityTypes.find(t=>t.id===id)?.singular||'سجل';
const taskById=id=>state().tasks.find(t=>t.id===id);
const get=(kind,id)=>state()[kind]?.find(x=>x.id===id);
const opt=(value,label,selected='')=>'<option value="'+h(value)+'"'+(String(value)===String(selected)?' selected':'')+'>'+h(label)+'</option>';
const sectionOptions=value=>state().settings.sections.map(s=>opt(s.id,s.name,value)).join('');
const taskOptions=value=>opt('','مستند أو جدول مستقل',value)+state().tasks.map(t=>opt(t.id,t.name,value)).join('');
const entityOptions=(value,types=null,label='بدون ارتباط')=>opt('',label,value)+state().entities.filter(e=>!types||types.includes(e.type)).map(e=>opt(e.id,e.name+' · '+typeName(e.type),value)).join('');
const button=(action,label,ico='',style='light',id='',more='')=>'<button type="button" class="button '+style+'" data-action="'+h(action)+'"'+(id?' data-id="'+h(id)+'"':'')+' '+more+'>'+(ico?icon(ico):'')+h(label)+'</button>';
const iconButton=(action,label,ico,id='',style='')=>'<button type="button" class="icon-btn '+style+'" data-action="'+action+'" data-id="'+h(id)+'" title="'+h(label)+'" aria-label="'+h(label)+'">'+icon(ico)+'</button>';
const navButton=(id,name,ico)=>'<button type="button" class="nav-button '+(view===id?'active':'')+'" data-nav="'+id+'" '+(view===id?'aria-current="page"':'')+'>'+icon(ico)+h(name)+'</button>';
const searchBox=(id,placeholder,value='')=>'<div class="search-field">'+icon('search')+'<input class="field" id="'+id+'" type="search" aria-label="'+h(placeholder)+'" placeholder="'+h(placeholder)+'" value="'+h(value)+'"></div>';
const heading=(title,desc,actions='')=>'<div class="page-header"><div><h1>'+h(title)+'</h1>'+(desc?'<p>'+h(desc)+'</p>':'')+'</div><div class="page-actions">'+actions+'</div></div>';
const panelHead=(title,sub='',ico='',actions='')=>'<div class="panel-head"><div class="panel-title">'+(ico?'<div class="panel-icon">'+icon(ico)+'</div>':'')+'<div><h2>'+h(title)+'</h2>'+(sub?'<p>'+h(sub)+'</p>':'')+'</div></div><div class="inline-actions">'+actions+'</div></div>';
const empty=(title,desc,ico='folder',actions='')=>'<div class="empty"><div class="empty-icon">'+icon(ico)+'</div><h3>'+h(title)+'</h3><p>'+h(desc)+'</p>'+actions+'</div>';
const tag=(value,label)=>'<span class="tag tag-'+h(value)+'">'+h(label)+'</span>';
const date=value=>'<span class="date-text">'+h(value?C.day(value):'—')+'</span>';
const dateOnly=value=>'<span class="date-text">'+h(value||'—')+'</span>';
function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').classList.add('show');toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3900);}
function statusUI(){
  const warning=$('storage-warning');warning.textContent=store.error;warning.hidden=!store.error;
  const pending=dirty||store.savedRevision<state().revision;
  $('storage-state').innerHTML='<span class="status-dot" style="background:'+(store.error?'#b45d43':pending?'#c2a04d':'#579674')+'"></span>'+h(store.error?'الحفظ المؤقت · نزّل نسخة احتياطية':pending?'جارٍ حفظ التغييرات…':store.mode==='indexeddb'?'محفوظ محليًا · قاعدة بيانات المتصفح':store.mode==='local'?'محفوظ في ذاكرة المتصفح':'التخزين المؤقت');
  const indicator=$('editor-save-state');if(indicator)indicator.textContent=store.error?'الحفظ الدائم غير متاح':pending?'جارٍ الحفظ…':'تم الحفظ تلقائيًا';
}
function navUI(){
  $('main-nav').innerHTML=baseNav.map(n=>navButton(...n)).join('');
  $('brand-name').textContent=state().settings.name;
  const count=C.alerts(state()).filter(n=>!n.read).length;
  $('alert-badge').textContent=count;$('alert-badge').hidden=!count;
}
function navigate(target,options={}){
  flushEditor();
  if($('modal').open)$('modal').close();
  editing=null;dirty=false;clearTimeout(saveTimer);view=target;filters={...setDefaultFilters(),...options};entityType=options.entityType||'';libraryQuery='';searchQuery=options.q||'';logQuery='';render();window.scrollTo({top:0,behavior:'instant'});
  if(view==='search')$('global-search-input')?.focus();
}
function render(){
  navUI();
  const pages={dashboard:dashboard,tasks:tasksPage,entities:entitiesPage,sheets:()=>library('sheets'),docs:()=>library('docs'),annual:annualPage,reports:reportsPage,settings:settingsPage,trash:trashPage,log:logPage,alerts:alertsPage,search:searchPage,sheetEditor:sheetPage,docEditor:docPage};
  $('view').innerHTML=(pages[view]||dashboard)();
  if(view==='tasks'||view==='annual')renderTaskResults();
  if(view==='entities')renderEntityResults();
  if(view==='sheets'||view==='docs')renderLibrary();
  if(view==='search')renderSearch();
  if(view==='log')renderLog();
  if(view==='sheetEditor')renderGrid();
  if(view==='docEditor')setupDocEditor();
  statusUI();
}
const metric=(label,n,foot,ico,action,id='',tone='')=>'<button type="button" class="stat glass" data-action="'+action+'" data-id="'+h(id)+'"><div class="stat-top"><span>'+h(label)+'</span><span class="stat-icon '+tone+'">'+icon(ico)+'</span></div><div class="stat-value">'+h(n)+'</div><div class="stat-footer">'+h(foot)+'</div></button>';
function statusChart(tasks){
  const total=tasks.length,counts=C.statuses.map(s=>({...s,count:tasks.filter(t=>t.status===s.id).length})),done=counts.find(s=>s.id==='done').count,rate=total?Math.round(done/total*100):0;
  let offset=0;
  const gradient=total?'conic-gradient('+counts.filter(s=>s.count).map(s=>{const start=offset;offset+=s.count/total*100;return s.color+' '+start+'% '+offset+'%';}).join(',')+')':'conic-gradient(#dce5ed 0% 100%)';
  return '<section class="panel">'+panelHead('توزيع حالة المهام','نسبة الإنجاز من السجلات المسجلة','chart')+'<div class="chart-wrap"><div class="donut" style="--ring:'+gradient+'" role="img" aria-label="نسبة الإنجاز '+rate+' بالمئة"><div class="donut-label"><b>'+rate+'%</b>نسبة الإنجاز</div></div><div class="legend">'+counts.map(s=>'<div class="legend-row"><span class="legend-name"><i class="swatch" style="background:'+s.color+'"></i>'+s.name+'</span><b>'+s.count+'</b></div>').join('')+'</div></div></section>';
}
function sectionChart(tasks){
  const counts=state().settings.sections.map(s=>({...s,count:tasks.filter(t=>t.section===s.id).length})),max=Math.max(1,...counts.map(s=>s.count));
  return '<section class="panel">'+panelHead('توزيع الأعمال حسب القسم','حجم المهام في الأقسام الإدارية','chart')+'<div class="bar-list">'+counts.map(s=>'<div class="bar-row"><span class="bar-label" title="'+h(s.name)+'">'+h(s.name)+'</span><span class="bar-track"><span style="width:'+s.count/max*100+'%"></span></span><b>'+s.count+'</b></div>').join('')+'</div></section>';
}
function dashboard(){
  const all=state().tasks,open=all.filter(t=>t.status!=='done'),done=all.filter(t=>t.status==='done'&&C.day(t.closedAt).slice(0,4)===C.day().slice(0,4)),late=open.filter(t=>t.due&&t.due<C.day()),alerts=C.alerts(state()).filter(n=>!n.read);
  const stats=metric('إجمالي المهام',all.length,'جميع الأعمال المسجّلة','list','all-tasks','','blue')+metric('المهام المفتوحة',open.length,'تحتاج إلى متابعة','clock','filter-status','open')+metric('المهام المتأخرة',late.length,'تجاوزت موعد الاستحقاق','alert','overdue','','red')+metric('إنجازات '+C.day().slice(0,4),done.length,'السجل السنوي المحدث تلقائيًا','award','all-annual','','green');
  const sections=state().settings.sections.map(s=>'<button class="section-tile" type="button" data-action="open-section" data-id="'+h(s.id)+'"><div class="tile-top"><span class="tile-icon">'+icon(s.icon)+'</span><span class="tile-count">'+all.filter(t=>t.section===s.id).length+' مهمة</span></div><div class="tile-title">'+h(s.name)+'</div></button>').join('');
  const recent=C.tasksFor(state()).slice(0,5);
  return heading('لوحة القيادة','مساحة موحدة لإدارة الأعمال الإدارية والمواعيد والملفات والمستندات.',button('new-task','مهمة جديدة','plus','primary')+button('new-sheet','جدول جديد','sheet')+button('new-doc','مستند جديد','doc'))+
  '<div class="stats">'+stats+'</div><div class="split">'+statusChart(all)+sectionChart(all)+'</div><section class="panel">'+panelHead('أقسام الأعمال','كل قسم مرتبط بسجل المهام والبيانات المشتركة','briefcase',button('all-tasks','جميع المهام','list'))+'<div class="section-grid">'+sections+'</div></section>'+
  '<section class="panel">'+panelHead('المهام الأخيرة','تابع أحدث الأعمال وأغلق المهام المنجزة','list',button('all-tasks','عرض كامل السجل','list'))+(recent.length?taskTable(recent):empty('ابدأ بإدارة أعمالك','أضف مهمة أو اختر قالبًا جاهزًا لإظهار المؤشرات والسجلات تلقائيًا.','list',button('new-task','إضافة أول مهمة','plus','primary')))+'</section>'+
  '<section class="panel">'+panelHead('التنبيهات والمواعيد','مواعيد الاستحقاق وتجديد التراخيص والعقود','bell',button('all-alerts','عرض التنبيهات','bell'))+(alerts.length?'<div class="panel-body">'+alerts.slice(0,4).map(alertRow).join('')+'</div>':empty('لا توجد تنبيهات جديدة','تظهر التنبيهات تلقائيًا بحسب مواعيد المهام والسجلات المرجعية.','bell'))+'</section>';
}
function sectionChips(){
  return '<div class="chips"><button class="chip '+(!filters.section?'active':'')+'" data-action="choose-section" data-id="">جميع الأقسام <b>'+state().tasks.length+'</b></button>'+state().settings.sections.map(s=>'<button class="chip '+(filters.section===s.id?'active':'')+'" data-action="choose-section" data-id="'+h(s.id)+'">'+h(s.name)+' <b>'+state().tasks.filter(t=>t.section===s.id).length+'</b></button>').join('')+'</div>';
}
function taskFilters(annual=false){
  return '<div class="filters">'+searchBox('task-search','ابحث بالاسم أو الجهة أو الملاحظات…',filters.q)+
  '<select id="task-section-filter" class="select" aria-label="القسم">'+opt('','جميع الأقسام',filters.section)+sectionOptions(filters.section)+'</select>'+
  (annual?'<select id="task-year" class="select" aria-label="سنة الإنجاز">'+years().map(y=>opt(y,'عام '+y,filters.year)).join('')+'</select>':'<select id="task-status-filter" class="select" aria-label="الحالة">'+opt('','جميع الحالات',filters.status)+opt('open','جميع المهام المفتوحة',filters.status)+C.statuses.map(s=>opt(s.id,s.name,filters.status)).join('')+'</select>')+
  '<select id="task-sort" class="select" aria-label="الترتيب">'+opt('newest','الأحدث أولًا',filters.sort)+opt('oldest','الأقدم أولًا',filters.sort)+opt('name','حسب الاسم',filters.sort)+'</select></div>';
}
function tasksPage(){
  const selectedSection=filters.section?sectionName(filters.section):'متابعة الأعمال';
  return heading(selectedSection,'إدارة ومتابعة جميع المهام والجهات والإجراءات والمواعيد.',button('new-task','مهمة جديدة','plus','primary')+button('export-tasks','تصدير السجل','download')+button('report-sheet','إنشاء جدول من السجل','sheet'))+sectionChips()+
  '<section class="panel">'+panelHead('سجل المهام',filters.overdue?'المهام التي تجاوزت موعد الاستحقاق':'البحث في السجلات وتحديث حالة التنفيذ','list',button('reset-task-filters','مسح الفلاتر','x'))+taskFilters()+'<div id="task-results"></div></section>';
}
function years(){return [...new Set([C.day().slice(0,4),...state().tasks.filter(t=>t.status==='done').map(t=>C.day(t.closedAt).slice(0,4))])].sort((a,b)=>b.localeCompare(a));}
function annualPage(){
  const list=C.tasksFor(state(),{year:filters.year}),depts=new Set(list.map(ownerName)).size,secs=new Set(list.map(t=>t.section)).size;
  return heading('سجل الإنجازات السنوي','يُنشأ تلقائيًا من المهام المقفلة حسب تاريخ الإنجاز.',button('export-tasks','تصدير الإنجازات','download','primary')+button('report-doc','إنشاء تقرير','doc')+button('print-tasks','طباعة السجل','print'))+
  '<div class="stats annual-stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">'+metric('إنجازات عام '+filters.year,list.length,'مهمة مقفلة','award','all-annual','','green')+metric('الأقسام المشاركة',secs,'أقسام أنجزت أعمالًا','briefcase','all-annual','','blue')+metric('الجهات المسؤولة',list.length?depts:0,'جهات ساهمت في الإنجاز','users','all-annual')+'</div>'+
  '<section class="panel">'+panelHead('سجل الإنجازات','تحديث مباشر عند إقفال وإعادة فتح المهام','award')+taskFilters(true)+'<div id="task-results"></div></section>';
}
function visibleTasks(){return C.tasksFor(state(),{...filters,year:view==='annual'?filters.year:''});}
function taskTable(tasks,print=false){
  const labels=['اسم المهمة','التصنيف','الجهة المسؤولة','الإجراء والملاحظات','الحالة','تاريخ البدء','الاستحقاق','تاريخ الإنجاز'];
  return '<div class="table-wrap"><table class="records"><thead><tr>'+labels.map(t=>'<th>'+t+'</th>').join('')+(print?'':'<th>العمليات</th>')+'</tr></thead><tbody>'+tasks.map(t=>{
    const files=state().docs.filter(d=>d.taskId===t.id).length+state().sheets.filter(d=>d.taskId===t.id).length;
    const name=(print?h(t.name):'<button class="record-name" data-action="edit-task" data-id="'+h(t.id)+'">'+h(t.name)+'</button>')+(files?'<div class="subline">'+files+' ملف مرتبط</div>':'')+(t.branchId?'<div class="subline">'+h(entityName(t.branchId))+'</div>':'');
    const values=[name,h(sectionName(t.section)),h(ownerName(t)),h(t.action||'—')+(t.notes?'<div class="subline">'+h(t.notes.slice(0,130))+'</div>':''),tag(t.status,statusName(t.status)),date(t.createdAt),dateOnly(t.due)+(t.due&&t.due<C.day()&&t.status!=='done'?'<div>'+tag('late','متأخرة')+'</div>':''),date(t.closedAt)];
    return '<tr>'+values.map((val,i)=>'<td data-label="'+labels[i]+'">'+val+'</td>').join('')+(print?'':'<td><div class="row-buttons">'+(t.status!=='done'?iconButton('finish-task','إقفال المهمة','checkCircle',t.id,'green'):'')+iconButton('edit-task','تعديل المهمة','edit',t.id)+iconButton('copy-task','نسخ المهمة','copy',t.id)+iconButton('trash-task','حذف المهمة','trash',t.id,'red')+'</div></td>')+'</tr>';
  }).join('')+'</tbody></table></div>';
}
function renderTaskResults(){
  const node=$('task-results');if(!node)return;
  const list=visibleTasks(),pages=Math.max(1,Math.ceil(list.length/15));filters.page=Math.max(1,Math.min(filters.page,pages));const start=(filters.page-1)*15,end=Math.min(start+15,list.length);
  node.innerHTML='<div class="filter-count"><span>'+list.length+' '+(view==='annual'?'إنجاز':'مهمة')+'</span>'+((filters.q||filters.status||filters.section||filters.overdue)?button('reset-task-filters','إعادة الضبط','x','link-btn'):'')+'</div>'+
  (list.length?taskTable(list.slice(start,end))+'<div class="table-footer"><span>عرض '+(start+1)+'–'+end+' من '+list.length+'</span><div class="inline-actions">'+button('prev-page','السابق','','light','',filters.page===1?'disabled':'')+'<span>'+filters.page+' / '+pages+'</span>'+button('next-page','التالي','','light','',filters.page===pages?'disabled':'')+'</div></div>':empty(view==='annual'?'لا توجد إنجازات لهذا العام':'لا توجد مهام مطابقة',view==='annual'?'أغلق مهمة لتظهر تلقائيًا في هذا السجل.':'أضف مهمة جديدة أو عدّل خيارات البحث.','list',view==='annual'?button('all-tasks','عرض المهام','list'):button('new-task','إضافة مهمة','plus','primary')));
}
function formGroup(label,name,control,full=false,hint=''){return '<div class="form-group '+(full?'full':'')+'"><label for="'+name+'">'+h(label)+'</label>'+control+(hint?'<span class="hint">'+h(hint)+'</span>':'')+'</div>';}
const field=(name,value='',type='text',extra='')=>'<input class="field" id="'+name+'" name="'+name+'" type="'+type+'" value="'+h(value)+'" '+extra+'>';
const select=(name,options,extra='')=>'<select class="select" name="'+name+'" id="'+name+'" '+extra+'>'+options+'</select>';
const area=(name,value='',extra='')=>'<textarea class="field" id="'+name+'" name="'+name+'" '+extra+'>'+h(value)+'</textarea>';
function formError(error){const target=$('form-error');if(target){target.textContent=error.message||String(error);target.hidden=false;}else toast(error.message||String(error));}
function showModal(title,subtitle,body,submit='حفظ',handler=null){
  $('modal-title').textContent=title;$('modal-subtitle').textContent=subtitle||'';
  $('modal-content').innerHTML=handler?'<form id="modal-form"><div class="modal-body"><div id="form-error" class="error" hidden role="alert"></div>'+body+'</div><div class="modal-foot">'+button('close-modal','إلغاء')+'<button class="button primary" type="submit">'+icon('save')+h(submit)+'</button></div></form>':'<div class="modal-body">'+body+'</div><div class="modal-foot">'+button('close-modal','تم','','primary')+'</div>';
  dialogSubmit=handler;
  if(!$('modal').open)$('modal').showModal();
}
function confirm(title,message,label,handler,danger=false){
  $('confirm-title').textContent=title;$('confirm-message').textContent=message;$('confirm-button').textContent=label;$('confirm-button').className='button '+(danger?'danger':'primary');confirmSubmit=handler;$('confirmation').showModal();
}
function makeEntity(data,previous){
  return {id:previous?.id||C.id(),type:data.type,name:C.text(data.name,220).trim(),reference:C.text(data.reference,180),contact:C.text(data.contact,180),parentId:C.text(data.parentId,100),expiry:C.dateOnly(data.expiry)?data.expiry:'',notes:C.text(data.notes,15000),createdAt:previous?.createdAt||C.now(),updatedAt:C.now()};
}
function taskDialog(method='new',id=''){
  const original=id?taskById(id):null;if(id&&!original)return toast('المهمة غير موجودة.');
  const isEdit=method==='edit',task=original||{section:filters.section||state().settings.sections[0].id,status:'new',name:'',owner:'',ownerId:'',branchId:'',relatedId:'',action:'',notes:'',due:'',custom:{}};
  const tpl=state().settings.taskTemplates,fields=state().settings.fields;
  const customFields=fields.map(f=>{
    const name='custom-'+f.id,value=task.custom?.[f.id]||'',label=f.name+(f.required?' *':'');
    return formGroup(label,name,f.type==='choice'?select(name,opt('','اختر…',value)+(f.options||[]).map(o=>opt(o,o,value)).join(''),f.required?'required':''):field(name,value,f.type==='number'?'number':f.type==='date'?'date':'text',f.type==='number'?'step="any" '+(f.required?'required':''):f.required?'required':''));
  }).join('');
  const linked=isEdit?'<div class="full"><div class="group-title">الملفات المرتبطة بالمهمة</div><div class="inline-actions">'+state().sheets.filter(s=>s.taskId===id).map(s=>button('open-sheet',s.name,'sheet','light',s.id)).join('')+state().docs.filter(d=>d.taskId===id).map(d=>button('open-doc',d.name,'doc','light',d.id)).join('')+button('new-linked-sheet','جدول مرتبط','plus','light',id)+button('new-linked-doc','مستند مرتبط','plus','light',id)+'</div></div>':'';
  const body=(!isEdit&&method!=='copy'?'<div class="notice blue">'+formGroup('قالب جاهز (اختياري)','task-template',select('task-template',opt('','اختر قالبًا لتعبئة الحقول')+tpl.map(t=>opt(t.id,t.name)).join('')),true)+'</div>':'')+
  '<div class="form-grid">'+formGroup('اسم المهمة *','task-name',field('task-name',task.name,'text','required maxlength="250" placeholder="مثال: تجديد رخصة فرع الرياض"'),true)+
  formGroup('التصنيف *','task-section',select('task-section',sectionOptions(task.section),'required'))+
  formGroup('الحالة','task-status',select('task-status',C.statuses.map(s=>opt(s.id,s.name,isEdit?task.status:'new')).join('')))+
  formGroup('الجهة المسؤولة','task-owner-id',select('task-owner-id',entityOptions(task.ownerId,['department','employee','vendor'],'اختر جهة من الدليل')))+
  formGroup('أو اسم جهة جديدة','task-owner',field('task-owner',task.owner,'text','maxlength="200" placeholder="الإدارة المالية"'),false,'تُضاف الجهة الجديدة إلى الدليل تلقائيًا')+
  formGroup('الفرع المرتبط','task-branch',select('task-branch',entityOptions(task.branchId,['branch'])))+
  formGroup('سجل مرتبط','task-related',select('task-related',entityOptions(task.relatedId)))+
  formGroup('الإجراء المطلوب','task-action',area('task-action',task.action,'maxlength="2000" placeholder="مثال: إرسال طلب السداد"'),true)+
  formGroup('موعد الاستحقاق','task-due',field('task-due',method==='copy'?'':task.due,'date'),false,'يُنشئ تنبيهًا تلقائيًا قبل الموعد')+
  formGroup('تاريخ البدء (تلقائي)','task-created',field('task-created',isEdit?C.day(task.createdAt):C.day(),'text','readonly class="field readonly"'))+
  formGroup('تاريخ الإنجاز (تلقائي)','task-closed',field('task-closed',isEdit&&task.closedAt?C.day(task.closedAt):'عند الإقفال','text','readonly'),false,'يعاد فتح السجل السنوي عند تغيير الحالة')+
  formGroup('ملاحظات المتابعة','task-notes',area('task-notes',task.notes,'maxlength="20000"'),true)+
  customFields+linked+'</div>';
  showModal(isEdit?'تعديل المهمة':method==='copy'?'نسخ المهمة':'مهمة جديدة','احفظ المهمة مرة واحدة لتظهر في القسم والتقارير والبحث.',body,isEdit?'حفظ التعديلات':'حفظ المهمة',fd=>{
    const name=String(fd.get('task-name')).trim();if(!name)throw Error('أدخل اسم المهمة.');
    const ownerId=String(fd.get('task-owner-id')),owner=String(fd.get('task-owner')).trim();if(!ownerId&&!owner)throw Error('اختر الجهة المسؤولة أو أضف اسمها.');
    const custom={};for(const f of fields){const val=C.text(fd.get('custom-'+f.id),10000);if(f.required&&!val)throw Error('يرجى تعبئة '+f.name);custom[f.id]=val;}
    store.change(isEdit?'تعديل':'إضافة','tasks',name,s=>{
      let linkedOwner=s.entities.find(e=>e.id===ownerId);
      if(!linkedOwner&&owner){linkedOwner=s.entities.find(e=>e.type==='department'&&C.normalize(e.name)===C.normalize(owner));if(!linkedOwner){linkedOwner=makeEntity({type:'department',name:owner});s.entities.push(linkedOwner);C.log(s,'إضافة','entities',owner);}}
      const next=C.taskRecord({name,section:fd.get('task-section'),ownerId:linkedOwner?.id||'',owner:linkedOwner?.name||owner,branchId:fd.get('task-branch'),relatedId:fd.get('task-related'),action:fd.get('task-action'),notes:fd.get('task-notes'),status:fd.get('task-status'),due:fd.get('task-due'),custom,createdBy:s.actorId},isEdit?original:null);
      if(isEdit)s.tasks=s.tasks.map(t=>t.id===id?next:t);else s.tasks.unshift(next);
    });
    render();toast(isEdit?'تم حفظ التعديلات.':'تم حفظ المهمة وربط الجهة المسؤولة.');
  });
}
function finishTask(id){
  const t=taskById(id);if(!t||t.status==='done')return;
  store.change('إقفال','tasks',t.name,s=>{s.tasks=s.tasks.map(x=>x.id===id?C.taskRecord({...x,status:'done'},x):x);});render();toast('تم إقفال المهمة وإضافتها إلى سجل الإنجازات.');
}
function entitiesPage(){
  return heading('دليل البيانات','سجّل الجهات والفروع والموظفين والموردين والعقود والتراخيص مرة واحدة ثم اربطها بالمهام.',button('new-entity','إضافة سجل','plus','primary')+button('export-entities','تصدير الدليل','download'))+
  '<div class="chips"><button class="chip '+(!entityType?'active':'')+'" data-action="entity-type" data-id="">كل السجلات</button>'+C.entityTypes.map(t=>'<button class="chip '+(entityType===t.id?'active':'')+'" data-action="entity-type" data-id="'+t.id+'">'+h(t.name)+' <b>'+state().entities.filter(e=>e.type===t.id).length+'</b></button>').join('')+'</div>'+
  '<section class="panel">'+panelHead(entityType?C.entityTypes.find(t=>t.id===entityType).name:'السجلات المرجعية','البيانات المشتركة بين الأقسام','book')+'<div style="padding:0 20px 14px;max-width:480px">'+searchBox('entity-search','ابحث عن اسم أو رقم مرجعي…',libraryQuery)+'</div><div id="entity-results"></div></section>';
}
function filteredEntities(){
  const q=C.normalize(libraryQuery);return state().entities.filter(e=>(!entityType||e.type===entityType)&&C.normalize([e.name,e.reference,e.contact,e.notes,e.expiry,typeName(e.type)].join(' ')).includes(q)).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
}
function renderEntityResults(){
  const list=filteredEntities(),node=$('entity-results');if(!node)return;
  node.innerHTML='<div class="filter-count">'+list.length+' سجل</div>'+(list.length?'<div class="table-wrap"><table class="records"><thead><tr><th>الاسم</th><th>النوع</th><th>الرقم المرجعي</th><th>التواصل</th><th>مرتبط بـ</th><th>الانتهاء</th><th>المهام</th><th>العمليات</th></tr></thead><tbody>'+list.map(e=>{
    const linked=state().tasks.filter(t=>[t.ownerId,t.branchId,t.relatedId].includes(e.id)).length;
    return '<tr><td><button class="record-name" data-action="edit-entity" data-id="'+h(e.id)+'">'+h(e.name)+'</button></td><td data-label="النوع">'+h(typeName(e.type))+'</td><td data-label="الرقم المرجعي">'+h(e.reference||'—')+'</td><td data-label="التواصل">'+h(e.contact||'—')+'</td><td data-label="مرتبط بـ">'+h(entityName(e.parentId)||'—')+'</td><td data-label="الانتهاء">'+dateOnly(e.expiry)+'</td><td data-label="المهام">'+linked+'</td><td><div class="row-buttons">'+iconButton('entity-tasks','عرض المهام المرتبطة','link',e.id)+iconButton('edit-entity','تعديل السجل','edit',e.id)+iconButton('trash-entity','حذف السجل','trash',e.id,'red')+'</div></td></tr>';
  }).join('')+'</tbody></table></div>':empty('الدليل فارغ','أضف بيانات مرجعية لتظهر في اختيارات المهام والمستندات.','book',button('new-entity','إضافة سجل','plus','primary')));
}
function entityDialog(id=''){
  const original=id?get('entities',id):null,e=original||{type:entityType||'department'};
  showModal(id?'تعديل السجل':'إضافة سجل مرجعي','يظهر السجل في خيارات الربط تلقائيًا.','<div class="form-grid">'+
  formGroup('النوع *','entity-type-input',select('entity-type-input',C.entityTypes.map(t=>opt(t.id,t.singular,e.type)).join(''),'required'))+
  formGroup('الاسم *','entity-name',field('entity-name',e.name,'text','required maxlength="220"'))+
  formGroup('الرقم المرجعي','entity-reference',field('entity-reference',e.reference,'text','maxlength="180"'))+
  formGroup('بيانات التواصل','entity-contact',field('entity-contact',e.contact,'text','maxlength="180"'))+
  formGroup('الجهة أو السجل المرتبط','entity-parent',select('entity-parent',opt('','بدون ارتباط',e.parentId)+state().entities.filter(r=>r.id!==id).map(r=>opt(r.id,r.name+' · '+typeName(r.type),e.parentId)).join('')))+
  formGroup('تاريخ الانتهاء / التجديد','entity-expiry',field('entity-expiry',e.expiry,'date'))+
  formGroup('الملاحظات','entity-notes',area('entity-notes',e.notes,'maxlength="15000"'),true)+'</div>','حفظ السجل',fd=>{
    const name=String(fd.get('entity-name')).trim();if(!name)throw Error('أدخل اسم السجل.');
    const type=String(fd.get('entity-type-input'));
    if(state().entities.some(r=>r.id!==id&&r.type===type&&C.normalize(r.name)===C.normalize(name)))throw Error('يوجد سجل بهذا الاسم والنوع بالفعل.');
    const next=makeEntity({type,name,reference:fd.get('entity-reference'),contact:fd.get('entity-contact'),parentId:fd.get('entity-parent'),expiry:fd.get('entity-expiry'),notes:fd.get('entity-notes')},original);
    store.change(id?'تعديل':'إضافة','entities',name,s=>{if(id)s.entities=s.entities.map(r=>r.id===id?next:r);else s.entities.push(next);});
    render();toast('تم حفظ السجل المرجعي.');
  });
}
function deleteRecord(kind,id){
  const record=get(kind,id);if(!record)return;
  if(kind==='entities'&&(state().tasks.some(t=>[t.ownerId,t.branchId,t.relatedId].includes(id))||state().entities.some(e=>e.parentId===id)))return toast('هذا السجل مرتبط بمهام أو سجلات أخرى. أزل الارتباطات قبل نقله إلى السلة.');
  confirm('نقل إلى سلة المحذوفات','سيُنقل «'+record.name+'» إلى السلة، ويمكن استعادته لاحقًا.','نقل إلى السلة',()=>{
    store.change('حذف',kind,record.name,s=>C.removeRecord(s,kind,id),{permission:'delete',log:false});render();toast('تم نقل السجل إلى سلة المحذوفات.');
  },true);
}
function taskExportRows(list){
  const fields=state().settings.fields;
  return [['اسم المهمة','التصنيف','تاريخ البدء','الجهة المسؤولة','الفرع','السجل المرتبط','الإجراء','الحالة','موعد الاستحقاق','تاريخ الإنجاز','ملاحظات',...fields.map(f=>f.name)],...list.map(t=>[t.name,sectionName(t.section),C.day(t.createdAt),ownerName(t),entityName(t.branchId),entityName(t.relatedId),t.action,statusName(t.status),t.due,C.day(t.closedAt),t.notes,...fields.map(f=>t.custom?.[f.id]||'')])];
}
function download(name,data,type='application/octet-stream'){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name.replace(/[\\/:*?"<>|]/g,'-');document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);
}
function exportTasks(){const list=view==='dashboard'?state().tasks:visibleTasks();if(!list.length)return toast('لا توجد سجلات للتصدير.');download((view==='annual'?'إنجازات-'+filters.year:'سجل-المهام')+'.csv',O.csv(taskExportRows(list)),'text/csv;charset=utf-8');toast('تم تجهيز ملف التصدير.');}
function printHTML(html){$('print-area').innerHTML=html;$('print-area').hidden=false;window.print();$('print-area').hidden=true;$('print-area').innerHTML='';}
function reportData(){
  const all=state().tasks,list=filters.section?all.filter(t=>t.section===filters.section):all,year=filters.year,completed=list.filter(t=>t.status==='done'&&C.day(t.closedAt).slice(0,4)===year),open=list.filter(t=>t.status!=='done'),late=open.filter(t=>t.due&&t.due<C.day());
  return {list,completed,open,late,year};
}
function reportsPage(){
  const r=reportData(),monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const counts=monthNames.map((m,i)=>r.completed.filter(t=>C.day(t.closedAt).slice(5,7)===String(i+1).padStart(2,'0')).length),max=Math.max(1,...counts);
  return heading('التقارير والإحصائيات','تقارير محدثة من سجلات النظام مع استخراج الجداول والمستندات.',button('report-doc','إنشاء تقرير مستند','doc','primary')+button('report-sheet','إنشاء جدول تقرير','sheet')+button('print-report','طباعة التقرير','print'))+
  '<section class="panel"><div class="panel-body toolbar"><label for="report-section">القسم</label><div style="min-width:190px">'+select('report-section',opt('','جميع الأقسام',filters.section)+sectionOptions(filters.section))+'</div><label for="report-year">سنة الإنجاز</label><div style="min-width:130px">'+select('report-year',years().map(y=>opt(y,y,filters.year)).join(''))+'</div></div></section>'+
  '<div class="stats">'+metric('المهام المسجلة',r.list.length,'ضمن نطاق القسم','list','all-tasks','','blue')+metric('المهام المفتوحة',r.open.length,'تحت المتابعة','clock','filter-status','open')+metric('المهام المتأخرة',r.late.length,'تحتاج إجراء','alert','overdue','','red')+metric('إنجازات السنة',r.completed.length,'حسب تاريخ الإقفال','award','all-annual','','green')+'</div><div class="split">'+statusChart(r.list)+sectionChart(r.list)+'</div>'+
  '<section class="panel">'+panelHead('الإنجازات الشهرية','توزيع المهام المنجزة خلال '+r.year,'calendar')+'<div class="bar-list">'+monthNames.map((m,i)=>'<div class="bar-row"><span>'+m+'</span><span class="bar-track"><span style="width:'+counts[i]/max*100+'%"></span></span><b>'+counts[i]+'</b></div>').join('')+'</div></section>';
}
function reportHtml(){
  const isAnnual=view==='annual',r=reportData(),list=isAnnual?visibleTasks():view==='tasks'?visibleTasks():r.list,title=isAnnual?'تقرير الإنجازات السنوية '+filters.year:'تقرير متابعة الأعمال';
  return '<h1>'+h(title)+'</h1><p>تاريخ التقرير: '+C.day()+'</p><p>القسم: '+h(filters.section?sectionName(filters.section):'جميع الأقسام')+'</p><h2>المؤشرات</h2><p>إجمالي المهام: '+list.length+' · المهام المنجزة: '+list.filter(t=>t.status==='done').length+' · المهام المفتوحة: '+list.filter(t=>t.status!=='done').length+'</p>'+(view==='reports'?'<p>إنجازات سنة '+h(r.year)+': '+r.completed.length+' · المهام المتأخرة: '+r.late.length+'</p>':'')+'<h2>سجل الأعمال</h2><table><thead><tr><th>المهمة</th><th>التصنيف</th><th>الجهة</th><th>الحالة</th><th>تاريخ الإنجاز</th></tr></thead><tbody>'+list.map(t=>'<tr><td>'+h(t.name)+'</td><td>'+h(sectionName(t.section))+'</td><td>'+h(ownerName(t))+'</td><td>'+h(statusName(t.status))+'</td><td>'+h(C.day(t.closedAt)||'—')+'</td></tr>').join('')+'</tbody></table>';
}
function sanitize(html){
  const doc=new DOMParser().parseFromString(String(html||''),'text/html'),allowed=new Set(['P','DIV','H1','H2','H3','BR','STRONG','B','EM','I','U','S','SPAN','FONT','UL','OL','LI','TABLE','TBODY','THEAD','TFOOT','TR','TH','TD','BLOCKQUOTE']);
  const drop=new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','SVG','MATH','IMG','VIDEO','AUDIO','FORM','INPUT','BUTTON','LINK','META','BASE','NOSCRIPT']);
  function clean(node){
    if(node.nodeType===3)return document.createTextNode(node.nodeValue);
    if(node.nodeType!==1||drop.has(node.tagName))return document.createDocumentFragment();
    const element=allowed.has(node.tagName)?document.createElement(node.tagName==='FONT'?'span':node.tagName.toLowerCase()):document.createDocumentFragment();
    if(element.nodeType===1){
      for(const property of ['color','backgroundColor','textAlign','fontWeight','fontStyle','textDecoration','fontSize']){
        const value=node.style[property];
        if(value && !/[;{}<>()]/.test(value.replace(/rgba?\([\d.,%\s]+\)/g,'')) && value.length<80) element.style[property]=value;
      }
      if(node.tagName==='FONT'){
        const color=node.getAttribute('color'),size=node.getAttribute('size');
        if(color&&/^#[a-f0-9]{6}$/i.test(color))element.style.color=color;
        if(size&&/^[1-7]$/.test(size))element.style.fontSize=({1:'10px',2:'12px',3:'15px',4:'18px',5:'24px',6:'32px',7:'40px'})[size];
      }
      for(const attr of ['colspan','rowspan']){const v=node.getAttribute(attr);if(v&&/^\d{1,2}$/.test(v))element.setAttribute(attr,v);}
      if(['rtl','ltr'].includes(node.getAttribute('dir')))element.setAttribute('dir',node.getAttribute('dir'));
    }
    for(const child of node.childNodes)element.appendChild(clean(child));
    return element;
  }
  const output=document.createElement('div');for(const node of doc.body.childNodes)output.appendChild(clean(node));return output.innerHTML;
}
const plain=html=>new DOMParser().parseFromString(String(html||''),'text/html').body.textContent||'';
function library(kind){
  const isSheet=kind==='sheets';
  return heading(isSheet?'محرر الجداول':'محرر المستندات',isSheet?'أنشئ جداول قابلة للحساب والتنسيق واربطها بالمهام، واستورد ملفات Excel.':'أنشئ الخطابات والتقارير بمحرك تحرير وتنسيق عربي، واربطها بالمهام.',button(isSheet?'new-sheet':'new-doc',isSheet?'جدول جديد':'مستند جديد','plus','primary')+button(isSheet?'import-sheet':'import-doc','استيراد ملف','upload'))+
  '<section class="panel">'+panelHead(isSheet?'ملفات الجداول':'ملفات المستندات','ملفاتك المحفوظة داخل مساحة العمل',isSheet?'sheet':'doc')+'<div style="padding:0 20px 14px;max-width:480px">'+searchBox('library-search','البحث عن ملف بالاسم أو المهمة…',libraryQuery)+'</div><div id="library-results"></div></section>';
}
function renderLibrary(){
  const kind=view,isSheet=kind==='sheets',node=$('library-results');if(!node)return;
  const q=C.normalize(libraryQuery),list=state()[kind].filter(item=>C.normalize(item.name+' '+taskName(item.taskId)).includes(q)).sort((a,b)=>Date.parse(b.updatedAt)-Date.parse(a.updatedAt));
  node.innerHTML='<div class="filter-count">'+list.length+' ملف</div>'+(list.length?'<div class="library-grid">'+list.map(item=>'<article class="library-item"><div class="library-head"><span class="tile-icon">'+icon(isSheet?'sheet':'doc')+'</span><div class="row-buttons">'+iconButton(isSheet?'copy-sheet':'copy-doc','إنشاء نسخة','copy',item.id)+iconButton(isSheet?'trash-sheet':'trash-doc','نقل إلى السلة','trash',item.id,'red')+'</div></div><h3 class="library-title"><button class="record-name" data-action="'+(isSheet?'open-sheet':'open-doc')+'" data-id="'+h(item.id)+'">'+h(item.name)+'</button></h3><p class="library-meta">'+(isSheet?item.rows+' صف × '+item.cols+' عمود':plain(item.html).trim().split(/\s+/).filter(Boolean).length+' كلمة')+' · آخر تعديل '+h(C.day(item.updatedAt))+'</p>'+ (item.taskId?'<div class="linked">'+icon('link')+h(taskName(item.taskId)||'مهمة غير متاحة')+'</div>':'')+'<div class="library-actions">'+button(isSheet?'open-sheet':'open-doc','فتح المحرر','edit','primary',item.id)+button(isSheet?'quick-xlsx':'quick-docx',isSheet?'تصدير Excel':'تصدير Word','download','light',item.id)+'</div></article>').join('')+'</div>':empty('لا توجد ملفات بعد',isSheet?'أنشئ جدولًا فارغًا أو استورد جدولًا موجودًا.':'أنشئ مستندًا فارغًا أو اختر قالب خطاب أو تقرير أو محضر.',isSheet?'sheet':'doc',button(isSheet?'new-sheet':'new-doc',isSheet?'إنشاء جدول':'إنشاء مستند','plus','primary')));
}
function newOffice(kind,taskId=''){
  const isSheet=kind==='sheets',task=taskById(taskId),templates=isSheet?(state().settings.sheetTemplates||[]):state().settings.docTemplates;
  const options=opt('','فارغ')+(isSheet?opt('task-data','جدول بيانات المهمة'): '')+templates.map(t=>opt(t.id,t.name)).join('');
  showModal(isSheet?'إنشاء جدول جديد':'إنشاء مستند جديد',task?'مرتبط بالمهمة: '+task.name:'حدد الاسم والارتباط أو ابدأ من قالب.','<div class="form-grid">'+formGroup('اسم الملف *','office-name',field('office-name',task?(isSheet?'جدول - ':'مستند - ')+task.name:'','text','required maxlength="180"'),true)+formGroup('الارتباط بمهمة','office-task',select('office-task',taskOptions(taskId)),true)+formGroup('القالب','office-template',select('office-template',options),true)+'</div>','إنشاء وفتح',fd=>{
    const name=String(fd.get('office-name')).trim(),link=String(fd.get('office-task')),tpl=String(fd.get('office-template'));
    if(!name)throw Error('أدخل اسم الملف.');
    let record;
    if(isSheet){
      if(tpl==='task-data'){const linked=taskById(link);record=O.sheetFromRows(name,taskExportRows(linked?[linked]:[]),link);}
      else if(tpl&&templates.some(t=>t.id===tpl)){const source=templates.find(t=>t.id===tpl);record={...C.clone(source.sheet),id:C.id(),name,taskId:link,createdAt:C.now(),updatedAt:C.now()};}
      else record=O.newSheet(name,link);
    }else{
      const template=templates.find(t=>t.id===tpl),linked=taskById(link),values={'التاريخ':C.day(),'المهمة':linked?.name||'','الجهة':linked?ownerName(linked):'','الإجراء':linked?.action||'','الملاحظات':linked?.notes||''};
      const html=template?sanitize(template.html.replace(/\{\{([^}]+)\}\}/g,(_,key)=>h(values[key]??''))):'<p><br></p>';
      record={id:C.id(),name,taskId:link,html,createdAt:C.now(),updatedAt:C.now()};
    }
    store.change('إنشاء',kind,name,s=>s[kind].push(record));openEditor(kind,record.id);
  });
}
function openEditor(kind,id){
  flushEditor();const record=get(kind,id);if(!record)return toast('الملف غير موجود.');
  if($('modal').open)$('modal').close();
  view=kind==='sheets'?'sheetEditor':'docEditor';editing={kind,id,record:C.clone(record)};selected='A1';rangeStart='A1';rangeEnd='A1';dirty=false;editorLogged=false;render();window.scrollTo({top:0,behavior:'instant'});
}
function scheduleSave(){
  dirty=true;statusUI();clearTimeout(saveTimer);saveTimer=setTimeout(()=>flushEditor(),380);
}
function flushEditor(){
  if(!editing||!dirty)return;
  clearTimeout(saveTimer);dirty=false;
  const record=C.clone(editing.record);record.updatedAt=C.now();
  if(!get(editing.kind,editing.id)){toast('الملف لم يعد موجودًا.');return;}
  store.change('تعديل',editing.kind,record.name,s=>{s[editing.kind]=s[editing.kind].map(item=>item.id===editing.id?record:item);},{log:!editorLogged});
  editorLogged=true;editing.record.updatedAt=record.updatedAt;statusUI();
}
function editorHeader(kind){
  const isSheet=kind==='sheets';
  return heading(editing.record.name,isSheet?'محرر جدول الحسابات':'محرر المستندات',button(isSheet?'all-sheets':'all-docs','العودة إلى الملفات','back')+button('save-editor','حفظ الآن','save','primary')+button(isSheet?'export-xlsx':'export-docx',isSheet?'تصدير Excel':'تصدير Word','download')+(isSheet?button('export-sheet-csv','تصدير CSV','download'):button('print-doc','طباعة','print')));
}
function officeTitle(){
  return '<div class="office-title-row"><label for="office-file-name" class="small">اسم الملف</label><input class="field" id="office-file-name" aria-label="اسم الملف" value="'+h(editing.record.name)+'" maxlength="180"><label for="office-link" class="small">ارتباط المهمة</label><select id="office-link" class="select" aria-label="ارتباط المهمة">'+taskOptions(editing.record.taskId)+'</select><span class="save-indicator" id="editor-save-state">تم الحفظ تلقائيًا</span></div>';
}
function sheetPage(){
  return editorHeader('sheets')+'<section class="panel">'+officeTitle()+
  '<div class="office-bar">'+button('sheet-add-row','صف','plus')+button('sheet-add-col','عمود','plus')+button('sheet-clear','مسح الخلايا','trash')+'<span class="office-divider"></span>'+
  button('sheet-bold','عريض','')+button('sheet-italic','مائل','')+button('sheet-underline','تسطير','')+'<label for="cell-color">لون النص</label><input id="cell-color" class="editor-color" type="color" value="#1b3048"><label for="cell-fill">التعبئة</label><input id="cell-fill" class="editor-color" type="color" value="#f5e6bf">'+
  '<select id="cell-align" class="select toolbar-select" aria-label="المحاذاة">'+opt('','المحاذاة')+opt('right','يمين')+opt('center','وسط')+opt('left','يسار')+'</select><select id="cell-format" class="select toolbar-select" aria-label="تنسيق الأرقام">'+opt('','عام')+opt('decimal','رقم عشري')+opt('currency','ريال سعودي')+opt('percent','نسبة مئوية')+opt('date','تاريخ')+'</select>'+
  button('sheet-sum','مجموع','')+button('sheet-template','حفظ كقالب','save')+button('sheet-help','المعادلات','info')+'</div><div class="formula-line"><span id="formula-address" class="formula-address">'+selected+'</span><span class="formula-mark">fx</span><input id="formula-input" class="field" aria-label="قيمة الخلية أو المعادلة" placeholder="اكتب قيمة أو =مجموع(A1:A10)"><button type="button" class="icon-btn" data-action="apply-formula" aria-label="تطبيق القيمة">'+icon('check')+'</button></div>'+
  '<div class="formula-help">تحديد خلية ثم Shift + تحديد خلية أخرى لتنسيق نطاق. لصق نطاق من Excel أو CSV مباشرة في الخلايا.</div><div id="sheet-grid" class="sheet-scroller"></div><div class="sheet-foot"><span id="sheet-dimensions"></span><span id="sheet-selection"></span></div></section>';
}
function selectedCells(){
  const a=O.position(rangeStart),b=O.position(rangeEnd),list=[];
  if(!a||!b)return [selected];
  for(let r=Math.min(a.r,b.r);r<=Math.max(a.r,b.r);r++)for(let c=Math.min(a.c,b.c);c<=Math.max(a.c,b.c);c++)list.push(O.address(r,c));
  return list;
}
const safeColor=value=>/^#[0-9a-f]{6}$/i.test(value||'')?value:'';
function cellStyle(style={}){
  return 'font-weight:'+(style.bold?'700':'400')+'; font-style:'+(style.italic?'italic':'normal')+'; text-decoration:'+(style.underline?'underline':'none')+';'+(safeColor(style.color)?'color:'+style.color+';':'')+(safeColor(style.fill)?'background:'+style.fill+';':'')+(['left','right','center'].includes(style.align)?'text-align:'+style.align+';':'');
}
function renderGrid(){
  const box=$('sheet-grid');if(!box||!editing)return;
  const sheet=editing.record,calculator=O.calculator(sheet),range=new Set(selectedCells()),top=box.scrollTop,left=box.scrollLeft;
  let html='<table class="sheet-table" aria-label="جدول الحسابات"><thead><tr><th></th>'+Array.from({length:sheet.cols},(_,c)=>'<th>'+O.colName(c)+'</th>').join('')+'</tr></thead><tbody>';
  for(let r=0;r<sheet.rows;r++){
    html+='<tr><th>'+(r+1)+'</th>';
    for(let c=0;c<sheet.cols;c++){
      const ref=O.address(r,c),cell=sheet.cells[ref]||{raw:'',style:{}},value=O.display(calculator(ref),cell.style);
      html+='<td data-ref="'+ref+'" class="'+(ref===selected?'selected':range.has(ref)?'in-range':'')+'"><input class="sheet-cell" data-cell="'+ref+'" aria-label="خلية '+ref+'" style="'+h(cellStyle(cell.style))+'" value="'+h(value)+'" title="'+h(value)+'" autocomplete="off"></td>';
    }html+='</tr>';
  }box.innerHTML=html+'</tbody></table>';box.scrollTop=top;box.scrollLeft=left;
  updateFormula();$('sheet-dimensions').textContent=sheet.rows+' صف · '+sheet.cols+' عمود';
}
function updateFormula(){
  const sheet=editing.record,cell=sheet.cells[selected]||{raw:'',style:{}},refs=selectedCells();
  $('formula-address').textContent=refs.length>1?rangeStart+':'+rangeEnd:selected;$('formula-input').value=cell.raw;
  $('sheet-selection').textContent=refs.length+' خلية محددة';
  $('cell-format').value=cell.style?.format||'';$('cell-align').value=cell.style?.align||'';
  $('cell-color').value=safeColor(cell.style?.color)||'#1b3048';$('cell-fill').value=safeColor(cell.style?.fill)||'#ffffff';
}
function selectCell(ref,extend=false){
  if(!extend){rangeStart=ref;rangeEnd=ref;}else rangeEnd=ref;selected=ref;
  const cells=new Set(selectedCells());
  $('sheet-grid').querySelectorAll('[data-ref]').forEach(td=>{td.classList.toggle('selected',td.dataset.ref===ref);td.classList.toggle('in-range',td.dataset.ref!==ref&&cells.has(td.dataset.ref));});
  updateFormula();
}
function setCell(ref,raw,refresh=true){
  const sheet=editing.record;const cell=sheet.cells[ref]||{raw:'',style:{}},value=C.text(raw,5000);
  if(cell.raw===value)return;
  if(value||Object.keys(cell.style||{}).length)sheet.cells[ref]={...cell,raw:value};else delete sheet.cells[ref];
  scheduleSave();
  if(refresh)refreshGridValues();
}
function refreshGridValues(){
  const calc=O.calculator(editing.record),sheet=editing.record;
  $('sheet-grid').querySelectorAll('[data-cell]').forEach(input=>{
    if(input===document.activeElement) return;
    const ref=input.dataset.cell,cell=sheet.cells[ref]||{raw:'',style:{}};
    input.value=O.display(calc(ref),cell.style);input.title=input.value;input.setAttribute('style',cellStyle(cell.style));
  });
  updateFormula();
}
function formatCells(property,value){
  const sheet=editing.record;
  for(const ref of selectedCells()){
    const cell=sheet.cells[ref]||{raw:'',style:{}};
    sheet.cells[ref]={...cell,style:{...cell.style,[property]:value}};
  }
  scheduleSave();refreshGridValues();
}
function pasteGrid(input,event){
  const text=event.clipboardData?.getData('text/plain');if(text==null)return;
  event.preventDefault();const p=O.position(input.dataset.cell),rows=text.replace(/\r\n/g,'\n').split('\n').map(row=>row.split('\t'));
  if(rows.at(-1)?.length===1&&rows.at(-1)[0]==='')rows.pop();
  const width=Math.max(1,...rows.map(r=>r.length));if(p.r+rows.length>500||p.c+width>60)return toast('النطاق يتجاوز 500 صف أو 60 عمودًا.');
  const sheet=editing.record;sheet.rows=Math.max(sheet.rows,p.r+rows.length);sheet.cols=Math.max(sheet.cols,p.c+width);
  rows.forEach((row,r)=>row.forEach((value,c)=>{const ref=O.address(p.r+r,p.c+c),cell=sheet.cells[ref]||{raw:'',style:{}};sheet.cells[ref]={...cell,raw:C.text(value,5000)};}));
  rangeStart=input.dataset.cell;rangeEnd=O.address(p.r+Math.max(0,rows.length-1),p.c+width-1);selected=rangeStart;input.value=sheet.cells[rangeStart]?.raw||'';input.blur();renderGrid();scheduleSave();
}
function docPage(){
  return editorHeader('docs')+'<section class="panel">'+officeTitle()+
  '<div class="office-bar doc-toolbar">'+button('doc-bold','عريض')+button('doc-italic','مائل')+button('doc-underline','تسطير')+
  '<select id="doc-heading" class="select toolbar-select" aria-label="نمط الفقرة">'+opt('p','فقرة')+opt('h1','عنوان رئيسي')+opt('h2','عنوان فرعي')+opt('h3','عنوان صغير')+'</select><select id="doc-size" class="select toolbar-select" aria-label="حجم الخط">'+opt('3','حجم الخط')+opt('2','صغير')+opt('4','متوسط')+opt('5','كبير')+opt('6','أكبر')+'</select>'+
  '<label for="doc-color">اللون</label><input type="color" class="editor-color" id="doc-color" value="#263b52"><span class="office-divider"></span>'+button('doc-right','يمين')+button('doc-center','وسط')+button('doc-left','يسار')+button('doc-justify','ضبط')+button('doc-ul','تعداد نقطي')+button('doc-ol','تعداد رقمي')+button('doc-table','جدول','sheet')+button('doc-fill-data','بيانات المهمة','link')+button('doc-undo','تراجع')+button('doc-redo','إعادة')+button('doc-template','حفظ كقالب','save')+'</div><div class="doc-canvas"><div contenteditable="true" role="textbox" aria-label="محتوى المستند" aria-multiline="true" class="document-paper" id="doc-paper" spellcheck="true">'+sanitize(editing.record.html)+'</div></div><div class="sheet-foot"><span id="doc-count"></span><span>صفحة قابلة للطباعة بحجم A4</span></div></section>';
}
function setupDocEditor(){
  docSelection=null;const paper=$('doc-paper');
  const count=()=>{$('doc-count').textContent=plain(paper.innerHTML).trim().split(/\s+/).filter(Boolean).length+' كلمة';};count();
  paper.addEventListener('input',()=>{updateDoc();count();});
  paper.addEventListener('paste',event=>{event.preventDefault();const html=event.clipboardData.getData('text/html'),text=event.clipboardData.getData('text/plain');document.execCommand('insertHTML',false,html?sanitize(html):h(text).replace(/\n/g,'<br>'));});
  paper.addEventListener('drop',event=>event.preventDefault());
}
function updateDoc(){const paper=$('doc-paper');if(!paper)return;const sanitized=sanitize(paper.innerHTML);if(sanitized.length>2000000){toast('بلغ المستند الحد المسموح للحجم. احفظه كملف جديد.');paper.innerHTML=editing.record.html;return;}editing.record.html=sanitized;$('doc-count').textContent=plain(paper.innerHTML).trim().split(/\s+/).filter(Boolean).length+' كلمة';scheduleSave();}
function docCommand(command,value=null){
  const paper=$('doc-paper');if(!paper)return;
  paper.focus();
  if(docSelection){const sel=window.getSelection();try{sel.removeAllRanges();sel.addRange(docSelection);}catch{}}
  document.execCommand(command,false,value);updateDoc();
}
function requestFile(accept,handler){const input=$('file-input');input.accept=accept;input.value='';fileHandler=handler;input.click();}
function importOffice(kind){
  const isSheet=kind==='sheets';
  requestFile(isSheet?'.xlsx,.csv,.tsv,.txt':'.docx,.html,.htm,.txt',async file=>{
    if(file.size>25e6)throw Error('الملف أكبر من 25 ميغابايت.');
    const name=file.name.replace(/\.[^.]+$/,'');
    let records;
    if(isSheet){
      records=/\.xlsx$/i.test(file.name)?await O.readXlsx(await file.arrayBuffer(),name):[O.sheetFromRows(name,O.parseCSV(await file.text()))];
    }else{
      const html=/\.docx$/i.test(file.name)?await O.readDocx(await file.arrayBuffer()):/\.html?$/i.test(file.name)?await file.text():h(await file.text()).replace(/\n/g,'<br>');
      if(html.length>2e6)throw Error('حجم المستند يتجاوز الحد المسموح.');
      records=[{id:C.id(),name,taskId:'',html:sanitize(html),createdAt:C.now(),updatedAt:C.now()}];
    }
    store.change('استيراد',kind,file.name,s=>s[kind].push(...records));openEditor(kind,records[0].id);toast('تم استيراد '+records.length+' ملف.');
  });
}
function exportOffice(kind,record,format){
  if(!record)return;
  if(format==='csv')download(record.name+'.csv',O.csv(O.sheetValues(record)),'text/csv;charset=utf-8');
  else if(kind==='sheets')download(record.name+'.xlsx',O.xlsx(record),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  else download(record.name+'.docx',O.docx(sanitize(record.html)),'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  toast('تم تجهيز الملف للتنزيل.');
}
function reportSheet(){
  const list=view==='reports'?reportData().list:visibleTasks(),name=(view==='annual'?'إنجازات '+filters.year:'تقرير المهام')+' - '+C.day();
  if(list.length>499){toast('يستوعب الجدول 499 مهمة. قلّل نطاق التقرير بالفلاتر.');return;}
  const sheet=O.sheetFromRows(name,taskExportRows(list));store.change('إنشاء من التقرير','sheets',name,s=>s.sheets.push(sheet));openEditor('sheets',sheet.id);
}
function reportDoc(){
  const name=(view==='annual'?'تقرير الإنجازات '+filters.year:'تقرير الأعمال')+' - '+C.day(),doc={id:C.id(),name,taskId:'',html:sanitize(reportHtml()),createdAt:C.now(),updatedAt:C.now()};
  store.change('إنشاء من التقرير','docs',name,s=>s.docs.push(doc));openEditor('docs',doc.id);
}
function alertRow(n){
  return '<div class="notification '+(n.read?'read':'')+'"><div class="notification-info"><span class="tile-icon '+(n.late?'late':'')+'">'+icon(n.late?'alert':'calendar')+'</span><div><h3>'+h(n.name)+'</h3><p>'+h(n.late?'تجاوز الموعد':'موعد قادم')+' · '+h(n.date)+' · '+(n.kind==='tasks'?'مهمة':'سجل مرجعي')+'</p></div></div><div class="inline-actions">'+button(n.kind==='tasks'?'edit-task':'edit-entity','فتح السجل','edit','light',n.ref)+(!n.read?button('read-alert','تم الاطلاع','check','light',n.id):'')+'</div></div>';
}
function alertsPage(){
  const list=C.alerts(state());
  return heading('التنبيهات','متابعة مواعيد الاستحقاق وانتهاء التراخيص والعقود داخل النظام.',button('read-all-alerts','تحديد الكل كمقروء','check','primary')+button('show-settings','ضبط مدة التنبيه','settings'))+
  '<section class="panel">'+panelHead('التنبيهات الحالية',list.filter(n=>!n.read).length+' غير مقروء','bell')+(list.length?'<div class="panel-body">'+list.map(alertRow).join('')+'</div>':empty('لا توجد مواعيد قريبة','أضف موعد استحقاق لمهمة أو تاريخ انتهاء لسجل مرجعي.','bell'))+'</section>';
}
function settingsPage(){
  const s=state().settings;
  const row=(title,sub,actions='')=>'<div class="settings-row"><div><h3>'+h(title)+'</h3><p>'+h(sub)+'</p></div><div class="row-buttons">'+actions+'</div></div>';
  const panel=(title,subtitle,ico,actions,body)=>'<section class="panel">'+panelHead(title,subtitle,ico,actions)+'<div class="settings-box">'+body+'</div></section>';
  return heading('الإعدادات','خصص مساحة العمل، وأدر النسخ الاحتياطية والبيانات وقوالب العمل.',button('trash-view','سلة المحذوفات','trash')+button('backup','تنزيل نسخة احتياطية','download','primary'))+'<div class="settings-grid">'+
  panel('مساحة العمل والتنبيهات','تخصيص الاسم ومدة التذكير','settings',button('edit-settings','تعديل','edit'),row(s.name,'اسم مساحة العمل')+row('التذكير قبل '+s.reminderDays+' أيام','تنبيهات داخل الموقع عند المواعيد القريبة')+row('التقويم الميلادي','توقيت الرياض'))+
  panel('النسخ الاحتياطي والاستعادة','نسخة كاملة تشمل المهام والملفات والإعدادات','shield','', '<div class="notice blue">تحفظ البيانات في قاعدة المتصفح محليًا، وتُحفظ نسخة استرجاع سابقة عند أول تغيير في يوم جديد. انسخ بياناتك احتياطيًا خارج المتصفح بشكل دوري.</div><div class="toolbar">'+button('backup','تنزيل نسخة كاملة','download','primary')+button('restore-backup','استيراد واستعادة','upload')+button('restore-auto','استرجاع النسخة التلقائية','restore')+'</div>')+
  panel('الأقسام الإدارية','إضافة أقسام أو تعديل مسمياتها','briefcase',button('new-section','قسم جديد','plus'),s.sections.map(x=>row(x.name,state().tasks.filter(t=>t.section===x.id).length+' مهمة',iconButton('edit-section','تعديل القسم','edit',x.id)+iconButton('remove-section','حذف القسم','trash',x.id,'red'))).join(''))+
  panel('الحقول المخصصة','إضافة حقول مشتركة لجميع المهام','list',button('new-field','حقل جديد','plus'),s.fields.length?s.fields.map(f=>row(f.name,({text:'نص',number:'رقم',date:'تاريخ',choice:'خيارات'})[f.type]+(f.required?' · إلزامي':''),iconButton('edit-field','تعديل الحقل','edit',f.id)+iconButton('remove-field','حذف الحقل','trash',f.id,'red'))).join(''):'<p class="small">لم تُضف حقولًا مخصصة بعد.</p>')+
  panel('قوالب المهام','تعبئة اسم وتصنيف وجهة وإجراء تلقائيًا','spark',button('new-task-template','قالب جديد','plus'),s.taskTemplates.map(t=>row(t.name,sectionName(t.section)+' · '+t.owner,iconButton('edit-task-template','تعديل القالب','edit',t.id)+iconButton('remove-task-template','حذف القالب','trash',t.id,'red'))).join(''))+
  panel('قوالب المستندات والجداول','ابدأ من خطاب أو تقرير أو جدول محفوظ','doc',button('new-doc-template','قالب مستند','plus'),s.docTemplates.map(t=>row(t.name,'قالب مستند',iconButton('edit-doc-template','تعديل القالب','edit',t.id)+iconButton('remove-doc-template','حذف القالب','trash',t.id,'red'))).join('')+(s.sheetTemplates||[]).map(t=>row(t.name,'قالب جدول',iconButton('remove-sheet-template','حذف القالب','trash',t.id,'red'))).join('')+'<p class="small">يمكن حفظ أي جدول أو مستند كقالب من محرره.</p>')+
  panel('سلة المحذوفات وسجل العمليات','متابعة التغييرات واستعادة السجلات','history','',row('السجلات في السلة',state().trash.length+' سجل',button('trash-view','فتح السلة','trash'))+row('سجل العمليات',state().log.length+' عملية',button('log-view','عرض السجل','history')))+
  panel('المستخدم والصلاحيات','الوضع الحالي مخصص للمالك','shield','','<div class="settings-row"><div><h3>المالك</h3><p>صلاحية كاملة على جميع البيانات</p></div><span class="tag tag-done">نشط</span></div><p class="small">البنية تتضمن هوية منفذ الإجراء ومجموعات صلاحيات للمالك والمدير والمحرر والقارئ. تشغيل عدة مستخدمين مستقلين يتطلب مصادقة وتخزينًا مشتركًا على خادم.</p>')+'</div>';
}
function settingDialog(){
  const s=state().settings;
  showModal('تعديل الإعدادات','','<div class="form-grid">'+formGroup('اسم مساحة العمل','workspace-name',field('workspace-name',s.name,'text','required maxlength="60"'),true)+formGroup('عدد أيام التذكير','reminder-days',field('reminder-days',s.reminderDays,'number','min="1" max="60" required'),true)+'</div>','حفظ الإعدادات',fd=>{
    const name=String(fd.get('workspace-name')).trim(),days=Number(fd.get('reminder-days'));if(!name||!Number.isInteger(days)||days<1||days>60)throw Error('تأكد من الاسم وعدد الأيام.');
    store.change('تعديل','settings','إعدادات مساحة العمل',s=>{s.settings.name=name;s.settings.reminderDays=days;},{permission:'settings'});render();toast('تم تحديث الإعدادات.');
  });
}
function sectionDialog(id=''){
  const original=state().settings.sections.find(s=>s.id===id);
  showModal(id?'تعديل القسم':'إضافة قسم','تظهر الأقسام المخصصة في القائمة والمهام والتقارير.','<div class="form-grid">'+formGroup('اسم القسم','section-name',field('section-name',original?.name||'','text','required maxlength="100"'),true)+'</div>','حفظ القسم',fd=>{
    const name=String(fd.get('section-name')).trim();if(!name||state().settings.sections.some(s=>s.id!==id&&C.normalize(s.name)===C.normalize(name)))throw Error('أدخل اسم قسم مختلفًا.');
    store.change('تعديل','settings',name,s=>{if(original)s.settings.sections=s.settings.sections.map(x=>x.id===id?{...x,name}:x);else s.settings.sections.push({id:C.id(),name,icon:'briefcase',entityType:'department'});},{permission:'settings'});render();
  });
}
function fieldDialog(id=''){
  const original=state().settings.fields.find(f=>f.id===id);
  const types=[['text','نص'],['number','رقم'],['date','تاريخ'],['choice','قائمة خيارات']];
  showModal(id?'تعديل الحقل':'إضافة حقل مخصص','يظهر في نموذج المهمة والتصدير والبحث.','<div class="form-grid">'+
  formGroup('اسم الحقل','custom-name',field('custom-name',original?.name||'','text','required maxlength="80"'))+
  formGroup('نوع الحقل','custom-type',select('custom-type',types.map(t=>opt(t[0],t[1],original?.type||'text')).join('')))+
  formGroup('الخيارات (عند اختيار قائمة)','custom-options',area('custom-options',(original?.options||[]).join('\n'),'placeholder="كل خيار في سطر مستقل"'),true)+
  '<label class="full"><input name="custom-required" type="checkbox" '+(original?.required?'checked':'')+'> حقل إلزامي</label></div>','حفظ الحقل',fd=>{
    const name=String(fd.get('custom-name')).trim(),type=String(fd.get('custom-type')),options=String(fd.get('custom-options')).split(/\n/).map(s=>s.trim()).filter(Boolean);
    if(!name||state().settings.fields.some(f=>f.id!==id&&C.normalize(f.name)===C.normalize(name))||type==='choice'&&!options.length)throw Error('أدخل اسمًا مميزًا وخيارات عند اختيار قائمة.');
    const next={id:original?.id||C.id(),name,type,options,required:fd.has('custom-required')};
    store.change('تعديل','settings',name,s=>{if(original)s.settings.fields=s.settings.fields.map(f=>f.id===id?next:f);else s.settings.fields.push(next);},{permission:'settings'});render();
  });
}
function taskTemplateDialog(id=''){
  const t=state().settings.taskTemplates.find(t=>t.id===id);
  showModal(id?'تعديل قالب المهمة':'قالب مهمة جديد','يُعبّئ النموذج عند اختياره.','<div class="form-grid">'+
  formGroup('اسم القالب / المهمة','tpl-name',field('tpl-name',t?.name,'text','required maxlength="200"'),true)+
  formGroup('التصنيف','tpl-section',select('tpl-section',sectionOptions(t?.section||state().settings.sections[0].id)))+
  formGroup('الجهة المسؤولة','tpl-owner',field('tpl-owner',t?.owner,'text','required maxlength="180"'))+
  formGroup('الإجراء','tpl-action',area('tpl-action',t?.action,'maxlength="2000"'),true)+'</div>','حفظ القالب',fd=>{
    const next={id:t?.id||C.id(),name:String(fd.get('tpl-name')).trim(),section:String(fd.get('tpl-section')),owner:String(fd.get('tpl-owner')).trim(),action:String(fd.get('tpl-action'))};if(!next.name||!next.owner)throw Error('أدخل اسم القالب والجهة.');
    store.change('تعديل','settings',next.name,s=>{if(t)s.settings.taskTemplates=s.settings.taskTemplates.map(x=>x.id===id?next:x);else s.settings.taskTemplates.push(next);},{permission:'settings'});render();
  });
}
function docTemplateDialog(id=''){
  const t=state().settings.docTemplates.find(t=>t.id===id);
  showModal(id?'تعديل قالب المستند':'قالب مستند جديد','استخدم متغيرات {{التاريخ}} و{{المهمة}} و{{الجهة}} و{{الإجراء}} و{{الملاحظات}} لتعبئة البيانات المرتبطة.','<div class="form-grid">'+formGroup('اسم القالب','doc-tpl-name',field('doc-tpl-name',t?.name,'text','required maxlength="180"'),true)+
  formGroup('محتوى القالب','doc-tpl-body','<div class="field" id="doc-tpl-body" contenteditable="true" role="textbox" aria-label="محتوى القالب" style="min-height:220px;line-height:1.8">'+sanitize(t?.html||'<h1>عنوان المستند</h1><p>التاريخ: {{التاريخ}}</p><p>{{المهمة}}</p>')+'</div>',true)+'</div>','حفظ القالب',fd=>{
    const name=String(fd.get('doc-tpl-name')).trim(),html=sanitize($('doc-tpl-body').innerHTML);if(!name)throw Error('أدخل اسم القالب.');
    const next={id:t?.id||C.id(),name,html};store.change('تعديل','settings',name,s=>{if(t)s.settings.docTemplates=s.settings.docTemplates.map(x=>x.id===id?next:x);else s.settings.docTemplates.push(next);},{permission:'settings'});render();
  });
}
function removeSetting(kind,id){
  const item=(state().settings[kind]||[]).find(x=>x.id===id);if(!item)return;
  if(kind==='sections'){
    if(state().settings.sections.length<=1)return toast('يجب بقاء قسم واحد على الأقل.');
    if(state().tasks.some(t=>t.section===id)||state().trash.some(t=>t.collection==='tasks'&&t.record.section===id)||state().settings.taskTemplates.some(t=>t.section===id))return toast('القسم مستخدم في مهام أو قوالب. غيّر ارتباطها أولًا.');
  }
  confirm('حذف من الإعدادات','هل تريد حذف «'+item.name+'»؟'+(kind==='fields'?' ستبقى القيم القديمة محفوظة داخل المهام.':''),'حذف',()=>{
    store.change('حذف','settings',item.name,s=>{s.settings[kind]=s.settings[kind].filter(x=>x.id!==id);},{permission:'settings'});render();
  },true);
}
function saveEditorTemplate(){
  flushEditor();const e=editing,original=e.record;
  showModal('حفظ كقالب','يظهر القالب ضمن خيارات إنشاء الملفات.','<div class="form-grid">'+formGroup('اسم القالب','template-name',field('template-name',original.name,'text','required maxlength="180"'),true)+'</div>','حفظ القالب',fd=>{
    const name=String(fd.get('template-name')).trim();if(!name)throw Error('أدخل اسم القالب.');
    store.change('إضافة قالب','settings',name,s=>{if(e.kind==='sheets'){s.settings.sheetTemplates??=[];s.settings.sheetTemplates.push({id:C.id(),name,sheet:{...C.clone(original),taskId:''}});}else s.settings.docTemplates.push({id:C.id(),name,html:sanitize(original.html)});},{permission:'settings'});toast('تم حفظ القالب.');
  });
}
async function restoreFile(){
  requestFile('.json',async file=>{
    if(file.size>60e6)throw Error('حجم النسخة أكبر من الحد المسموح.');
    const backup=JSON.parse(await file.text());if(backup.format!=='crm-idara-backup'||backup.version!==1)throw Error('صيغة النسخة غير مدعومة.');
    const restored=C.validate(backup.data);
    showModal('استيراد نسخة احتياطية','تحتوي النسخة على '+restored.tasks.length+' مهمة و'+(restored.sheets.length+restored.docs.length)+' ملف.','<div class="notice">يفضّل تنزيل نسخة من بياناتك الحالية قبل الاستعادة. الدمج يضيف السجلات الجديدة ويحافظ على السجلات الموجودة. الاستبدال يعيد جميع البيانات والإعدادات إلى حالة النسخة.</div><label class="settings-row"><span>دمج البيانات</span><input type="radio" name="restore-mode" value="merge" checked></label><label class="settings-row"><span>استبدال جميع البيانات</span><input type="radio" name="restore-mode" value="replace"></label>','متابعة',fd=>{
      const replace=fd.get('restore-mode')==='replace';
      if(replace){
        confirm('استبدال جميع البيانات','سيتم استبدال البيانات الحالية بالنسخة المختارة، مع حفظ نسخة استرجاع من الحالة السابقة.','استبدال البيانات',()=>{store.replace(restored);navigate('dashboard');toast('تمت استعادة النسخة الاحتياطية.');},true);
      }else{const count=store.merge(restored);render();toast('تم دمج '+count+' سجل جديدًا.');}
    });
  });
}
function autoRestore(){
  store.recovery().then(data=>{
    if(!data)return toast('لا تتوفر نسخة استرجاع تلقائية بعد.');
    const restored=C.validate(data);
    confirm('استرجاع نسخة تلقائية','تم حفظ نسخة '+C.day(restored.updatedAt)+' قبل التغيير. ستستبدل البيانات الحالية بهذه النسخة.','استرجاع النسخة',()=>{store.replace(restored);navigate('dashboard');toast('تم استرجاع النسخة.');},true);
  }).catch(error=>toast(error.message));
}
function trashPage(){
  const trash=state().trash;
  return heading('سلة المحذوفات','استعد المهام والسجلات والملفات المحذوفة، أو احذفها نهائيًا.',button('show-settings','العودة إلى الإعدادات','back'))+
  '<section class="panel">'+panelHead('السجلات المحذوفة',trash.length+' سجل قابل للاستعادة','trash')+(trash.length?'<div class="panel-body">'+trash.map(item=>'<div class="settings-row"><div><h3>'+h(item.record.name)+'</h3><p>'+h(collectionNames[item.collection])+' · تاريخ الحذف '+h(C.day(item.deletedAt))+'</p></div><div class="inline-actions">'+button('restore-record','استعادة','restore','light',item.id)+button('purge-record','حذف نهائي','trash','danger',item.id)+'</div></div>').join('')+'</div>':empty('سلة المحذوفات فارغة','تظهر فيها السجلات المحذوفة لتتمكن من استعادتها.','trash'))+'</section>';
}
function logPage(){
  return heading('سجل العمليات','سجل زمني للإنشاء والتعديل والإقفال والحذف والاستعادة والاستيراد.',button('export-log','تصدير السجل','download'))+
  '<section class="panel">'+panelHead('أحدث العمليات','يحتفظ النظام بآخر 2000 عملية','history')+'<div style="padding:0 20px 14px;max-width:480px">'+searchBox('log-search','ابحث في سجل العمليات…',logQuery)+'</div><div id="log-results"></div></section>';
}
function renderLog(){
  const node=$('log-results');if(!node)return;
  const list=state().log.filter(l=>C.normalize([l.action,l.label,collectionNames[l.kind],state().users.find(u=>u.id===l.actorId)?.name].join(' ')).includes(C.normalize(logQuery)));
  node.innerHTML=list.length?'<div class="panel-body"><div class="group-title">'+list.length+' عملية</div>'+list.slice(0,150).map(l=>'<div class="log-row"><span class="date-text">'+h(C.day(l.at))+' '+h(new Date(l.at).toLocaleTimeString('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit'}))+'</span><span><strong>'+h(l.action)+'</strong> · '+h(collectionNames[l.kind]||l.kind)+'</span><span>'+h(l.label)+'</span><span>'+h(state().users.find(u=>u.id===l.actorId)?.name||'المستخدم')+'</span></div>').join('')+(list.length>150?'<p class="small">يُعرض أول 150 سجلًا. استخدم البحث أو التصدير لبقية السجلات.</p>':'')+'</div>':empty('لا توجد عمليات مطابقة','تظهر العمليات تلقائيًا عند حفظ التغييرات.','history');
}
function searchPage(){
  return heading('البحث الشامل','ابحث في المهام والبيانات المرجعية والجداول ومحتوى المستندات.',button('all-tasks','متابعة الأعمال','list'))+
  '<section class="panel">'+panelHead('البحث في مساحة العمل','ابحث بكلمة أو أكثر عبر جميع الأقسام','search')+'<div style="padding:0 20px 17px">'+searchBox('global-search-input','اكتب اسم مهمة أو جهة أو كلمة من مستند…',searchQuery)+'</div><div id="global-results"></div></section>';
}
function renderSearch(){
  const node=$('global-results');if(!node)return;
  const q=C.normalize(searchQuery);if(!q){node.innerHTML=empty('ما الذي تبحث عنه؟','ستظهر النتائج حسب نوع السجل، ويمكنك فتحها من القائمة.','search');return;}
  const terms=q.split(/\s+/),matches=value=>terms.every(term=>C.normalize(value).includes(term));
  const results=[];
  for(const t of C.tasksFor(state(),{q:searchQuery}))results.push([t.name,sectionName(t.section)+' · '+ownerName(t),'edit-task',t.id,'list']);
  for(const e of state().entities)if(matches([e.name,e.reference,e.contact,e.notes,e.expiry].join(' ')))results.push([e.name,typeName(e.type),'edit-entity',e.id,'book']);
  for(const s of state().sheets)if(matches([s.name,taskName(s.taskId),...Object.values(s.cells).map(c=>c.raw)].join(' ')))results.push([s.name,'جدول حسابات','open-sheet',s.id,'sheet']);
  for(const d of state().docs)if(matches([d.name,taskName(d.taskId),plain(d.html)].join(' ')))results.push([d.name,'مستند','open-doc',d.id,'doc']);
  for(const t of state().settings.sections)if(matches(t.name))results.push([t.name,'قسم أعمال','open-section',t.id,'briefcase']);
  for(const kind of ['fields','taskTemplates','docTemplates','sheetTemplates'])for(const item of state().settings[kind]||[])if(matches([item.name,item.owner,item.action,plain(item.html||'')].join(' ')))results.push([item.name,'الإعدادات والقوالب','show-settings',item.id,'settings']);
  for(const t of state().trash)if(matches([t.record.name,collectionNames[t.collection]].join(' ')))results.push([t.record.name,'سلة المحذوفات','trash-view',t.id,'trash']);
  for(const l of state().log)if(matches([l.action,l.label].join(' ')))results.push([l.label,'سجل العمليات · '+l.action,'log-view',l.id,'history']);
  node.innerHTML='<div class="filter-count">'+results.length+' نتيجة</div>'+(results.length?'<div class="search-results">'+results.slice(0,150).map(r=>'<div class="result"><div class="panel-title"><span class="tile-icon blue">'+icon(r[4])+'</span><div><h3>'+h(r[0])+'</h3><p>'+h(r[1])+'</p></div></div>'+button(r[2],'فتح','edit','light',r[3])+'</div>').join('')+'</div>':empty('لا توجد نتائج مطابقة','جرّب كلمة مختلفة أو جزءًا من الاسم.','search'));
}
function copyRecord(kind,id){
  const record=get(kind,id);if(!record)return;
  const copy={...C.clone(record),id:C.id(),name:record.name+' - نسخة',createdAt:C.now(),updatedAt:C.now()};
  store.change('نسخ',kind,copy.name,s=>s[kind].push(copy));openEditor(kind,copy.id);
}
function showFormulaHelp(){
  showModal('المعادلات المتاحة','استخدم عنوان الخلية مثل A1 أو النطاق A1:A5.','<div class="notice blue">يدعم المحرر الحسابات + - * / ^ والمقارنات والنسب المئوية، مع أسماء دوال عربية أو إنجليزية.</div><div class="list-stack">'+[['=مجموع(A1:A5)','جمع الأرقام'],['=متوسط(A1:A5)','المتوسط'],['=أكبر(B1:B9)','أكبر قيمة'],['=أصغر(B1:B9)','أصغر قيمة'],['=عدد(A1:A7)','عدد القيم الرقمية'],['=إذا(A1>0,"نعم","لا")','شرط'],['=تقريب(A1,2)','تقريب الرقم'],['=عدد_شرطي(A1:A10,">5")','عدّ وفق شرط'],['=جمع_شرطي(A1:A5,">0",B1:B5)','جمع وفق شرط'],['=دمج(A1," ",B1)','دمج النصوص']].map(([formula,label])=>'<div class="settings-row"><span>'+h(label)+'</span><code dir="ltr">'+h(formula)+'</code></div>').join('')+'</div>');
}
function runAction(action,id){
  switch(action){
    case 'all-tasks':return navigate('tasks');case 'all-annual':return navigate('annual');case 'all-alerts':return navigate('alerts');
    case 'all-sheets':return navigate('sheets');case 'all-docs':return navigate('docs');case 'show-settings':return navigate('settings');
    case 'trash-view':return navigate('trash');case 'log-view':return navigate('log');
    case 'filter-status':return navigate('tasks',{status:id});case 'overdue':return navigate('tasks',{overdue:true});
    case 'open-section':return navigate('tasks',{section:id});case 'choose-section':filters.section=id;filters.page=1;return render();
    case 'reset-task-filters':{const year=filters.year;filters={...setDefaultFilters(),year};return render();}
    case 'prev-page':filters.page--;return renderTaskResults();case 'next-page':filters.page++;return renderTaskResults();
    case 'new-task':return taskDialog();case 'edit-task':return taskDialog('edit',id);case 'copy-task':return taskDialog('copy',id);case 'finish-task':return finishTask(id);case 'trash-task':return deleteRecord('tasks',id);
    case 'export-tasks':return exportTasks();case 'print-tasks':return printHTML('<h1>سجل الإنجازات '+h(filters.year)+'</h1>'+taskTable(visibleTasks(),true));
    case 'report-sheet':return reportSheet();case 'report-doc':return reportDoc();case 'print-report':return printHTML(reportHtml());
    case 'entity-type':entityType=id;libraryQuery='';return render();
    case 'new-entity':return entityDialog();case 'edit-entity':return entityDialog(id);case 'trash-entity':return deleteRecord('entities',id);
    case 'entity-tasks':{const list=state().tasks.filter(t=>[t.ownerId,t.branchId,t.relatedId].includes(id));return showModal('المهام المرتبطة',entityName(id),list.length?'<div class="list-stack">'+list.map(t=>'<div class="settings-row"><span>'+h(t.name)+'</span>'+button('edit-task','فتح','edit','light',t.id)+'</div>').join('')+'</div>':empty('لا توجد مهام مرتبطة','اختر هذا السجل في نموذج المهمة.','link'));}
    case 'export-entities':return download('دليل-البيانات.csv',O.csv([['الاسم','النوع','المرجع','التواصل','تاريخ الانتهاء','الملاحظات'],...filteredEntities().map(e=>[e.name,typeName(e.type),e.reference,e.contact,e.expiry,e.notes])]),'text/csv;charset=utf-8');
    case 'new-sheet':return newOffice('sheets');case 'new-doc':return newOffice('docs');case 'new-linked-sheet':return newOffice('sheets',id);case 'new-linked-doc':return newOffice('docs',id);
    case 'open-sheet':return openEditor('sheets',id);case 'open-doc':return openEditor('docs',id);case 'copy-sheet':return copyRecord('sheets',id);case 'copy-doc':return copyRecord('docs',id);
    case 'trash-sheet':return deleteRecord('sheets',id);case 'trash-doc':return deleteRecord('docs',id);case 'import-sheet':return importOffice('sheets');case 'import-doc':return importOffice('docs');
    case 'quick-xlsx':return exportOffice('sheets',get('sheets',id),'xlsx');case 'quick-docx':return exportOffice('docs',get('docs',id),'docx');
    case 'save-editor':flushEditor();return toast('تم طلب حفظ التغييرات.');
    case 'export-xlsx':flushEditor();return exportOffice('sheets',editing.record,'xlsx');case 'export-sheet-csv':flushEditor();return exportOffice('sheets',editing.record,'csv');
    case 'export-docx':flushEditor();return exportOffice('docs',editing.record,'docx');case 'print-doc':flushEditor();return printHTML(sanitize(editing.record.html));
    case 'sheet-add-row':if(editing.record.rows>=500)return toast('بلغت الحد الأقصى 500 صف.');editing.record.rows++;scheduleSave();return renderGrid();
    case 'sheet-add-col':if(editing.record.cols>=60)return toast('بلغت الحد الأقصى 60 عمودًا.');editing.record.cols++;scheduleSave();return renderGrid();
    case 'sheet-clear':for(const ref of selectedCells())delete editing.record.cells[ref];scheduleSave();return refreshGridValues();
    case 'sheet-bold':return formatCells('bold',!editing.record.cells[selected]?.style?.bold);
    case 'sheet-italic':return formatCells('italic',!editing.record.cells[selected]?.style?.italic);
    case 'sheet-underline':return formatCells('underline',!editing.record.cells[selected]?.style?.underline);
    case 'sheet-sum':{const p=O.position(selected);if(p.r<1)return toast('اختر خلية أسفل الأرقام.');return setCell(selected,'=مجموع('+O.address(0,p.c)+':'+O.address(p.r-1,p.c)+')');}
    case 'sheet-help':return showFormulaHelp();case 'apply-formula':return setCell(selected,$('formula-input').value);
    case 'sheet-template':case 'doc-template':return saveEditorTemplate();
    case 'doc-bold':return docCommand('bold');case 'doc-italic':return docCommand('italic');case 'doc-underline':return docCommand('underline');
    case 'doc-right':return docCommand('justifyRight');case 'doc-center':return docCommand('justifyCenter');case 'doc-left':return docCommand('justifyLeft');case 'doc-justify':return docCommand('justifyFull');
    case 'doc-ul':return docCommand('insertUnorderedList');case 'doc-ol':return docCommand('insertOrderedList');case 'doc-undo':return docCommand('undo');case 'doc-redo':return docCommand('redo');
    case 'doc-table':return docCommand('insertHTML','<table><tbody>'+Array.from({length:3},()=>'<tr><td><br></td><td><br></td><td><br></td></tr>').join('')+'</tbody></table><p><br></p>');
    case 'doc-fill-data':{const task=taskById(editing.record.taskId);if(!task)return toast('اختر مهمة مرتبطة أولًا.');return docCommand('insertHTML','<p><strong>المهمة:</strong> '+h(task.name)+'</p><p><strong>الجهة:</strong> '+h(ownerName(task))+'</p><p><strong>الإجراء:</strong> '+h(task.action)+'</p><p><strong>الحالة:</strong> '+h(statusName(task.status))+'</p>');}
    case 'read-alert':store.change('اطلاع','alerts',id,s=>{if(!s.dismissed.includes(id))s.dismissed.push(id);},{log:false});return render();
    case 'read-all-alerts':store.change('اطلاع','alerts','جميع التنبيهات',s=>{s.dismissed=[...new Set([...s.dismissed,...C.alerts(s).map(n=>n.id)])];},{log:false});return render();
    case 'edit-settings':return settingDialog();case 'new-section':return sectionDialog();case 'edit-section':return sectionDialog(id);case 'remove-section':return removeSetting('sections',id);
    case 'new-field':return fieldDialog();case 'edit-field':return fieldDialog(id);case 'remove-field':return removeSetting('fields',id);
    case 'new-task-template':return taskTemplateDialog();case 'edit-task-template':return taskTemplateDialog(id);case 'remove-task-template':return removeSetting('taskTemplates',id);
    case 'new-doc-template':return docTemplateDialog();case 'edit-doc-template':return docTemplateDialog(id);case 'remove-doc-template':return removeSetting('docTemplates',id);case 'remove-sheet-template':return removeSetting('sheetTemplates',id);
    case 'backup':flushEditor();download('CRM-نسخة-احتياطية-'+C.day()+'.json',JSON.stringify(store.backup(),null,2),'application/json;charset=utf-8');return toast('تم تجهيز النسخة الاحتياطية الكاملة.');
    case 'restore-backup':return restoreFile();case 'restore-auto':return autoRestore();
    case 'restore-record':store.change('استعادة','system','استعادة سجل',s=>C.restoreRecord(s,id),{log:false});render();return toast('تمت استعادة السجل.');
    case 'purge-record':{const item=state().trash.find(t=>t.id===id);if(!item)return;return confirm('حذف نهائي','سيُحذف «'+item.record.name+'» نهائيًا من السلة.','حذف نهائي',()=>{
      store.change('حذف نهائي',item.collection,item.record.name,s=>{s.trash=s.trash.filter(t=>t.id!==id);if(item.collection==='tasks')for(const kind of ['docs','sheets'])for(const file of s[kind])if(file.taskId===item.record.id)file.taskId='';},{permission:'delete'});render();toast('تم الحذف النهائي.');
    },true);}
    case 'export-log':return download('سجل-العمليات.csv',O.csv([['التاريخ والوقت','العملية','النوع','السجل','المستخدم'],...state().log.map(l=>[l.at,l.action,collectionNames[l.kind],l.label,state().users.find(u=>u.id===l.actorId)?.name||''])]),'text/csv;charset=utf-8');
    case 'close-modal':return $('modal').close();case 'cancel-confirm':return $('confirmation').close();
  }
}
document.addEventListener('click',event=>{
  const nav=event.target.closest('[data-nav]');if(nav){navigate(nav.dataset.nav);return;}
  const action=event.target.closest('[data-action]');if(action){try{const result=runAction(action.dataset.action,action.dataset.id||'');if(result?.catch)result.catch(error=>toast(error.message));}catch(error){toast(error.message);}return;}
  const input=event.target.closest('[data-cell]');if(input&&view==='sheetEditor'){selectCell(input.dataset.cell,event.shiftKey||extendSelection);extendSelection=false;}
});
document.addEventListener('submit',event=>{
  if(event.target.id!=='modal-form')return;
  event.preventDefault();const handler=dialogSubmit;if(!handler)return;
  try{handler(new FormData(event.target));if($('modal').open)$('modal').close();}
  catch(error){formError(error);}
});
$('confirmation').addEventListener('close',()=>{confirmSubmit=null;});
$('confirm-button').addEventListener('click',()=>{const handler=confirmSubmit;$('confirmation').close();try{handler?.();}catch(error){toast(error.message);}});
$('file-input').addEventListener('change',async event=>{
  const file=event.target.files[0],handler=fileHandler;fileHandler=null;event.target.value='';
  if(file&&handler)try{await handler(file);}catch(error){toast('تعذر استيراد الملف: '+error.message);}
});
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.id==='task-search'){filters.q=input.value;filters.page=1;renderTaskResults();}
  if(input.id==='entity-search'){libraryQuery=input.value;renderEntityResults();}
  if(input.id==='library-search'){libraryQuery=input.value;renderLibrary();}
  if(input.id==='global-search-input'){searchQuery=input.value;renderSearch();}
  if(input.id==='log-search'){logQuery=input.value;renderLog();}
  if(input.id==='office-file-name'&&editing&&input.value.trim()){editing.record.name=C.text(input.value.trim(),180);scheduleSave();}
  if(input.id==='task-owner'&&$('task-owner-id'))$('task-owner-id').value='';
  if(input.matches('[data-cell]')&&editing?.kind==='sheets')setCell(input.dataset.cell,input.value,false);
});
document.addEventListener('change',event=>{
  const input=event.target;
  if(input.id==='task-section-filter'){filters.section=input.value;filters.page=1;render();}
  if(input.id==='task-status-filter'){filters.status=input.value;filters.overdue=false;filters.page=1;renderTaskResults();}
  if(input.id==='task-sort'){filters.sort=input.value;filters.page=1;renderTaskResults();}
  if(input.id==='task-year'){filters.year=input.value;filters.page=1;render();}
  if(input.id==='report-section'){filters.section=input.value;render();}
  if(input.id==='report-year'){filters.year=input.value;render();}
  if(input.id==='task-template'&&input.value){const t=state().settings.taskTemplates.find(t=>t.id===input.value);if(t){$('task-name').value=t.name;$('task-section').value=t.section;$('task-owner-id').value='';$('task-owner').value=t.owner;$('task-action').value=t.action;}}
  if(input.id==='task-owner-id'&&input.value)$('task-owner').value=entityName(input.value);
  if(input.id==='task-status')$('task-closed').value=input.value==='done'?C.day():'عند الإقفال';
  if(input.id==='office-link'&&editing){editing.record.taskId=input.value;scheduleSave();}
  if(input.id==='office-file-name'&&editing){input.value=editing.record.name;const title=$('view').querySelector('h1');if(title)title.textContent=editing.record.name;}
  if(input.id==='cell-color')formatCells('color',input.value);if(input.id==='cell-fill')formatCells('fill',input.value);
  if(input.id==='cell-format')formatCells('format',input.value);if(input.id==='cell-align')formatCells('align',input.value);
  if(input.id==='doc-heading')docCommand('formatBlock',input.value);if(input.id==='doc-size')docCommand('fontSize',input.value);if(input.id==='doc-color')docCommand('foreColor',input.value);
});
document.addEventListener('focusin',event=>{
  const input=event.target;if(!input.matches('[data-cell]')||view!=='sheetEditor')return;
  if(selected!==input.dataset.cell)selectCell(input.dataset.cell,extendSelection);input.value=editing.record.cells[input.dataset.cell]?.raw||'';
});
document.addEventListener('focusout',event=>{
  const input=event.target;if(!input.matches('[data-cell]')||view!=='sheetEditor')return;
  const ref=input.dataset.cell;setCell(ref,input.value,false);
  input.value=O.display(O.calculator(editing.record)(ref),editing.record.cells[ref]?.style);refreshGridValues();
});
document.addEventListener('paste',event=>{if(view==='sheetEditor'&&event.target.matches('[data-cell]'))pasteGrid(event.target,event);if(event.target.closest('#doc-tpl-body')){event.preventDefault();const html=event.clipboardData.getData('text/html');document.execCommand('insertHTML',false,html?sanitize(html):h(event.clipboardData.getData('text/plain')).replace(/\n/g,'<br>'));}});
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();navigate('search');return;}
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='s'&&editing){event.preventDefault();flushEditor();toast('تم طلب حفظ التغييرات.');return;}
  if(view==='sheetEditor'&&event.target.id==='formula-input'&&event.key==='Enter'){event.preventDefault();setCell(selected,event.target.value);return;}
  if(view==='sheetEditor'&&event.target.matches('[data-cell]')&&['Enter','Tab'].includes(event.key)){
    event.preventDefault();const p=O.position(event.target.dataset.cell),r=Math.max(0,Math.min(editing.record.rows-1,p.r+(event.key==='Enter'?(event.shiftKey?-1:1):0))),c=Math.max(0,Math.min(editing.record.cols-1,p.c+(event.key==='Tab'?(event.shiftKey?-1:1):0)));
    $('sheet-grid').querySelector('[data-cell="'+O.address(r,c)+'"]')?.focus();
  }
});
document.addEventListener('selectionchange',()=>{
  if(view!=='docEditor')return;const selection=window.getSelection(),paper=$('doc-paper');
  if(selection?.rangeCount&&paper?.contains(selection.anchorNode))docSelection=selection.getRangeAt(0).cloneRange();
});
document.addEventListener('mousedown',event=>{if(event.target.closest('[data-cell]'))extendSelection=event.shiftKey;if(event.target.closest('.doc-toolbar button'))event.preventDefault();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushEditor();});
window.addEventListener('beforeunload',event=>{flushEditor();if(store.mode!=='memory'&&store.savedRevision<state().revision){event.preventDefault();event.returnValue='';}});
window.addEventListener('afterprint',()=>{$('print-area').hidden=true;});
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
store.onStatus=statusUI;
store.onChange=()=>{navUI();statusUI();};
store.init().then(()=>{render();setInterval(()=>{navUI();if(view==='alerts')render();},60000);}).catch(error=>{$('view').innerHTML='<section class="panel"><div class="panel-body error">'+h(error.message)+'</div></section>';});
