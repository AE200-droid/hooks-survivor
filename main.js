const {app,BrowserWindow,shell}=require('electron');
app.whenReady().then(()=>{
 const v=new BrowserWindow({width:480,height:860,autoHideMenuBar:true,backgroundColor:'#071521'});
 v.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://'))shell.openExternal(url);return{action:'deny'}});
 v.loadFile('index.html');
});
app.on('window-all-closed',()=>app.quit());
