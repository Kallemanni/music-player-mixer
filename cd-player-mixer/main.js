const {app,BrowserWindow,session,Menu}=require('electron');
const ALLOWED=['media','audioCapture','speaker-selection','fullscreen'];
function create(){
  const w=new BrowserWindow({width:1600,height:900,useContentSize:true,backgroundColor:'#e9e7e2',title:'BC–1 × K.O.–sidekick',icon:__dirname+(process.platform==='win32'?'/icon.ico':'/icon.png'),
    webPreferences:{autoplayPolicy:'no-user-gesture-required',backgroundThrottling:false,contextIsolation:true}});
  Menu.setApplicationMenu(null);
  w.removeMenu();
  w.loadFile('index.html');
  // F11 = Vollbild, Strg+Umschalt+I = Entwicklerwerkzeuge (zur Fehlersuche)
  w.webContents.on('before-input-event',(e,i)=>{
    if(i.type!=='keyDown')return;
    if(i.key==='F11'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}
    if(i.control&&i.shift&&i.key.toLowerCase()==='i'){w.webContents.toggleDevTools();e.preventDefault()}
  });
  // Mikrofon einmal anfordern, damit Chromium die Namen der Ausgabegeraete freigibt
  w.webContents.on('did-finish-load',()=>{
    w.webContents.executeJavaScript("navigator.mediaDevices&&navigator.mediaDevices.getUserMedia({audio:true}).then(s=>s.getTracks().forEach(t=>t.stop())).catch(()=>{})").catch(()=>{});
  });
}
app.whenReady().then(()=>{
  session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(ALLOWED.includes(perm)));
  session.defaultSession.setPermissionCheckHandler((wc,perm)=>ALLOWED.includes(perm));
  create();
});
app.on('window-all-closed',()=>app.quit());
