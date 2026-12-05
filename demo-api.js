/* Servidor de demonstração: guarda a Correspondência só no navegador (localStorage). Nada é enviado para fora. */
(function(){
  const real=window.fetch.bind(window),K='lf-demo-corr';
  const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
  const save=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}};
  const json=(o,s=200)=>Promise.resolve(new Response(JSON.stringify(o),{status:s,headers:{'Content-Type':'application/json'}}));
  window.fetch=function(url,opt){
    const u=String(url);
    if(u.indexOf('/api/')!==0)return real(url,opt);
    if(u.indexOf('/api/registrar')===0)return json({ok:true});
    if(u.indexOf('/api/correspondencia')!==0)return json({ok:false},404);
    const d=load(),q=new URLSearchParams(u.split('?')[1]||'');
    if(!opt||!opt.method||opt.method==='GET'){
      if(q.get('audio'))return json({ok:false});
      const it=d[q.get('prof')]||[];
      return json({ok:true,itens:it,naoLidas:it.filter(m=>m.de==='admin'&&!m.lido).length,pendente:false});
    }
    let b={};try{b=JSON.parse(opt.body)}catch(e){}
    if(b.rota==='push')return json({ok:true});
    const p=String(b.prof),it=d[p]=d[p]||[];
    if(b.acao==='enviar'){
      const id=Date.now();
      it.push({id,de:'prof',texto:String(b.texto||'').slice(0,2000),criado_em:new Date().toISOString(),lido:true});save(d);
      setTimeout(()=>{const d2=load(),l=d2[p]=d2[p]||[];l.push({id:id+1,de:'admin',texto:'Obrigada pela mensagem! Esta é uma versão de demonstração, então a resposta é automática. No projeto original, eu respondo pelo meu painel.',criado_em:new Date().toISOString(),lido:false});save(d2)},3000);
    }
    if(b.acao==='apagar'){d[p]=it.filter(m=>m.id!==b.id);save(d)}
    if(b.acao==='lido'){it.forEach(m=>m.lido=true);save(d)}
    return json({ok:true});
  };
})();
