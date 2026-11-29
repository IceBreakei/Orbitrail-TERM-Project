// Runs before game assets load. The explicit /Game/ base keeps relative assets stable.
(() => {
 if(document.documentElement.dataset.runtime!=='live')return;
 const query=new URLSearchParams(location.search);
 document.documentElement.dataset.seedZero=String(query.get('seed')==='0');
 document.documentElement.dataset.popout=String(query.get('popout')==='1'||window.name==='orbitrail-game');
 history.replaceState(history.state,'','/');
})();
