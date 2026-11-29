(function(){
  const code=window.BitterRadishAnalytics?.goatcounterCode;
  if(!code||! /^[a-z0-9][a-z0-9-]*$/i.test(code))return;
  const pending=[];
  function send(event){
    try{window.goatcounter?.count?.(event)}catch{}
  }
  window.BitterRadishAnalytics.trackPlay=(milestone,variant)=>{
    const name={golf:'Golf Croquet',association:'Association Croquet',nine:'Nine-Wicket Croquet'}[variant];
    const label={played:'First player stroke',completed:'Match completed'}[milestone];
    if(!name||!label)return;
    const event={path:'croquet-'+milestone+'-'+variant,title:name+' · '+label,event:true};
    if(typeof window.goatcounter?.count==='function')send(event);
    else if(pending.length<32)pending.push(event);
  };
  // Keep Croquet visits separate when sharing a counter with other sites.
  window.goatcounter={path:()=>'/croquet'+(location.pathname==='/'?'':location.pathname)};
  const script=document.createElement('script');
  script.async=true;script.src='https://gc.zgo.at/count.js';
  script.dataset.goatcounter='https://'+code+'.goatcounter.com/count';
  script.addEventListener('load',()=>pending.splice(0).forEach(send),{once:true});
  document.head.appendChild(script);
})();
