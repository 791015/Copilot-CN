using System;
using System.Drawing;
using System.IO;
using System.Diagnostics;
using System.Text;
using System.Windows.Forms;
public class CopilotConfig : Form {
 static readonly string file=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"GitHubconfig.txt");
 public string SavedPath {get;private set;}
 public static string ReadPath(){
  return File.Exists(file)?File.ReadAllText(file).Trim():"";
 }
 public static bool Valid(string path){
  try{
   return !String.IsNullOrWhiteSpace(path)&&Path.IsPathRooted(path)&&
    path.EndsWith(".exe",StringComparison.OrdinalIgnoreCase)&&File.Exists(path)&&
    FileVersionInfo.GetVersionInfo(path).ProductName=="GitHub Copilot";
  }catch{return false;}
 }
 public static void EnsureShortcut(){
  string folder=AppDomain.CurrentDomain.BaseDirectory;
  string link=Path.Combine(folder,"GitHubconfig.lnk");
  string exe=typeof(CopilotConfig).Assembly.Location;
  dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
  if(File.Exists(link)){
   dynamic old=shell.CreateShortcut(link);
   if(old.TargetPath==exe && old.Arguments=="--config" && old.WorkingDirectory==folder.TrimEnd('\\')
      && old.IconLocation==exe+",0")return;
  }
  string tmp=Path.Combine(folder,"GitHubconfig-"+Guid.NewGuid().ToString("N")+".lnk");
  try{
   dynamic shortcut=shell.CreateShortcut(tmp);
   shortcut.TargetPath=exe;
   shortcut.Arguments="--config";
   shortcut.WorkingDirectory=Path.GetDirectoryName(exe);
   shortcut.IconLocation=exe+",0";
   shortcut.Description="修改本机 GitHub Copilot 启动位置";
   shortcut.Save();
   if(File.Exists(link))File.Replace(tmp,link,null);else File.Move(tmp,link);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
 readonly string original=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),@"Programs\GitHub Copilot\github.exe");
 TextBox pathBox=new TextBox();
 Label status=new Label();
 Button Make(string title,int x,int y,int w,EventHandler action){
  Button b=new Button{Text=title,Location=new Point(x,y),Size=new Size(w,34),UseVisualStyleBackColor=true};
  b.Click+=action; Controls.Add(b);return b;
 }
 public CopilotConfig(bool first=false){
  Text=first?"GitHub Copilot 中文版  ·  确认本机路径":"GitHubconfig  ·  中文版启动设置"; Font=new Font("Microsoft YaHei UI",10);
  Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  AutoScaleMode=AutoScaleMode.Dpi; AutoScaleDimensions=new SizeF(96,96);
  ClientSize=new Size(652,231); BackColor=Color.White; StartPosition=FormStartPosition.CenterScreen;
  FormBorderStyle=FormBorderStyle.FixedDialog; MaximizeBox=false;
  Controls.Add(new Label{Text="GitHub Copilot 启动位置",Font=new Font(Font,FontStyle.Bold),AutoSize=true,Location=new Point(20,18)});
  Controls.Add(new Label{Text=first?"请选择或粘贴官方 github.exe 路径。保存后自动生成本机配置和设置快捷方式。":"选择原版客户端的 github.exe。保存后，下次启动中文版时生效。",AutoSize=true,Location=new Point(20,50)});
  pathBox.SetBounds(24,90,510,30);pathBox.Name="PathBox"; Controls.Add(pathBox);
  status.SetBounds(22,126,610,40);Controls.Add(status);
  pathBox.TextChanged+=delegate{status.Text=File.Exists(Value())?"已找到文件，保存时将验证应用名称。":"未找到程序，请浏览或粘贴完整路径。";};
  string saved=ReadPath();
  pathBox.Text=Valid(saved)?saved:original;
  if(first&&saved.Length>0)status.Text="原路径已失效，请重新确认本机客户端位置。";
  Make("浏览…",544,86,84,delegate{
   using(OpenFileDialog d=new OpenFileDialog()){
    d.Title="选择 GitHub Copilot 客户端";d.Filter="应用程序 (*.exe)|*.exe";d.RestoreDirectory=true;
    if(File.Exists(Value()))d.InitialDirectory=Path.GetDirectoryName(Value());
    if(d.ShowDialog(this)==DialogResult.OK)pathBox.Text=d.FileName;
   }
  });
  Make("恢复默认",24,174,110,delegate{pathBox.Text=original;status.Text="已填入默认位置，点击保存后生效。";});
  CancelButton=Make("取消",432,174,90,delegate{Close();});
  Button save=Make(first?"保存并继续":"保存",518,174,110,delegate{
   try{SavePath();DialogResult=DialogResult.OK;Close();}
   catch(Exception ex){MessageBox.Show(this,ex.Message,"无法保存",MessageBoxButtons.OK,MessageBoxIcon.Warning);}
  });
  save.UseVisualStyleBackColor=false;save.BackColor=Color.FromArgb(23,111,65);save.ForeColor=Color.White;save.FlatStyle=FlatStyle.Flat;AcceptButton=save;
 }
 string Value(){return Environment.ExpandEnvironmentVariables(pathBox.Text.Trim().Trim('"'));}
 public void SavePath(){
  string p=Value();
  if(!Valid(p))
   throw new Exception("请选择已安装的 GitHub Copilot 客户端程序 github.exe，不能选择快捷方式、安装包或 PowerShell。");
  string tmp=file+"."+Guid.NewGuid().ToString("N");
  try{
   File.WriteAllText(tmp,Path.GetFullPath(p),new UTF8Encoding(true));
   EnsureShortcut();
   if(File.Exists(file))File.Replace(tmp,file,null);else File.Move(tmp,file);
   SavedPath=Path.GetFullPath(p);
  }finally{if(File.Exists(tmp))File.Delete(tmp);}
 }
}
