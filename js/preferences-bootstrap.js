/* Apply saved preferences before styles and page content are painted. */
(function(){
let saved={};try{saved=JSON.parse(localStorage.getItem('vision-lab-preferences')||'{}')||{};}catch{}
window.VISION_PREFERENCES={theme:saved.theme==='light'?'light':'dark',language:saved.language==='en'?'en':'zh'};
document.documentElement.dataset.theme=VISION_PREFERENCES.theme;
document.documentElement.lang=VISION_PREFERENCES.language==='en'?'en':'zh-CN';
})();
