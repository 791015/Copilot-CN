using System;
using System.IO;
using System.Text;
using System.Diagnostics;
using System.Net;
using System.Net.WebSockets;
using System.Windows.Forms;
using System.Web.Script.Serialization;
using System.Reflection;
using System.Management;
using System.Runtime.InteropServices;
using System.Threading;
using Map=System.Collections.Generic.Dictionary<string,object>;
[assembly:AssemblyTitle("GitHub Copilot 中文版启动器")]
[assembly:AssemblyVersion("2.1.0.0")]
public static class Launcher {
 const string title="GitHub Copilot 中文版";
 static string root=AppDomain.CurrentDomain.BaseDirectory;
 static string local=Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
 static JavaScriptSerializer json=new JavaScriptSerializer();
 [DllImport("iphlpapi.dll")] static extern uint GetExtendedTcpTable(IntPtr table,ref int size,bool order,int family,int kind,uint reserved);
 static bool Owned(int port,int parent){
  int len=0;GetExtendedTcpTable(IntPtr.Zero,ref len,false,2,3,0);
  if(len<4)return false;
  var buf=Marshal.AllocHGlobal(len);
  try{
   if(GetExtendedTcpTable(buf,ref len,false,2,3,0)!=0)return false;
   for(int i=0;i<Marshal.ReadInt32(buf);i++){
    int off=4+24*i;
    if(Marshal.ReadByte(buf,off+8)*256+Marshal.ReadByte(buf,off+9)!=port)continue;
    if(Marshal.ReadInt32(buf,off+4)!=0x0100007f)return false;
    int pid=Marshal.ReadInt32(buf,off+20);
    using(var p=new ManagementObject("Win32_Process.Handle='"+pid+"'")){
     return Convert.ToInt32(p["ParentProcessId"])==parent && String.Equals((string)p["Name"],"msedgewebview2.exe",StringComparison.OrdinalIgnoreCase);
    }
   }
  }finally{Marshal.FreeHGlobal(buf);}
  return false;
 }
 static bool Apply(int port,string js){
  string host="127.0.0.1:"+port;
  var req=(HttpWebRequest)WebRequest.Create("http://"+host+"/json/list");
  req.Proxy=null;req.AllowAutoRedirect=false;req.Timeout=2000;req.ReadWriteTimeout=2000;
  string text;
  using(var resp=req.GetResponse())using(var sr=new StreamReader(resp.GetResponseStream()))text=sr.ReadToEnd();
  foreach(var item in json.Deserialize<Map[]>(text)){
   if((string)item["type"]!="page"||!((string)item["url"]).StartsWith("http://tauri.localhost/",StringComparison.Ordinal))continue;
   var path=new Uri((string)item["webSocketDebuggerUrl"]).AbsolutePath;
   if(!path.StartsWith("/devtools/page/"))continue;
   using(var ws=new ClientWebSocket())using(var cts=new CancellationTokenSource(6000)){
    ws.Options.Proxy=null;var ct=cts.Token;
    ws.ConnectAsync(new Uri("ws://"+host+path),ct).GetAwaiter().GetResult();
    string expr=js+"\n;window.__copilotCn || 0";
    var bytes=Encoding.UTF8.GetBytes(json.Serialize(new {id=1,method="Runtime.evaluate",@params=new {expression=expr,returnByValue=true}}));
    ws.SendAsync(new ArraySegment<byte>(bytes),WebSocketMessageType.Text,true,ct).GetAwaiter().GetResult();
    var chunk=new byte[8192];
    using(var message=new MemoryStream()){
     while(message.Length<1048576){
      var r=ws.ReceiveAsync(new ArraySegment<byte>(chunk),ct).GetAwaiter().GetResult();
      if(r.MessageType==WebSocketMessageType.Close)return false;
      message.Write(chunk,0,r.Count);if(!r.EndOfMessage)continue;
      var msg=json.Deserialize<Map>(Encoding.UTF8.GetString(message.ToArray()));
      if(!msg.ContainsKey("id")){message.SetLength(0);continue;}
      var value=(Map)((Map)msg["result"])["result"];
      return value.ContainsKey("value")&&Convert.ToInt32(value["value"])>=864;
     }
    }
   }
  }
  return false;
 }
 public static bool TranslateRunning(Process app){
  if(app.HasExited||app.MainModule.FileVersionInfo.ProductName!="GitHub Copilot")return false;
  string path=Path.Combine(local,@"com.github.githubapp\EBWebView\DevToolsActivePort");
  if(!File.Exists(path))return false;
  int port;
  if(!int.TryParse(File.ReadAllLines(path)[0],out port)||port<1||port>65535||!Owned(port,app.Id))return false;
  using(var reader=new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream("zh.js"),Encoding.UTF8))
   return Apply(port,reader.ReadToEnd());
 }
 static int StartChinese(string exe){
  string js;
  using(var sr=new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream("zh.js"),Encoding.UTF8))js=sr.ReadToEnd();
  var info=new ProcessStartInfo(exe){WorkingDirectory=Path.GetDirectoryName(exe),UseShellExecute=false};
  info.EnvironmentVariables["WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS"]="--remote-debugging-address=127.0.0.1 --remote-debugging-port=0";
  string portFile=Path.Combine(local,@"com.github.githubapp\EBWebView\DevToolsActivePort");
  string reason="未检测到客户端的本机调试端口。";
  using(var app=Process.Start(info)){
   var timer=Stopwatch.StartNew();
   while(timer.Elapsed.TotalSeconds<40&&!app.HasExited){
    Thread.Sleep(450);
    try{
     int port;
     if(!File.Exists(portFile)||!int.TryParse(File.ReadAllLines(portFile)[0],out port)||port<1||port>65535||!Owned(port,app.Id))continue;
     reason="未找到可翻译的主界面。";
     if(Apply(port,js))return 0;
    }catch(Exception ex){reason=ex.GetBaseException().Message;}
   }
  }
  throw new Exception("未能加载中文界面。请从系统托盘彻底退出 Copilot 后再试。\n"+reason);
 }
 [STAThread] public static int Main(string[] args){
  Application.EnableVisualStyles();
  try{
   bool settings=Array.IndexOf(args,"--config")>=0||(Control.ModifierKeys&Keys.Shift)!=0;
   string exe=CopilotConfig.ReadPath();
   if(settings||!CopilotConfig.Valid(exe)){
    using(var form=new CopilotConfig(!settings)){
     if(form.ShowDialog()!=DialogResult.OK)return 0;
     exe=form.SavedPath;
    }
    if(settings)return 0;
   }else{
    CopilotConfig.EnsureShortcut();
   }
   foreach(var p in Process.GetProcessesByName(Path.GetFileNameWithoutExtension(exe))){
    using(p){if(String.Equals(p.MainModule.FileName,exe,StringComparison.OrdinalIgnoreCase)){
     if(TranslateRunning(p)){
      MessageBox.Show("已为正在运行的 Copilot 重新加载中文界面。",title);return 0;
     }
     MessageBox.Show("Copilot 已在运行。请从系统托盘退出后再打开中文版。",title);return 1;
    }}
   }
   var answer=MessageBox.Show("启动后将通过本机 WebView2 调试端口载入中文界面。其他本机程序可能通过该端口访问已登录的界面，请仅在可信电脑上使用。关闭窗口后端口可能仍在，请从系统托盘退出 Copilot。\n\n是否启动中文版？\n按住 Shift 打开本程序可设置客户端路径。",title,MessageBoxButtons.YesNo,MessageBoxIcon.Warning,MessageBoxDefaultButton.Button2);
   if(answer!=DialogResult.Yes)return 2;
   return StartChinese(exe);
  }catch(Exception ex){MessageBox.Show(ex.Message,title,MessageBoxButtons.OK,MessageBoxIcon.Error);return 1;}
 }
}
