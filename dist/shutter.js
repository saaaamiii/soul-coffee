// Separate gesture state keeps pointer, keyboard and cancellation behavior consistent.
export function createShutter({photo,start,stop,schedule=setTimeout,unschedule=clearTimeout,threshold=280}) {
 let pressed=false,recording=false,held=false,timer=null;
 const clear=()=>{if(timer!==null)unschedule(timer);timer=null;};
 return {
  down(){if(pressed)return;pressed=true;held=false;timer=schedule(()=>{timer=null;if(pressed){held=true;recording=start()!==false;}},threshold);},
  up(){if(!pressed)return;pressed=false;clear();if(recording){recording=false;stop();}else if(!held)photo();},
  cancel(){pressed=false;clear();if(recording){recording=false;stop();}},
  reset(){pressed=false;recording=false;held=false;clear();}
 };
}
