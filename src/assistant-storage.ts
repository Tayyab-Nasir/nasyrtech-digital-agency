export const conversationStorageKey='nt-assistant-conversation-v1';
export const conversationLifetime=30*60*1000;

// Run even before the panel is opened, so a conversation saved on an earlier
// page can expire while the visitor continues browsing the site.
export function maintainConversationStorage() {
  let timer:number|undefined;
  const check=()=>{
    if(timer!==undefined)window.clearTimeout(timer);
    timer=undefined;
    try {
      const raw=sessionStorage.getItem(conversationStorageKey);
      if(!raw)return;
      const saved=JSON.parse(raw);
      const age=Date.now()-saved?.savedAt;
      if(typeof saved?.savedAt!=='number'||!Number.isFinite(saved.savedAt)||!Array.isArray(saved.messages)||age<0||age>=conversationLifetime) {
        sessionStorage.removeItem(conversationStorageKey);
        return;
      }
      timer=window.setTimeout(check,conversationLifetime-age);
    }catch{
      try{sessionStorage.removeItem(conversationStorageKey);}catch{/* storage is optional */}
    }
  };
  const onVisible=()=>{if(document.visibilityState==='visible')check();};
  document.addEventListener('visibilitychange',onVisible);
  check();
  return()=>{if(timer!==undefined)window.clearTimeout(timer);document.removeEventListener('visibilitychange',onVisible);};
}
