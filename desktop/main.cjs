const {app,BrowserWindow,Menu,shell,session} = require('electron');
const fs=require('node:fs');
const path=require('node:path');
const URL_GITHUB='https://github.com/';
const script=fs.readFileSync(path.join(__dirname,'..','bookmarklet.js'),'utf8');
let win;
function createWindow(){
  win=new BrowserWindow({width:1380,height:900,minWidth:680,minHeight:500,autoHideMenuBar:false,title:'GitKit',backgroundColor:'#101010',webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true}});
  const wc=win.webContents;
  let scheduled=false;
  const inject=async()=>{if(scheduled||wc.isDestroyed())return;const url=wc.getURL();let u;try{u=new URL(url)}catch{return}if(u.protocol!=='https:'||u.hostname!=='github.com')return;scheduled=true;try{await wc.executeJavaScript(script,true)}catch(e){console.warn('GitKit injection failed:',e.message)}finally{scheduled=false}};
  wc.on('did-finish-load',inject);
  wc.on('did-navigate-in-page',inject);
  wc.setWindowOpenHandler(({url})=>{try{const u=new URL(url);if(u.protocol==='https:'&&u.hostname==='github.com'){wc.loadURL(url)}else if(['https:','mailto:'].includes(u.protocol))shell.openExternal(url)}catch{}return {action:'deny'}});
  wc.on('will-navigate',(event,url)=>{try{const u=new URL(url);if(!['https:'].includes(u.protocol)){event.preventDefault();return}if(!(['github.com','githubusercontent.com'].includes(u.hostname)||u.hostname.endsWith('.github.com')||u.hostname.endsWith('.githubusercontent.com'))){event.preventDefault();shell.openExternal(url)}}catch{event.preventDefault()}});
  const menu=Menu.buildFromTemplate([{label:'GitKit',submenu:[{label:'Go to GitHub',click:()=>wc.loadURL(URL_GITHUB)},{label:'Reload and apply GitKit',accelerator:'CmdOrCtrl+R',click:()=>wc.reload()},{label:'Back',accelerator:'Alt+Left',click:()=>wc.canGoBack()&&wc.goBack()},{label:'Forward',accelerator:'Alt+Right',click:()=>wc.canGoForward()&&wc.goForward()},{type:'separator'},{role:'quit'}]},{role:'editMenu'},{role:'viewMenu'}]);
  Menu.setApplicationMenu(menu);
  win.loadURL(URL_GITHUB);
}
app.on('web-contents-created',(_,contents)=>{contents.on('will-attach-webview',event=>event.preventDefault())});
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
