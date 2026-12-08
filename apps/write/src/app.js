import*as G from'./gravity.js';const{$,esc,list,add,upd,del,modal,toast}=G;let cur=null,D=[];document.body.dataset.r='teacher';
const cmd=(c,v)=>{$('#pg').focus();document.execCommand(c,false,v)},cell=()=>getSelection().anchorNode?.parentElement?.closest('td,th');
G.boot('Gravity Write',async()=>{G.shell('Write');const F=['Calibri','Arial','Times New Roman','Georgia','Verdana','Courier New'],Z=[8,10,12,14,16,18,24,32,48];
$('#main').innerHTML=`<div style="display:flex;gap:12px"><div style="width:230px"><button id=nw style="width:100%">+ New document</button><div id=dl></div></div><div style="flex:1;min-width:0"><div class=tb onmousedown="if(!/INPUT|SELECT/.test(event.target.tagName))event.preventDefault()"><input id=tt placeholder="Document title" style="width:180px"><button id=sv>💾 Save</button><button class=g id=ex>⬇ Word (.doc)</button><button class=g id=pr>🖨 Print</button>
<select id=ff>${F.map(f=>`<option>${f}</option>`).join('')}</select><select id=fs>${Z.map(z=>`<option ${z==16?'selected':''}>${z}</option>`).join('')}</select>
<button class=g data-c=bold><b>B</b></button><button class=g data-c=italic><i>I</i></button><button class=g data-c=underline><u>U</u></button><button class=g data-c=strikeThrough><s>S</s></button>
<input type=color id=fc value=#000000 title="Text colour"><input type=color id=hc value=#ffff00 title="Highlight">
<button class=g data-c=justifyLeft>⇤</button><button class=g data-c=justifyCenter>↔</button><button class=g data-c=justifyRight>⇥</button><button class=g data-c=justifyFull>☰</button>
<button class=g data-c=insertUnorderedList>• List</button><button class=g data-c=insertOrderedList>1. List</button><button class=g data-c=undo>↶</button><button class=g data-c=redo>↷</button>
<input id=tr type=number value=3 min=1 style="width:55px"><input id=tcn type=number value=3 min=1 style="width:55px"><button class=g id=it>▦ Table</button><button class=g id=ar>+Row</button><button class=g id=ac>+Col</button>
<select id=ta><option value="">Table align</option><option value="0 auto 0 0">Left</option><option value="0 auto">Center</option><option value="0 0 0 auto">Right</option></select></div><div id=pg class=page contenteditable></div></div></div>`;
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>cmd(b.dataset.c));
$('#ff').onchange=e=>cmd('fontName',e.target.value);$('#fc').oninput=e=>cmd('foreColor',e.target.value);$('#hc').oninput=e=>cmd('hiliteColor',e.target.value);
$('#fs').onchange=e=>{cmd('fontSize',7);document.querySelectorAll('#pg font[size="7"]').forEach(f=>{const s=document.createElement('span');s.style.fontSize=e.target.value+'px';s.innerHTML=f.innerHTML;f.replaceWith(s)})};
$('#it').onclick=()=>cmd('insertHTML',`<table border=1 style="border-collapse:collapse;width:100%">${('<tr>'+'<td>&nbsp;</td>'.repeat(+$('#tcn').value)+'</tr>').repeat(+$('#tr').value)}</table><p><br></p>`);
$('#ar').onclick=()=>{const c=cell();if(!c)return;const r=c.parentElement,n=r.cloneNode(true);n.querySelectorAll('td,th').forEach(x=>x.innerHTML='&nbsp;');r.after(n)};
$('#ac').onclick=()=>{const c=cell();if(!c)return;const i=c.cellIndex;c.closest('table').querySelectorAll('tr').forEach(r=>r.insertCell(i+1).innerHTML='&nbsp;')};
$('#ta').onchange=e=>{const t=cell()?.closest('table');if(t&&e.target.value){t.style.margin=e.target.value;t.style.width='60%'}};
$('#nw').onclick=()=>{cur=null;$('#tt').value='';$('#pg').innerHTML=''};
$('#sv').onclick=async()=>{const d={title:$('#tt').value.trim()||'Untitled',html:$('#pg').innerHTML,by:G.U.data.username};try{if(cur)await upd(cur.id,{...cur.data,...d});else await add('docs',d);toast('Saved to your school');load()}catch(x){toast(x.message)}};
$('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`<html><meta charset=utf-8><body>${$('#pg').innerHTML}</body></html>`],{type:'application/msword'}));a.download=($('#tt').value||'document')+'.doc';a.click()};
$('#pr').onclick=()=>window.print();load()});
async function load(){D=(await list('docs')).filter(d=>d.data.by===G.U.data.username);$('#dl').innerHTML=D.map(d=>`<div class=tile style="display:block;width:auto;text-align:left" data-o="${d.id}">${esc(d.data.title)} <button class=r data-x="${d.id}" style="float:right;padding:2px 8px">✕</button></div>`).join('')||'<p class=empty>No saved documents</p>';
document.querySelectorAll('[data-o]').forEach(t=>t.onclick=()=>{cur=D.find(d=>d.id===t.dataset.o);$('#tt').value=cur.data.title;$('#pg').innerHTML=cur.data.html});
document.querySelectorAll('[data-x]').forEach(b=>b.onclick=e=>{e.stopPropagation();modal('<p>Delete this document?</p><form><button class=r>Yes, delete</button></form>',async()=>{await del(b.dataset.x);if(cur?.id===b.dataset.x)cur=null;load()})})}
