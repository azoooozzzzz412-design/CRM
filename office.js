(function(root){
'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./core.js'):root.CRM;
const digits=value=>String(value).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/٫/g,'.');
const colName=index=>{let n=index+1,result='';while(n){n--;result=String.fromCharCode(65+n%26)+result;n=Math.floor(n/26);}return result;};
const position=address=>{const m=/^\$?([A-Z]{1,2})\$?([1-9]\d*)$/i.exec(address);if(!m)return null;let col=0;for(const c of m[1].toUpperCase())col=col*26+c.charCodeAt(0)-64;return {r:Number(m[2])-1,c:col-1};};
const address=(r,c)=>colName(c)+(r+1);
const alias={'مجموع':'SUM','متوسط':'AVERAGE','عدد':'COUNT','عدد_الكل':'COUNTA','أكبر':'MAX','اكبر':'MAX','أصغر':'MIN','اصغر':'MIN','إذا':'IF','اذا':'IF','تقريب':'ROUND','مطلق':'ABS','دمج':'CONCAT','جمع_شرطي':'SUMIF','عدد_شرطي':'COUNTIF','اليوم':'TODAY'};
const fnName=name=>alias[name]||name.toUpperCase();
function newSheet(name='جدول جديد',taskId=''){
  return {id:C.id(),name,taskId,rows:24,cols:10,cells:{},createdAt:C.now(),updatedAt:C.now()};
}
function numeric(value){if(value===''||value==null)return 0;if(typeof value==='boolean')return Number(value);if(typeof value==='number'&&Number.isFinite(value))return value;const n=Number(digits(value));if(!Number.isFinite(n))throw Error('#VALUE!');return n;}
function scalar(value){return Array.isArray(value)?value[0]??'':value;}
function tokenize(input){
  const out=[];let i=0;
  while(i<input.length){
    const tail=input.slice(i);
    const space=/^\s+/.exec(tail);if(space){i+=space[0].length;continue;}
    const string=/^"(?:""|[^"])*"/.exec(tail);if(string){out.push({type:'string',value:string[0].slice(1,-1).replace(/""/g,'"')});i+=string[0].length;continue;}
    const number=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(tail);if(number){out.push({type:'number',value:Number(number[0])});i+=number[0].length;continue;}
    const identifier=/^[\p{L}_$][\p{L}\p{N}_.\u0640$]*/u.exec(tail);if(identifier){out.push({type:'id',value:identifier[0]});i+=identifier[0].length;continue;}
    const operator=/^(?:<=|>=|<>|!=|[+\-*/^&=<>%():,;،])/.exec(tail);if(operator){out.push({type:operator[0]});i+=operator[0].length;continue;}
    throw Error('#FORMULA!');
  }
  return out;
}
function parse(formula){
  const tokens=tokenize(digits(formula.slice(1)));let cursor=0;
  const peek=()=>tokens[cursor]?.type;
  const take=()=>tokens[cursor++];
  const expect=type=>{if(peek()!==type)throw Error('#FORMULA!');return take();};
  function primary(){
    const token=take();if(!token)throw Error('#FORMULA!');
    if(token.type==='number'||token.type==='string')return {kind:'literal',value:token.value};
    if(token.type==='('){const node=expression(0);expect(')');return node;}
    if(token.type==='+'||token.type==='-')return {kind:'unary',op:token.type,value:expression(5)};
    if(token.type!=='id')throw Error('#FORMULA!');
    if(peek()==='('){
      take();const args=[];
      if(peek()!==')'){
        args.push(expression(0));
        while([',',';','،'].includes(peek())){take();args.push(expression(0));}
      }
      expect(')');return {kind:'call',name:fnName(token.value),args};
    }
    if(token.value.toUpperCase()==='TRUE'||token.value==='صحيح')return {kind:'literal',value:true};
    if(token.value.toUpperCase()==='FALSE'||token.value==='خطأ')return {kind:'literal',value:false};
    if(!position(token.value))throw Error('#NAME?');
    const ref=token.value.replace(/\$/g,'').toUpperCase();
    if(peek()===':'){
      take();const last=expect('id').value.replace(/\$/g,'').toUpperCase();
      if(!position(last))throw Error('#REF!');return {kind:'range',first:ref,last};
    }
    return {kind:'ref',ref};
  }
  const prec={'=':1,'<>':1,'!=':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
  function expression(minimum){
    let left=primary();
    while(peek()==='%'){take();left={kind:'unary',op:'%',value:left};}
    while(prec[peek()]!==undefined&&prec[peek()]>=minimum){
      const op=take().type,right=expression(prec[op]+(op==='^'?0:1));
      left={kind:'binary',op,left,right};
    }
    return left;
  }
  const tree=expression(0);if(cursor!==tokens.length)throw Error('#FORMULA!');return tree;
}
function calculator(sheet){
  const cache=new Map(),visiting=new Set();
  function value(ref){
    const pos=position(ref);if(!pos||pos.r>=sheet.rows||pos.c>=sheet.cols)throw Error('#REF!');
    if(cache.has(ref))return cache.get(ref);
    if(visiting.has(ref))throw Error('#CYCLE!');
    visiting.add(ref);
    try{
      const raw=sheet.cells[ref]?.raw??'';
      let result=raw;
      if(raw.startsWith('=')) result=scalar(evaluate(parse(raw)));
      else if(raw.startsWith("'"))result=raw.slice(1);
      else if(/^[+-]?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$|^[+-]?\.\d+$/.test(digits(raw)))result=Number(digits(raw));
      if(typeof result==='number'&&!Number.isFinite(result))throw Error('#NUM!');
      cache.set(ref,result);return result;
    }finally{visiting.delete(ref);}
  }
  function evaluate(node){
    if(node.kind==='literal')return node.value;
    if(node.kind==='ref')return value(node.ref);
    if(node.kind==='range'){
      const a=position(node.first),b=position(node.last),out=[];
      for(let r=Math.min(a.r,b.r);r<=Math.max(a.r,b.r);r++)for(let c=Math.min(a.c,b.c);c<=Math.max(a.c,b.c);c++)out.push(value(address(r,c)));
      return out;
    }
    if(node.kind==='unary'){
      const n=numeric(scalar(evaluate(node.value)));return node.op==='-'?-n:node.op==='%'?n/100:n;
    }
    if(node.kind==='binary'){
      const a=scalar(evaluate(node.left)),b=scalar(evaluate(node.right)),op=node.op;
      if(op==='&')return String(a)+String(b);
      if(['=','<>','!=','<','>','<=','>='].includes(op)){
        const na=Number(digits(a)),nb=Number(digits(b)),both=Number.isFinite(na)&&Number.isFinite(nb);
        const x=both?na:String(a),y=both?nb:String(b);
        return {'=':()=>x===y,'<>':()=>x!==y,'!=':()=>x!==y,'<':()=>x<y,'>':()=>x>y,'<=':()=>x<=y,'>=':()=>x>=y}[op]();
      }
      const x=numeric(a),y=numeric(b);
      if(op==='/'&&y===0)throw Error('#DIV/0!');
      return {'+':()=>x+y,'-':()=>x-y,'*':()=>x*y,'/':()=>x/y,'^':()=>x**y}[op]();
    }
    if(node.name==='IF'){if(node.args.length!==3)throw Error('#ARGS!');return evaluate(node.args[evaluate(node.args[0])?1:2]);}
    const args=node.args.map(evaluate),flat=args.flat(Infinity),numbers=flat.filter(x=>typeof x==='number'&&Number.isFinite(x));
    const criterion=(a,b)=>{
      const match=/^(>=|<=|<>|>|<|=)(.*)$/.exec(String(b));
      if(!match)return String(a)===String(b);
      const x=Number(a),y=Number(match[2]);if(!Number.isFinite(x)||!Number.isFinite(y))return false;
      return {'>=':x>=y,'<=':x<=y,'<>':x!==y,'>':x>y,'<':x<y,'=':x===y}[match[1]];
    };
    switch(node.name){
      case 'SUM':return numbers.reduce((a,b)=>a+b,0);
      case 'AVERAGE':if(!numbers.length)throw Error('#DIV/0!');return numbers.reduce((a,b)=>a+b,0)/numbers.length;
      case 'MIN':return numbers.length?Math.min(...numbers):0;
      case 'MAX':return numbers.length?Math.max(...numbers):0;
      case 'COUNT':return numbers.length;
      case 'COUNTA':return flat.filter(x=>x!==''&&x!=null).length;
      case 'ROUND':{const n=numeric(scalar(args[0])),d=numeric(scalar(args[1]??0)),factor=10**d;return Math.round(n*factor)/factor;}
      case 'ABS':return Math.abs(numeric(scalar(args[0])));
      case 'CONCAT':case 'CONCATENATE':return flat.join('');
      case 'COUNTIF':return (Array.isArray(args[0])?args[0]:[args[0]]).filter(x=>criterion(x,scalar(args[1]))).length;
      case 'SUMIF':{const items=Array.isArray(args[0])?args[0]:[args[0]],sums=Array.isArray(args[2])?args[2]:args[2]===undefined?items:[args[2]];return items.reduce((sum,x,i)=>sum+(criterion(x,scalar(args[1]))?numeric(sums[i]??0):0),0);}
      case 'TODAY':return C.day();
      default:throw Error('#NAME?');
    }
  }
  return ref=>{try{return value(ref);}catch(error){return /^#/.test(error.message)?error.message:'#ERROR!';}};
}
function display(value,style={}){
  if(typeof value!=='number')return value===true?'صحيح':value===false?'خطأ':String(value??'');
  if(style.format==='currency')return Intl.NumberFormat('ar-SA',{style:'currency',currency:'SAR',maximumFractionDigits:2}).format(value);
  if(style.format==='date'){const day=new Date(Date.UTC(1899,11,30)+Math.round(value*86400000));return Number.isFinite(day.getTime())?day.toISOString().slice(0,10):'#NUM!';}
  if(style.format==='percent')return Intl.NumberFormat('ar-SA',{style:'percent',maximumFractionDigits:2}).format(value);
  if(style.format==='decimal')return value.toFixed(2);
  return String(Number(value.toPrecision(12)));
}
function parseCSV(source){
  const text=String(source).replace(/^\uFEFF/,'');
  const counts={',':0,';':0,'\t':0};let quoted=false;
  for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(quoted&&text[i+1]==='"')i++;else quoted=!quoted;}else if(!quoted){if(ch==='\n'||ch==='\r')break;if(ch in counts)counts[ch]++;}}
  const delimiter=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
  const rows=[];let row=[],cell='';quoted=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(ch==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else if(quoted||!cell)quoted=!quoted;else cell+=ch;}
    else if(!quoted&&ch===delimiter){row.push(cell);cell='';}
    else if(!quoted&&(ch==='\n'||ch==='\r')){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';}
    else cell+=ch;
  }
  if(quoted)throw Error('ملف CSV يحوي اقتباسًا غير مكتمل.');
  if(cell||row.length){row.push(cell);rows.push(row);}
  return rows;
}
function sheetFromRows(name,rows,taskId=''){
  const width=Math.max(1,...rows.map(row=>row.length));
  if(rows.length>500||width>60)throw Error('الحد الأقصى للجدول 500 صف و60 عمودًا.');
  const sheet=newSheet(name,taskId);sheet.rows=Math.max(sheet.rows,rows.length);sheet.cols=Math.max(sheet.cols,width);
  rows.forEach((row,r)=>row.forEach((raw,c)=>{if(raw!==''&&raw!=null)sheet.cells[address(r,c)]={raw:C.text(raw,5000),style:r===0?{bold:true,fill:'#e6edf5'}:{}};}));
  return sheet;
}
function csv(rows){
  return '\uFEFF'+rows.map(row=>row.map(value=>{
    let result=String(value??'');
    if(typeof value!=='number'&&/^[\s\uFEFF]*[=+\-@\t\r\n]/.test(result))result="'"+result;
    return '"'+result.replace(/"/g,'""')+'"';
  }).join(',')).join('\r\n');
}
function sheetValues(sheet){
  const calc=calculator(sheet),points=Object.keys(sheet.cells).map(position).filter(Boolean);
  const maxr=Math.max(0,...points.map(p=>p.r)),maxc=Math.max(0,...points.map(p=>p.c));
  return Array.from({length:maxr+1},(_,r)=>Array.from({length:maxc+1},(_,c)=>calc(address(r,c))));
}
const encoder=new TextEncoder(),decoder=new TextDecoder(),xml=value=>C.esc(String(value??'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,''));
const crcTable=Array.from({length:256},(_,i)=>{let c=i;for(let b=0;b<8;b++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
function crc32(bytes){let crc=0xffffffff;for(const n of bytes)crc=crcTable[(crc^n)&255]^(crc>>>8);return (crc^0xffffffff)>>>0;}
function zip(files){
  const chunks=[],central=[];let offset=0;
  for(const [path,content] of Object.entries(files)){
    const name=encoder.encode(path),bytes=typeof content==='string'?encoder.encode(content):content,crc=crc32(bytes);
    const local=new Uint8Array(30+name.length),v=new DataView(local.buffer);
    v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,crc,true);v.setUint32(18,bytes.length,true);v.setUint32(22,bytes.length,true);v.setUint16(26,name.length,true);local.set(name,30);
    const entry=new Uint8Array(46+name.length),e=new DataView(entry.buffer);
    e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x800,true);e.setUint32(16,crc,true);e.setUint32(20,bytes.length,true);e.setUint32(24,bytes.length,true);e.setUint16(28,name.length,true);e.setUint32(42,offset,true);entry.set(name,46);
    chunks.push(local,bytes);central.push(entry);offset+=local.length+bytes.length;
  }
  const size=central.reduce((n,x)=>n+x.length,0),end=new Uint8Array(22),v=new DataView(end.buffer);
  v.setUint32(0,0x06054b50,true);v.setUint16(8,central.length,true);v.setUint16(10,central.length,true);v.setUint32(12,size,true);v.setUint32(16,offset,true);
  const result=new Uint8Array(offset+size+end.length);let i=0;for(const x of [...chunks,...central,end]){result.set(x,i);i+=x.length;}return result;
}
async function unzip(input){
  const bytes=input instanceof Uint8Array?input:new Uint8Array(input),view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(bytes.length>25e6)throw Error('الملف أكبر من 25 ميغابايت.');
  let end=bytes.length-22;
  while(end>=Math.max(0,bytes.length-65557)&&view.getUint32(end,true)!==0x06054b50)end--;
  if(end<0||view.getUint32(end,true)!==0x06054b50)throw Error('ملف مكتبي غير صالح.');
  const count=view.getUint16(end+10,true);let pointer=view.getUint32(end+16,true),total=0;const files={};
  if(count>2000)throw Error('عدد مكونات الملف كبير جدًا.');
  for(let n=0;n<count;n++){
    if(pointer+46>bytes.length||view.getUint32(pointer,true)!==0x02014b50)throw Error('بنية الملف غير صالحة.');
    const flags=view.getUint16(pointer+8,true),method=view.getUint16(pointer+10,true),crc=view.getUint32(pointer+16,true),size=view.getUint32(pointer+20,true),rawSize=view.getUint32(pointer+24,true),nl=view.getUint16(pointer+28,true),xl=view.getUint16(pointer+30,true),cl=view.getUint16(pointer+32,true),offset=view.getUint32(pointer+42,true);
    const name=decoder.decode(bytes.slice(pointer+46,pointer+46+nl));pointer+=46+nl+xl+cl;
    if(flags&1)throw Error('الملفات المشفرة بكلمة مرور غير مدعومة.');
    total+=rawSize;if(total>65e6||rawSize>20e6)throw Error('المحتوى المفكوك أكبر من الحد المسموح.');
    if(!/\.(xml|rels)$/i.test(name))continue;
    if(offset+30>bytes.length||view.getUint32(offset,true)!==0x04034b50)throw Error('بيانات ملف غير صالحة.');
    const start=offset+30+view.getUint16(offset+26,true)+view.getUint16(offset+28,true);
    if(start+size>bytes.length)throw Error('ملف غير مكتمل.');
    let data=bytes.slice(start,start+size);
    if(method===8){
      if(typeof DecompressionStream==='undefined')throw Error('المتصفح لا يدعم فك ضغط هذا الملف.');
      const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let length=0;
      try{while(true){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>rawSize||length>20e6){await reader.cancel();throw Error('حجم فك الضغط غير صالح.');}parts.push(value);}}finally{reader.releaseLock();}
      data=new Uint8Array(length);let at=0;for(const part of parts){data.set(part,at);at+=part.length;}
    }else if(method!==0)throw Error('طريقة ضغط غير مدعومة.');
    if(data.length!==rawSize||crc32(data)!==crc)throw Error('تلف محتوى الملف.');
    files[name]=decoder.decode(data);
  }
  return files;
}
const decl='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const rels=(target,type)=>decl+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/'+type+'" Target="'+target+'"/></Relationships>';
const ss='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const rns='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const hex=value=>{if(/^#[0-9a-f]{6}$/i.test(value||''))return value.slice(1).toUpperCase();const rgb=/^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/.exec(value||'');return rgb?rgb.slice(1).map(n=>Math.min(255,Number(n)).toString(16).padStart(2,'0')).join('').toUpperCase():null;};
function convertFormula(raw){return raw.slice(1).replace(/[\p{L}_]+(?=\s*\()/gu,name=>fnName(name));}
function xlsx(sheet){
  const cells=[],styles=[{}],styleMap=new Map([['{}',0]]),calc=calculator(sheet);
  function styleIndex(style){
    const safe={bold:!!style.bold,italic:!!style.italic,underline:!!style.underline,color:hex(style.color),fill:hex(style.fill),align:['left','center','right'].includes(style.align)?style.align:'',format:['currency','percent','decimal','date'].includes(style.format)?style.format:''},key=JSON.stringify(safe);
    if(!Object.values(safe).some(Boolean))return 0;
    if(!styleMap.has(key)){styleMap.set(key,styles.length);styles.push(safe);}return styleMap.get(key);
  }
  for(let r=0;r<sheet.rows;r++){
    const row=[];
    for(let c=0;c<sheet.cols;c++){
      const ref=address(r,c),cell=sheet.cells[ref];if(!cell)continue;
      const raw=cell.raw,style=styleIndex(cell.style||{}),val=calc(ref),attrs=' r="'+ref+'" s="'+style+'"';
      if(raw.startsWith('=')){
        const type=typeof val==='number'?'':typeof val==='boolean'?' t="b"':String(val).startsWith('#')?' t="e"':' t="str"';
        row.push('<c'+attrs+type+'><f>'+xml(convertFormula(raw))+'</f><v>'+xml(typeof val==='boolean'?Number(val):val)+'</v></c>');
      }else if(typeof val==='number'&&raw!=='')row.push('<c'+attrs+'><v>'+val+'</v></c>');
      else row.push('<c'+attrs+' t="inlineStr"><is><t xml:space="preserve">'+xml(raw.startsWith("'")?raw.slice(1):raw)+'</t></is></c>');
    }
    if(row.length)cells.push('<row r="'+(r+1)+'">'+row.join('')+'</row>');
  }
  const font=s=>'<font><sz val="11"/><name val="Arial"/>'+(s.bold?'<b/>':'')+(s.italic?'<i/>':'')+(s.underline?'<u/>':'')+(s.color?'<color rgb="FF'+s.color+'"/>':'')+'</font>';
  const fills=styles.map(s=>s.fill?'<fill><patternFill patternType="solid"><fgColor rgb="FF'+s.fill+'"/><bgColor indexed="64"/></patternFill></fill>':'<fill><patternFill patternType="none"/></fill>');
  const formatId={currency:164,percent:10,decimal:2,date:14};
  const stylesXml=decl+'<styleSheet xmlns="'+ss+'"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00 &quot;ر.س&quot;"/></numFmts><fonts count="'+styles.length+'">'+styles.map(font).join('')+'</fonts><fills count="'+(fills.length+1)+'"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+fills.slice(1).join('')+'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+styles.length+'">'+styles.map((s,i)=>'<xf numFmtId="'+(formatId[s.format]||0)+'" fontId="'+i+'" fillId="'+(i?i+1:0)+'" borderId="0" xfId="0" applyFont="1" applyFill="1" applyNumberFormat="1"'+(s.align?' applyAlignment="1"><alignment horizontal="'+s.align+'"/></xf>':'/>')).join('')+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  return zip({
    '[Content_Types].xml':decl+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    '_rels/.rels':rels('xl/workbook.xml','officeDocument'),
    'xl/workbook.xml':decl+'<workbook xmlns="'+ss+'" xmlns:r="'+rns+'"><sheets><sheet name="'+xml(sheet.name.replace(/[\\/?*\[\]:]/g,' ').slice(0,31)||'جدول')+'" sheetId="1" r:id="rId1"/></sheets><calcPr calcMode="auto" fullCalcOnLoad="1"/></workbook>',
    'xl/_rels/workbook.xml.rels':decl+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+rns+'/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="'+rns+'/styles" Target="styles.xml"/></Relationships>',
    'xl/styles.xml':stylesXml,
    'xl/worksheets/sheet1.xml':decl+'<worksheet xmlns="'+ss+'"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews><sheetData>'+cells.join('')+'</sheetData></worksheet>'
  });
}
function parseXML(source){if(!source)throw Error('عنصر مطلوب غير موجود في الملف.');if(/<!DOCTYPE/i.test(source))throw Error('نوع XML غير مدعوم.');const doc=new DOMParser().parseFromString(source,'application/xml');if(doc.getElementsByTagName('parsererror').length)throw Error('صيغة XML غير صالحة.');return doc;}
const nodes=(parent,name)=>Array.from(parent.getElementsByTagNameNS('*',name));
const child=(parent,name)=>Array.from(parent?.children||[]).find(el=>el.localName===name);
const val=(el,name)=>el?.getAttribute(name)||el?.getAttributeNS('*',name)||el?.getAttribute('w:'+name)||'';
async function readXlsx(input,name){
  const files=await unzip(input),wb=parseXML(files['xl/workbook.xml']),relationships=parseXML(files['xl/_rels/workbook.xml.rels']);
  const map=Object.fromEntries(nodes(relationships,'Relationship').filter(e=>val(e,'Type').endsWith('/worksheet')).map(e=>[val(e,'Id'),val(e,'Target')]));
  const strings=files['xl/sharedStrings.xml']?nodes(parseXML(files['xl/sharedStrings.xml']),'si').map(item=>nodes(item,'t').map(t=>t.textContent).join('')):[];
  let formats=[];
  if(files['xl/styles.xml']){
    const styles=parseXML(files['xl/styles.xml']),fonts=nodes(styles,'fonts')[0]?.children||[],fills=nodes(styles,'fills')[0]?.children||[];
    formats=Array.from(nodes(styles,'cellXfs')[0]?.children||[]).map(xf=>{
      const f=fonts[Number(val(xf,'fontId'))],fill=fills[Number(val(xf,'fillId'))],alignment=child(xf,'alignment'),color=val(child(f,'color'),'rgb'),background=val(child(child(fill,'patternFill'),'fgColor'),'rgb'),num=Number(val(xf,'numFmtId'));
      return {bold:!!child(f,'b'),italic:!!child(f,'i'),underline:!!child(f,'u'),color:color?'#'+color.slice(-6):'',fill:background?'#'+background.slice(-6):'',align:val(alignment,'horizontal'),format:[9,10].includes(num)?'percent':[2,4].includes(num)?'decimal':[14,15,16,17,22].includes(num)?'date':num===164?'currency':''};
    });
  }
  const sheets=[];
  for(const ref of nodes(wb,'sheet')){
    const target=map[ref.getAttributeNS(rns,'id')||ref.getAttribute('r:id')];if(!target)continue;
    const path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,'');
    const doc=parseXML(files[path]),sheet=newSheet(name+' · '+val(ref,'name'));
    for(const cell of nodes(doc,'c')){
      const ref=val(cell,'r'),p=position(ref);if(!p)continue;
      if(p.r>=500||p.c>=60)throw Error('تتجاوز إحدى الأوراق 500 صف أو 60 عمودًا.');
      const kind=val(cell,'t'),formula=child(cell,'f'),raw=child(cell,'v')?.textContent||'';
      const content=formula?.textContent?'='+formula.textContent:kind==='s'?strings[Number(raw)]||'':kind==='inlineStr'?nodes(cell,'t').map(t=>t.textContent).join(''):kind==='b'?raw==='1'?'TRUE':'FALSE':raw;
      if(content.length>5000)throw Error('محتوى خلية يتجاوز الحد المسموح.');
      sheet.cells[ref]={raw:content,style:formats[Number(val(cell,'s'))]||{}};sheet.rows=Math.max(sheet.rows,p.r+1);sheet.cols=Math.max(sheet.cols,p.c+1);
    }
    sheets.push(sheet);
  }
  if(!sheets.length)throw Error('لا توجد أوراق قابلة للاستيراد.');
  return sheets;
}
const w='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
function docx(html){
  const container=new DOMParser().parseFromString(html,'text/html').body;
  function run(string,style){
    if(!string)return '';
    return '<w:r><w:rPr>'+(style.bold?'<w:b/>':'')+(style.italic?'<w:i/>':'')+(style.underline?'<w:u w:val="single"/>':'')+(style.color?'<w:color w:val="'+style.color+'"/>':'')+(style.size?'<w:sz w:val="'+style.size+'"/>':'')+'<w:rtl/></w:rPr><w:t xml:space="preserve">'+xml(string)+'</w:t></w:r>';
  }
  function inline(node,style={}){
    if(node.nodeType===3)return run(node.nodeValue,style);
    if(node.nodeType!==1)return '';
    if(node.tagName==='BR')return '<w:r><w:br/></w:r>';
    const s={...style},tag=node.tagName;
    if(['B','STRONG','H1','H2','H3'].includes(tag)||node.style.fontWeight==='bold')s.bold=true;
    if(['I','EM'].includes(tag))s.italic=true;if(tag==='U')s.underline=true;
    const color=hex(node.getAttribute('color')||node.style.color);if(color)s.color=color;
    if(tag==='H1')s.size=36;if(tag==='H2')s.size=28;if(tag==='H3')s.size=24;const fontSize=parseFloat(node.style.fontSize);if(fontSize>0&&fontSize<100)s.size=Math.round(fontSize*1.5);
    return [...node.childNodes].map(n=>inline(n,s)).join('');
  }
  function paragraph(node,prefix=''){
    const align=['center','left','right','justify'].includes(node.style?.textAlign)?node.style.textAlign:'right';
    return '<w:p><w:pPr><w:bidi/><w:jc w:val="'+(align==='justify'?'both':align)+'"/></w:pPr>'+run(prefix,{})+inline(node)+'</w:p>';
  }
  function block(node){
    if(node.nodeType===3)return node.nodeValue.trim()?'<w:p>'+run(node.nodeValue,{})+'</w:p>':'';
    if(node.nodeType!==1)return '';
    if(node.tagName==='TABLE'){const cols=Math.max(1,...[...node.rows].map(row=>row.cells.length));return '<w:tbl><w:tblPr><w:bidiVisual/><w:tblBorders><w:top w:val="single" w:sz="4"/><w:left w:val="single" w:sz="4"/><w:bottom w:val="single" w:sz="4"/><w:right w:val="single" w:sz="4"/><w:insideH w:val="single" w:sz="4"/><w:insideV w:val="single" w:sz="4"/></w:tblBorders></w:tblPr><w:tblGrid>'+Array.from({length:cols},()=>'<w:gridCol w:w="'+Math.round(9000/cols)+'"/>').join('')+'</w:tblGrid>'+[...node.rows].map(row=>'<w:tr>'+[...row.cells].map(cell=>'<w:tc>'+paragraph(cell)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>';}
    if(['OL','UL'].includes(node.tagName))return [...node.children].map((li,i)=>paragraph(li,node.tagName==='OL'?(i+1)+'. ':'• ')).join('');
    if(node.tagName==='DIV'&&[...node.children].some(x=>['P','DIV','TABLE','H1','H2','UL','OL'].includes(x.tagName)))return [...node.childNodes].map(block).join('');
    return paragraph(node);
  }
  const body=[...container.childNodes].map(block).join('');
  return zip({
    '[Content_Types].xml':decl+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    '_rels/.rels':rels('word/document.xml','officeDocument'),
    'word/document.xml':decl+'<w:document xmlns:w="'+w+'"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/><w:bidi/></w:sectPr></w:body></w:document>'
  });
}
async function readDocx(input){
  const files=await unzip(input),document=parseXML(files['word/document.xml']),body=nodes(document,'body')[0];
  function paragraph(p){
    const props=child(p,'pPr'),style=val(child(props,'pStyle'),'val'),align=val(child(props,'jc'),'val'),tag=/Heading1/i.test(style)?'h1':/Heading2/i.test(style)?'h2':'p';
    const runs=nodes(p,'r').map(r=>{
      const props=child(r,'rPr');let content=Array.from(r.children).map(ch=>ch.localName==='t'?xml(ch.textContent):ch.localName==='br'?'<br>':ch.localName==='tab'?'&emsp;':'').join('');
      if(child(props,'b'))content='<strong>'+content+'</strong>';if(child(props,'i'))content='<em>'+content+'</em>';if(child(props,'u'))content='<u>'+content+'</u>';
      const color=val(child(props,'color'),'val');if(/^[A-Fa-f0-9]{6}$/.test(color))content='<span style="color:#'+color+'">'+content+'</span>';
      return content;
    }).join('');
    return '<'+tag+(['left','center','right','both'].includes(align)?' style="text-align:'+(align==='both'?'justify':align)+'"':'')+'>'+runs+'</'+tag+'>';
  }
  return Array.from(body?.children||[]).map(node=>{
    if(node.localName==='p')return paragraph(node);
    if(node.localName==='tbl')return '<table><tbody>'+Array.from(node.children).filter(n=>n.localName==='tr').map(row=>'<tr>'+Array.from(row.children).filter(n=>n.localName==='tc').map(cell=>'<td>'+nodes(cell,'p').map(paragraph).join('')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    return '';
  }).join('');
}
const api={colName,position,address,newSheet,calculator,display,parseCSV,sheetFromRows,csv,sheetValues,zip,unzip,xlsx,readXlsx,docx,readDocx};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Office=api;
})(typeof window!=='undefined'?window:globalThis);
