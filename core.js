(function (root) {
  'use strict';
  const SCHEMA = 1, DB = 'crm-idara-v1', LOCAL = 'crm.idara.v1';
  const clone = value => JSON.parse(JSON.stringify(value));
  const id = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const now = () => new Date().toISOString();
  const dateFormatter = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'});
  const day = (value = new Date()) => {
    if (!value || !Number.isFinite(new Date(value).getTime())) return '';
    const parts = dateFormatter.formatToParts(new Date(value));
    return ['year','month','day'].map(type => parts.find(part => part.type === type).value).join('-');
  };
  const normalize = value => String(value ?? '').normalize('NFKD').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').toLowerCase().trim();
  const text = (value, max = 10000) => String(value ?? '').slice(0,max);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const validDate = value => typeof value === 'string' && Number.isFinite(Date.parse(value));
  const dateOnly = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && day(value) === value;
  const statuses = [
    {id:'new',name:'جديدة',color:'#8c9bad'},{id:'progress',name:'قيد التنفيذ',color:'#557da9'},
    {id:'waiting',name:'بانتظار إجراء',color:'#c2984d'},{id:'done',name:'منجزة',color:'#4b9478'}
  ];
  const entityTypes = [
    {id:'department',name:'الجهات والإدارات',singular:'جهة / إدارة'},
    {id:'branch',name:'الفروع',singular:'فرع'},
    {id:'employee',name:'الموظفون',singular:'موظف'},
    {id:'vendor',name:'الموردون',singular:'مورد'},
    {id:'contract',name:'العقود',singular:'عقد'},
    {id:'license',name:'التراخيص',singular:'ترخيص'}
  ];
  const sections = [
    ['admin','الأعمال الإدارية','briefcase','department'],['gov','التراخيص والمنصات الحكومية','building','license'],
    ['hr','شؤون الموظفين','users','employee'],['branches','الفروع والخدمات','branch','branch'],
    ['maintenance','الصيانة','tool','branch'],['contracts','العقود والموردون','contract','contract'],
    ['initiatives','المبادرات والأعمال الإضافية','spark','department']
  ].map(([id,name,icon,entityType]) => ({id,name,icon,entityType}));
  const taskTemplates = [
    ['تجديد رخصة فرع','gov','الإدارة المالية','إرسال طلب السداد'],
    ['متابعة معاملة إدارية','admin','الإدارة الإدارية','مراجعة المستندات'],
    ['تحديث بيانات الموظفين','hr','الموارد البشرية','مراجعة البيانات واعتمادها'],
    ['صيانة أحد الفروع','maintenance','إدارة التشغيل','التنسيق مع مقدم الخدمة'],
    ['تجديد عقد مورد','contracts','إدارة المشتريات','طلب عرض السعر ومراجعة العقد'],
    ['تنفيذ مبادرة تطويرية','initiatives','الإدارة الإدارية','إعداد خطة التنفيذ']
  ].map(([name,section,owner,action],index) => ({id:"task-template-"+index,name,section,owner,action}));
  const docTemplates = [
    {id:'doc-template-letter',name:'خطاب رسمي',html:'<h1>خطاب رسمي</h1><p>التاريخ: {{التاريخ}}</p><p>السادة / {{الجهة}} المحترمين</p><p>السلام عليكم ورحمة الله وبركاته،</p><p>الموضوع: {{المهمة}}</p><p>{{الإجراء}}</p><p>وتفضلوا بقبول فائق الاحترام والتقدير.</p><p>الاسم والتوقيع: __________________</p>'},
    {id:'doc-template-report',name:'تقرير متابعة',html:'<h1>تقرير متابعة الأعمال</h1><p>التاريخ: {{التاريخ}}</p><h2>المهمة</h2><p>{{المهمة}}</p><h2>الإجراء والمتابعة</h2><p>{{الإجراء}}</p><h2>الملاحظات</h2><p>{{الملاحظات}}</p><h2>التوصيات</h2><p>__________________</p>'},
    {id:'doc-template-meeting',name:'محضر اجتماع',html:'<h1>محضر اجتماع</h1><p>التاريخ: {{التاريخ}}</p><p>الحضور: __________________</p><h2>جدول الأعمال</h2><p>__________________</p><h2>القرارات والإجراءات</h2><p>__________________</p>'}
  ];
  const roles = {
    owner:['read','write','delete','settings','backup','restore'],
    manager:['read','write','delete'],
    editor:['read','write'],
    viewer:['read']
  };
  function fresh() {
    return {schema:SCHEMA,revision:0,createdAt:now(),updatedAt:now(),actorId:'owner',users:[{id:'owner',name:'المالك',role:'owner',active:true}],
      settings:{name:'مساحة العمل',sections:clone(sections),fields:[],taskTemplates:clone(taskTemplates),docTemplates:clone(docTemplates),sheetTemplates:[],reminderDays:7},
      tasks:[],entities:[],sheets:[],docs:[],trash:[],log:[],dismissed:[]};
  }
  function requireArray(value, label, max = 50000) {
    if (!Array.isArray(value) || value.length > max) throw Error('بيانات غير صالحة في ' + label);
    return value;
  }
  function requireObject(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('بيانات غير صالحة في ' + label);
  }
  function validate(input) {
    requireObject(input,'النسخة');
    if (input.schema !== SCHEMA) throw Error('إصدار البيانات غير مدعوم.');
    if(!Number.isInteger(input.revision)||input.revision<0||!validDate(input.updatedAt))throw Error('رقم إصدار غير صالح.');
    input=clone(input);
    requireObject(input.settings,'الإعدادات');
    input.settings.sheetTemplates??=[];
    for (const key of ['tasks','entities','sheets','docs','trash','log','dismissed','users']) requireArray(input[key],key);
    requireObject(input.settings,'الإعدادات');
    for (const key of ['sections','fields','taskTemplates','docTemplates','sheetTemplates']) requireArray(input.settings[key],key,1000);
    const unique = (arr,label) => {
      const ids = new Set();
      for (const item of arr) {
        requireObject(item,label);
        if (typeof item.id !== 'string' || !item.id || item.id.length > 100 || ids.has(item.id)) throw Error('معرّف غير صالح أو متكرر في ' + label);
        ids.add(item.id);
      }
    };
    for(const key of ['tasks','entities','sheets','docs','trash','log','users']) unique(input[key],key);
    for(const key of ['sections','fields','taskTemplates','docTemplates','sheetTemplates']) unique(input.settings[key],key);
    if (!input.settings.sections.length || typeof input.settings.name !== 'string' || !input.settings.name.trim() || !Number.isInteger(input.settings.reminderDays) || input.settings.reminderDays<1 || input.settings.reminderDays>60) throw Error('الإعدادات ناقصة.');
    if (!input.users.some(user=>user.active && user.role==='owner') || !input.users.some(user=>user.id===input.actorId && user.active && roles[user.role])) throw Error('حساب المالك غير موجود.');
    const sectionIds=new Set(input.settings.sections.map(s=>s.id));
    const types=new Set(entityTypes.map(type=>type.id));
    for(const section of input.settings.sections) if(typeof section.name!=='string'||!section.name.trim()||section.name.length>100)throw Error('قسم غير صالح.');
    for(const field of input.settings.fields) if(typeof field.name!=='string'||!['text','number','date','choice'].includes(field.type)||!Array.isArray(field.options))throw Error('حقل مخصص غير صالح.');
    for(const template of input.settings.taskTemplates) if(typeof template.name!=='string'||typeof template.owner!=='string'||typeof template.action!=='string'||!sectionIds.has(template.section))throw Error('قالب مهمة غير صالح.');
    for(const template of input.settings.docTemplates) if(typeof template.name!=='string'||typeof template.html!=='string'||template.html.length>2000000)throw Error('قالب مستند غير صالح.');
    if(input.dismissed.some(value=>typeof value!=='string'))throw Error('تنبيهات غير صالحة.');
    const checkTask = task => {
      if(typeof task.name!=='string'||!task.name.trim()||!sectionIds.has(task.section)||!statuses.some(s=>s.id===task.status)||!validDate(task.createdAt)||!validDate(task.updatedAt)) throw Error('سجل مهمة غير صالح.');
      if (task.status==='done' ? !validDate(task.closedAt)||Date.parse(task.closedAt)<Date.parse(task.createdAt) : task.closedAt!==null) throw Error('تاريخ إقفال غير صالح.');
      if (task.due && !dateOnly(task.due)) throw Error('موعد استحقاق غير صالح.');
      for(const [field,max] of Object.entries({name:250,owner:200,ownerId:100,branchId:100,relatedId:100,action:2000,notes:20000}))if(typeof task[field]!=='string'||task[field].length>max)throw Error('حقل مهمة غير صالح.');
      requireObject(task.custom||{},'حقول المهمة');
      if(Object.values(task.custom||{}).some(value=>typeof value!=='string'||value.length>10000))throw Error('قيمة حقل مخصص غير صالحة.');
    };
    const checkSheet = sheet => {
      if(typeof sheet.name!=='string'||!sheet.name.trim()||!Number.isInteger(sheet.rows)||sheet.rows<1||sheet.rows>500||!Number.isInteger(sheet.cols)||sheet.cols<1||sheet.cols>60) throw Error('أبعاد جدول غير صالحة.');
      requireObject(sheet.cells,'خلايا الجدول');
      for(const [address,cell] of Object.entries(sheet.cells)) {
        if(!/^[A-Z]{1,2}[1-9]\d{0,2}$/.test(address)||!cell||typeof cell.raw!=='string'||cell.raw.length>5000) throw Error('خلية جدول غير صالحة.');
      }
    };
    const checkDoc = doc => {if(typeof doc.name!=='string'||!doc.name.trim()||typeof doc.html!=='string'||doc.html.length>2000000) throw Error('مستند غير صالح.');};
    const checkEntity = item => {if(typeof item.name!=='string'||!item.name.trim()||!types.has(item.type)||item.expiry&&!dateOnly(item.expiry)) throw Error('سجل مرجعي غير صالح.');for(const field of ['reference','contact','parentId','notes','expiry'])if(typeof item[field]!=='string')throw Error('حقل سجل مرجعي غير صالح.');};
    for(const template of input.settings.sheetTemplates){if(typeof template.name!=='string')throw Error('قالب جدول غير صالح.');checkSheet(template.sheet);}
    const validators={tasks:checkTask,entities:checkEntity,sheets:checkSheet,docs:checkDoc};
    for(const [key,fn] of Object.entries(validators)) for(const item of input[key]) fn(item);
    for(const item of input.trash) {
      if (!validators[item.collection]||!item.record||!validDate(item.deletedAt)) throw Error('سلة المحذوفات غير صالحة.');
      validators[item.collection](item.record);
    }
    return clone(input);
  }
  function allowed(state, action) {
    const user=state.users.find(user=>user.id===state.actorId&&user.active);
    return !!user&&!!roles[user.role]?.includes(action);
  }
  function log(state,action,kind,label) {
    state.log.unshift({id:id(),at:now(),actorId:state.actorId,action,kind,label:text(label,300)});
    state.log=state.log.slice(0,2000);
  }
  function checkPermission(state,action) {
    if(!allowed(state,action)) throw Error('لا تملك صلاحية تنفيذ هذا الإجراء.');
  }
  function taskRecord(data,previous=null) {
    const timestamp=now(), status=statuses.some(s=>s.id===data.status)?data.status:'new';
    return {id:previous?.id||id(),name:text(data.name,250).trim(),section:data.section,ownerId:text(data.ownerId,100),owner:text(data.owner,200).trim(),
      branchId:text(data.branchId,100),relatedId:text(data.relatedId,100),action:text(data.action,2000),notes:text(data.notes,20000),
      status,due:dateOnly(data.due)?data.due:'',createdAt:previous?.createdAt||timestamp,updatedAt:timestamp,
      closedAt:status==='done'?(previous?.status==='done'?previous.closedAt:timestamp):null,custom:clone(data.custom||{}),
      createdBy:previous?.createdBy||data.createdBy||'owner'};
  }
  function tasksFor(state,filters={}) {
    const terms=normalize(filters.q).split(/\s+/).filter(Boolean), year=String(filters.year||'');
    const names=id=>state.entities.find(e=>e.id===id)?.name||'';
    return state.tasks.filter(task=>{
      if(filters.section&&task.section!==filters.section) return false;
      if(filters.status&&(filters.status==='open'?task.status==='done':task.status!==filters.status)) return false;
      if(year&&(task.status!=='done'||day(task.closedAt).slice(0,4)!==year)) return false;
      if(filters.overdue&&!(task.status!=='done'&&task.due&&task.due<day())) return false;
      const haystack=normalize([task.name,task.owner,names(task.ownerId),names(task.branchId),names(task.relatedId),task.action,task.notes,JSON.stringify(task.custom),state.settings.sections.find(s=>s.id===task.section)?.name,statuses.find(s=>s.id===task.status)?.name].join(' '));
      return terms.every(term=>haystack.includes(term));
    }).sort((a,b)=>filters.sort==='oldest'?Date.parse(a.createdAt)-Date.parse(b.createdAt):filters.sort==='name'?a.name.localeCompare(b.name,'ar'):Date.parse(b.closedAt||b.updatedAt)-Date.parse(a.closedAt||a.updatedAt));
  }
  function alerts(state, today=day()) {
    const d=new Date(today+'T00:00:00Z');
    d.setUTCDate(d.getUTCDate()+state.settings.reminderDays);
    const until=d.toISOString().slice(0,10);
    const list=[];
    for(const task of state.tasks) if(task.status!=='done'&&task.due&&task.due<=until) list.push({id:'task:'+task.id+':'+task.due,ref:task.id,kind:'tasks',name:task.name,date:task.due,late:task.due<today});
    for(const entity of state.entities) if(entity.expiry&&entity.expiry<=until) list.push({id:'entity:'+entity.id+':'+entity.expiry,ref:entity.id,kind:'entities',name:entity.name,date:entity.expiry,late:entity.expiry<today});
    return list.sort((a,b)=>a.date.localeCompare(b.date)).map(item=>({...item,read:state.dismissed.includes(item.id)}));
  }
  function removeRecord(state,collection,recordId) {
    checkPermission(state,'delete');
    const index=state[collection].findIndex(item=>item.id===recordId);
    if(index<0) throw Error('السجل غير موجود.');
    const [record]=state[collection].splice(index,1);
    state.trash.unshift({id:id(),collection,record,deletedAt:now()});
    log(state,'نقل إلى السلة',collection,record.name);
  }
  function restoreRecord(state,trashId) {
    checkPermission(state,'write');
    const index=state.trash.findIndex(item=>item.id===trashId);
    if(index<0) throw Error('السجل غير موجود.');
    const item=state.trash[index];
    if(state[item.collection].some(record=>record.id===item.record.id)) throw Error('يوجد سجل بنفس المعرّف.');
    state[item.collection].push(item.record);
    state.trash.splice(index,1);
    log(state,'استعادة',item.collection,item.record.name);
  }
  function openDb() {
    return new Promise((resolve,reject)=>{
      if(!globalThis.indexedDB){reject(Error('لا يتوفر تخزين قاعدة البيانات.'));return;}
      const request=indexedDB.open(DB,1);
      request.onupgradeneeded=()=>request.result.createObjectStore('state');
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(Error('قاعدة البيانات مشغولة.'));
    });
  }
  const dbRead = (db,key) => new Promise((resolve,reject)=>{
    const tx=db.transaction('state','readonly'), req=tx.objectStore('state').get(key);
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
  });
  function dbSave(db,state,expected,forceBackup) {
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('state','readwrite'), store=tx.objectStore('state');
      let error, req=store.get('current');
      req.onsuccess=()=>{
        const prior=req.result;
        if(prior&&prior.revision!==expected){error=Error('تمت كتابة نسخة أحدث في نافذة أخرى. أعد فتح النظام لتجنب تعارض البيانات.');tx.abort();return;}
        const backup=store.get('recovery-date');
        backup.onsuccess=()=>{
          const today=day(state.updatedAt);
          if(prior&&(forceBackup||backup.result!==today)){store.put(prior,'recovery');store.put(today,'recovery-date');}
          store.put(state,'current');
        };
      };
      tx.oncomplete=()=>resolve();
      tx.onerror=()=>reject(error||tx.error);
      tx.onabort=()=>reject(error||tx.error||Error('تعذر الحفظ.'));
    });
  }
  class Store {
    constructor(){this.data=fresh();this.mode='memory';this.db=null;this.savedRevision=0;this.queue=Promise.resolve();this.error='';this.onChange=()=>{};this.onStatus=()=>{};}
    async init(){
      let raw;
      try {
        this.db=await openDb();raw=await dbRead(this.db,'current');this.mode='indexeddb';
      } catch(error) {
        try{raw=JSON.parse(localStorage.getItem(LOCAL)||'null');this.mode='local';}
        catch(failure){this.mode='memory';this.error='التخزين المحلي غير متاح. احفظ نسخة احتياطية قبل إغلاق النظام.';}
      }
      if(raw) {
        try {this.data=validate(raw);this.savedRevision=this.data.revision;}
        catch(error){this.mode='memory';this.error='تعذر قراءة البيانات المحفوظة. يتم العمل مؤقتًا دون الكتابة فوق النسخة الحالية.';}
      }
      this.onStatus();
      return this.data;
    }
    change(action,kind,label,mutator,options={}){
      checkPermission(this.data,options.permission||'write');
      const state=clone(this.data);
      mutator(state);
      if(options.log!==false) log(state,action,kind,label);
      state.revision=this.data.revision+1;state.updatedAt=now();
      this.data=state;
      this.onChange();
      this.persist(state,!!options.forceBackup);
      return state;
    }
    persist(state,forceBackup=false){
      if(this.mode==='memory'){this.onStatus();return Promise.resolve();}
      this.queue=this.queue.then(async()=>{
        if(this.mode==='memory')return;
        try{
          if(this.mode==='indexeddb') await dbSave(this.db,state,this.savedRevision,forceBackup);
          else {
            const prior=JSON.parse(localStorage.getItem(LOCAL)||'null');
            if(prior&&prior.revision!==this.savedRevision)throw Error('يوجد إصدار أحدث في نافذة أخرى.');
            const recoveryDate=localStorage.getItem(LOCAL+'.recovery-date'),today=day(state.updatedAt);
            if(prior&&(forceBackup||recoveryDate!==today)){localStorage.setItem(LOCAL+'.recovery',JSON.stringify(prior));localStorage.setItem(LOCAL+'.recovery-date',today);}
            localStorage.setItem(LOCAL,JSON.stringify(state));
          }
          this.savedRevision=state.revision;
          this.error='';
        }catch(error){this.error='تعذر الحفظ: '+error.message+' نزّل نسخة احتياطية الآن.';this.mode='memory';}
        this.onStatus();
      });
      this.onStatus();
      return this.queue;
    }
    async recovery(){
      if(this.db) return await dbRead(this.db,'recovery');
      try{return JSON.parse(localStorage.getItem(LOCAL+'.recovery')||'null');}catch{return null;}
    }
    replace(restored){
      checkPermission(this.data,'restore');
      const valid=validate(restored);
      valid.revision=this.data.revision+1;
      valid.actorId=valid.users.find(user=>user.active&&user.role==='owner').id;
      valid.updatedAt=now();log(valid,'استعادة نسخة','system','استعادة بيانات النظام');
      this.data=valid;this.onChange();this.persist(valid,true);
    }
    merge(restored){
      const valid=validate(restored);
      const current=this.data;
      let count=0;
      this.change('استيراد نسخة','system','دمج سجلات النسخة الاحتياطية',state=>{
        for(const key of ['sections','fields','taskTemplates','docTemplates','sheetTemplates']) {
          const existing=new Set(state.settings[key].map(item=>item.id));
          for(const item of valid.settings[key])if(!existing.has(item.id)){state.settings[key].push(item);existing.add(item.id);}
        }
        for(const key of ['tasks','entities','sheets','docs','trash']) {
          const existing=new Set(state[key].map(item=>item.id));
          for(const item of valid[key])if(!existing.has(item.id)&&!state.trash.some(t=>t.collection===key&&t.record.id===item.id)&&(key!=='trash'||!state[item.collection].some(r=>r.id===item.record.id))){state[key].push(item);existing.add(item.id);count++;}
        }
      },{permission:'restore',forceBackup:true});
      return count;
    }
    backup(){return {format:'crm-idara-backup',version:1,exportedAt:now(),data:clone(this.data)};}
  }
  const api={SCHEMA,clone,id,now,day,normalize,text,esc,validDate,dateOnly,statuses,entityTypes,roles,fresh,validate,allowed,log,taskRecord,tasksFor,alerts,removeRecord,restoreRecord,Store};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.CRM=api;
})(typeof window!=='undefined'?window:globalThis);
