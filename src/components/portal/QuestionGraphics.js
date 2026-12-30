export function grid(rows,marked=[]){
 const table=document.createElement('table');table.className='w-full text-sm [&_td]:border [&_td]:border-borde [&_td]:p-2 [&_tr:first-child]:font-bold';
 for(const row of rows){
   const tr=table.insertRow();
   for(const value of row){
     const cell=tr.insertCell();cell.textContent=value;
     if(marked.includes(value))cell.style.outline='2px solid #192e50';
   }
 }
 return table;
}
function packageLabel(index){
 const mark=[['2 - 3 kg','25 g','3'],['750 g','25 g','3'],['25 g','3'],['750 g','25 g']][index]||[];
 const wrap=document.createElement('div');wrap.className='rounded-xl border border-borde p-3 text-center';
 wrap.textContent='Alimento para gatos · Paquete de 750 g';
 if(mark.includes('750 g'))wrap.textContent='Alimento para gatos · Paquete de 【750 g】';
 wrap.append(grid([['Peso del gato','Cantidad','Veces al día'],['1 - 2 kg','10 g','4'],['2 - 3 kg','25 g','3'],['3 - 4 kg','50 g','2'],['4 - 5 kg','65 g','2']],mark));
 return wrap;
}
function plot(values){
 const c=document.createElement('canvas');c.width=260;c.height=420;c.style.maxWidth='100%';
 const ctx=c.getContext('2d');ctx.strokeStyle=ctx.fillStyle='#192e50';ctx.font='14px system-ui';
 const [min,q1,median,q3,max]=values;
 const y=v=>390-(v-min)*360/(max-min);
 const line=(x,a,z,b)=>{ctx.beginPath();ctx.moveTo(x,a);ctx.lineTo(z,b);ctx.stroke();};
 line(38,15,38,405);
 for(let v=min;v<=max;v++){line(30,y(v),38,y(v));ctx.fillText(v,0,y(v)+5);}
 ctx.strokeRect(60,y(q3),110,y(q1)-y(q3));line(60,y(median),170,y(median));
 line(115,y(max),115,y(q3));line(115,y(q1),115,y(min));
 for(const v of [min,max])line(93,y(v),137,y(v));
 values.forEach((v,i)=>ctx.fillText(['Mín.','Q1','Q2','Q3','Máx.'][i],180,y(v)+5));
 c.setAttribute('role','img');c.setAttribute('aria-label',values.join(', '));return c;
}
function figure(file,rect){
 const [x,y,w,h]=rect;
 const box=document.createElement('div');box.style.cssText='width:100%;max-width:'+w+'px;aspect-ratio:'+w+'/'+h+';overflow:hidden;margin:auto';
 const img=document.createElement('img');img.alt='Ilustración de la pregunta';img.style.cssText='width:'+(1413/w*100)+'%;max-width:none;margin:0;transform:translate('+(-x/1413*100)+'%,'+(-y/1413*100)+'%)';
 img.onload=()=>{img.style.width=(img.naturalWidth/w*100)+'%';img.style.transform='translate('+(-x/img.naturalWidth*100)+'%,'+(-y/img.naturalHeight*100)+'%)';};
 img.src=file;box.append(img);return box;
}
function polygon(i){
 const points=['50% 0,100% 100%,0 100%','50% 0,100% 50%,50% 100%,0 50%','0 0,100% 15%,100% 85%,0 100%,45% 50%','0 0,100% 0,85% 50%,100% 100%,0 100%,15% 50%','0 25%,25% 0,75% 0,100% 25%,80% 100%,50% 55%,20% 100%','0 0,100% 50%,0 100%,30% 50%'];
 const el=document.createElement('span');el.style.cssText='display:inline-block;width:52px;height:66px;background:#425672;clip-path:polygon('+points[i]+');margin:10px';return el;
}
function chart(kind,i){
 const c=document.createElement('canvas');c.width=480;c.height=340;c.style.cssText='max-width:100%;height:auto';
 const ctx=c.getContext('2d');ctx.font='14px system-ui';ctx.fillStyle='#192e50';ctx.strokeStyle='#192e50';
 const line=(x,y,X,Y)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();};
 const x=v=>62+v*39,y=v=>270-v*23;
 const dot=(a,b)=>{ctx.beginPath();ctx.arc(a,b,4,0,Math.PI*2);ctx.fill();};
 const names=['H','He','Li','Be','B','C','N','O','F','Ne'];
 const colors=['#25446f','#deae3e','#4c8877','#92644e','#946895','#527c99','#d87837','#717d96','#008692','#745535'];
 if(kind==='medicine'||kind==='isotopes'){
   const med=kind==='medicine';
   const values=med?[100,97,93]:[5,6,9,11,14,14,14,14,17,16];
   const stable=[2,2,2,1,2,2,2,3,1,4];
   const labels=med?['Tiempo 0','Tiempo 1','Tiempo 2']:names;
   ctx.fillText(med?'Concentración de principio activo (%)':'Isótopos de los elementos',60,18);
   if((med&&i===0)||(!med&&i===2)){
     const slices=med?values:[5,6,8,9,11,11,11,12,13,14];
     let angle=-Math.PI/2;
     slices.forEach((n,k)=>{const next=angle+2*Math.PI*n/slices.reduce((a,b)=>a+b,0);
       ctx.beginPath();ctx.moveTo(170,170);ctx.arc(170,170,130,angle,next);ctx.fillStyle=colors[k];ctx.fill();
       ctx.fillRect(326,42+26*k,14,14);ctx.fillStyle='#192e50';ctx.fillText(labels[k]+(med?'':' · '+n+' %'),350,54+26*k);angle=next;});
     return c;
   }
   if(med&&i===3){
     values.forEach((n,k)=>{ctx.fillText(labels[k],8,252-k*80);ctx.fillRect(90,222-k*80,(n-85)*23,35);});
     for(let k=0;k<=3;k++)ctx.fillText(85+k*5+'%',80+115*k,293);
     return c;
   }
   const min=med?(i===2?90:85):0,step=med?5:2,top=med?100:20;
   const py=v=>270-(v-min)*220/(top-min);
   const px=k=>med?120+128*k:76+39*k;
   for(let v=min;v<=top;v+=step){ctx.strokeStyle='#d6deea';line(53,py(v),455,py(v));ctx.fillText(v,20,py(v)+5);}
   labels.forEach((name,k)=>ctx.fillText(name,px(k)-14,291));
   const series=med?[values]:i===0?[stable]:[stable,values];
   series.forEach((arr,j)=>{
     ctx.fillStyle=ctx.strokeStyle=j?'#b98920':'#192e50';ctx.lineWidth=3;
     arr.forEach((v,k)=>{
       if((med&&i===2)||(!med&&i===3)){if(k)line(px(k-1),py(arr[k-1]),px(k),py(v));}
       else ctx.fillRect(px(k)-12+14*j,py(v),med?34:12,270-py(v));
     });
   });
   if(!med&&i!==0){ctx.fillStyle='#192e50';ctx.fillText('Estables',105,320);ctx.fillStyle='#b98920';ctx.fillText('Inestables',265,320);}
   return c;
 }
 const gas=kind==='gas',steel=kind==='steel';
 const cols=gas?9:steel?8:10,rows=gas?9:steel?5:10;
 const dx=gas?50:steel?0.5:1,dy=gas?0.5:steel?20:10;
 for(let j=0;j<=cols;j++){ctx.strokeStyle='#d6deea';line(x(j),y(0),x(j),y(rows));ctx.fillText(j*dx,x(j)-9,292);}
 for(let j=0;j<=rows;j++){line(x(0),y(j),x(cols),y(j));ctx.fillText(j*dy,27,y(j)+4);}
 ctx.fillText(gas?'Temperatura (K)':steel?'Cantidad del inhibidor (mg)':'Palma de cera (individuos)',145,322);
 ctx.fillText(gas?'Volumen (L)':steel?'% de inhibición':'Loros (individuos)',60,20);
 ctx.strokeStyle='#192e50';ctx.lineWidth=3;
 if(gas){
   const start=i<2?1:4,end=5-start;ctx.beginPath();ctx.moveTo(x(2),y(start*2));
   if(i===1||i===2)ctx.bezierCurveTo(x(3),y(end*2),x(4),y(end*2),x(8),y(end*2));
   else ctx.lineTo(x(8),y(end*2));ctx.stroke();
 }else if(steel){
   const a=[.4,.7,1.4,3],b=[[42,60,72,88],[42,72,88,60],[42,88,60,72],[60,88,72,42]][i];
   a.forEach((v,k)=>{if(k)line(x(a[k-1]/dx),y(b[k-1]/dy),x(v/dx),y(b[k]/dy));dot(x(v/dx),y(b[k]/dy));});
 }else{
   for(let k=1;k<=10;k++)dot(x(k),y([k,11-k,1,[1,2,3,2,1,1,2,3,2,1][k-1]][i]));
 }
 return c;
}

export function renderGraphic(q, content, index, file) {
 if(index == null){
 if(q.table)content.append(grid(q.table));
 if(q.figure)content.append(figure(file,q.figure));
 if(q.polygons)for(const [name,ids] of [['X',[3,2,4]],['Z',[0,5,1]]]){
   const group=document.createElement('div');group.className='text-center font-bold';group.textContent=name;
   ids.forEach(i=>group.append(polygon(i)));content.append(group);
 }
 if(q.package)content.append(packageLabel(-1));
 if(q.speeds)content.append(grid([['t = 0 s','t = 1 s','t = 2 s','t = 3 s'],['0 m/s','3 m/s','6 m/s','9 m/s']]));
 if(q.train){
   const c=document.createElement('canvas');c.width=420;c.height=260;c.style.maxWidth='100%';
   const ctx=c.getContext('2d');ctx.strokeStyle=ctx.fillStyle='#192e50';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(30,190);for(const [x,y] of [[30,40],[140,40],[140,100],[335,100],[335,70],[390,70],[390,190],[30,190]])ctx.lineTo(x,y);ctx.stroke();
   ctx.strokeRect(18,25,140,15);ctx.strokeRect(360,10,30,60);ctx.strokeRect(60,70,55,30);
   for(const x of [170,225,280])ctx.strokeRect(x,85,26,15);
   for(const x of [85,335]){ctx.beginPath();ctx.arc(x,190,28,0,Math.PI*2);ctx.fillStyle='white';ctx.fill();ctx.stroke();}
   ctx.fillStyle='#192e50';ctx.font='italic bold 18px Georgia';ctx.fillText('r',42,214);ctx.fillText('r',372,214);ctx.fillText('r',95,180);ctx.fillText('13r',195,251);
   for(const [a,b,y] of [[30,390,228],[30,57,198],[363,390,198],[85,113,190]]){ctx.beginPath();ctx.moveTo(a,y-5);ctx.lineTo(a,y+5);ctx.moveTo(a,y);ctx.lineTo(b,y);ctx.lineTo(b,y-5);ctx.stroke();}
   content.append(c);
 }

  return;
 }
 const label=content;
  if(q.chart)label.append(chart(q.chart,index));
  if(q.figures)label.append(figure(file,q.figures[index]));
  if(q.tables)label.append(grid(q.tables[index]));
  if(q.polygons)label.append(polygon(index));
  if(q.arrows){
    const arrows=document.createElement('div');arrows.style.cssText='display:flex;gap:24px;align-items:end';
    for(const [k,size] of [[2,1],[1,2],[1,2],[2,1]][index].entries()){
      const arrow=document.createElement('div');arrow.style.textAlign='center';
      const glyph=document.createElement('div');glyph.style.cssText='font-size:54px;height:110px;display:grid;align-items:center;transform:scaleY('+size+')';
      glyph.textContent=index<2?'↑':'↓';arrow.append(glyph,'Imán '+(k+1));arrows.append(arrow);
    }
    label.append(arrows);
  }
  if(q.boxes)label.append(plot(q.boxes[index]));
  if(q.package)label.append(packageLabel(index));
  if(q.speeds){const v=q.speeds[index];label.append(grid([['Tiempo (s)','Velocidad (m/s)'],[v[0],v[1]],[v[2],v[3]],[v[4],v[5]],[v[6],v[7]]]))}

}
