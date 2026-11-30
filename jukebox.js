(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const audio = $('jbAudio'), list = $('jbList'), tabs = $('jbTabs');
  const play = $('jbPlay'), seek = $('jbSeek'), status = $('jbStatus');
  const fileTitle = file => {const base = file.split('/').pop(); try {return decodeURIComponent(base).replace(/\.[^.]+$/, '');} catch {return base.replace(/\.[^.]+$/, '');}};
  let tracks = (window.BGM_PLAYLIST || []).map(t => typeof t === 'string' ? {file:t} : t).filter(t => t.file).map(t => ({...t,title:t.title || fileTitle(t.file),category:t.category || 'Daily'}));
  let selected = -1, category = 'Todas';
  const visible = () => tracks.map((t,i)=>({t,i})).filter(({t})=>category==='Todas'||t.category===category);
  const format = n => Number.isFinite(n) ? `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}` : '0:00';
  function render(){
    tabs.replaceChildren();
    for(const name of ['Todas', ...new Set(tracks.map(t=>t.category).filter(c=>c!=='Todas'))]){
      const b=document.createElement('button'); b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(category===name));b.onclick=()=>{category=name;render();};tabs.append(b);
    }
    list.replaceChildren();
    const rows=visible();
    if(!rows.length){const p=document.createElement('div');p.className='jb-empty';p.textContent='Adicione músicas pelo botão abaixo ou configure playlist.js.';list.append(p);}
    rows.forEach(({t,i},n)=>{const b=document.createElement('button');b.type='button';b.className='jb-track';b.setAttribute('aria-current',String(i===selected));const number=document.createElement('b');number.textContent=String(n+1).padStart(2,'0');const title=document.createElement('span');title.textContent=t.title;const mark=document.createElement('small');mark.textContent=i===selected&&!audio.paused?'♫':'—';b.append(number,title,mark);b.onclick=()=>load(i,true);list.append(b);});
    $('jbPrev').disabled=play.disabled=$('jbNext').disabled=!tracks.length;
    play.textContent=audio.paused?'▶':'Ⅱ';play.setAttribute('aria-label',audio.paused?'Reproduzir':'Pausar');
  }
  function load(i,start=false){if(!tracks[i])return;selected=i;const t=tracks[i];audio.src=t.file;$('jbTitle').textContent=t.title;$('jbArtist').textContent=t.artist||'PHANTOM SOUND SYSTEM';status.textContent='';seek.value=0;$('jbElapsed').textContent=$('jbDuration').textContent='0:00';render();if(start)startAudio();}
  function startAudio(){audio.play().catch(()=>{status.textContent='Não foi possível reproduzir. Confira o arquivo e o formato.';render();});}
  function step(delta){const rows=visible();if(!rows.length)return;const pos=rows.findIndex(r=>r.i===selected);load(rows[pos<0?(delta>0?0:rows.length-1):(pos+delta+rows.length)%rows.length].i,true);}
  play.onclick=()=>{if(selected<0){if(visible().length)load(visible()[0].i,true);}else if(audio.paused)startAudio();else audio.pause();};
  $('jbPrev').onclick=()=>step(-1);$('jbNext').onclick=()=>step(1);
  audio.volume=Number($('jbVol').value);$('jbVol').oninput=e=>audio.volume=Number(e.target.value);
  function updateTime(){const d=audio.duration;$('jbElapsed').textContent=format(audio.currentTime);$('jbDuration').textContent=format(d);seek.value=Number.isFinite(d)&&d>0?Math.round(1000*audio.currentTime/d):0;}
  audio.addEventListener('timeupdate',updateTime);audio.addEventListener('loadedmetadata',updateTime);seek.oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value)*audio.duration/1000;};
  audio.addEventListener('play',render);audio.addEventListener('pause',render);audio.addEventListener('ended',()=>step(1));audio.addEventListener('error',()=>{status.textContent='Arquivo indisponível ou formato não suportado.';render();});
  $('jbFiles').onchange=e=>{const added=[...e.target.files];const first=tracks.length;added.forEach(f=>tracks.push({file:URL.createObjectURL(f),title:fileTitle(f.name),category:'Local'}));category='Todas';if(selected<0&&added.length)load(first);render();status.textContent=`${added.length} arquivo(s) adicionado(s) nesta sessão.`;e.target.value='';};
  render();if(tracks.length)load(0);
})();
