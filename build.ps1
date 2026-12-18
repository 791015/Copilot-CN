$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
node test.mjs
if ($LASTEXITCODE) { throw 'Translation tests failed.' }
New-Item -ItemType Directory -Path dist -Force | Out-Null
$csc = "$env:windir\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
& $csc /nologo /codepage:65001 /target:winexe /platform:x64 /optimize+ /main:Launcher /reference:Microsoft.CSharp.dll /reference:System.Web.Extensions.dll /reference:System.Management.dll /win32icon:src\app.ico /resource:src\zh.js,zh.js /out:dist\GitHubCopilotCN.exe src\Launcher.cs src\GitHubconfig.cs
if ($LASTEXITCODE) { throw 'Compilation failed.' }
$exe = (Resolve-Path dist\GitHubCopilotCN.exe).Path
$assembly = [Reflection.Assembly]::Load([IO.File]::ReadAllBytes($exe))
if ($assembly.EntryPoint.DeclaringType.Name -ne 'Launcher') { throw 'Entry point mismatch.' }
if ($env:GITHUB_REF_TYPE -eq 'tag' -and $env:GITHUB_REF_NAME -cne ('v' + $assembly.GetName().Version.ToString(3))) { throw 'Tag and assembly version differ.' }
$resource = $assembly.GetManifestResourceStream('zh.js')
if ((Get-FileHash -InputStream $resource).Hash -ne (Get-FileHash src\zh.js).Hash) { throw 'Dictionary mismatch.' }
$resource.Dispose()
$hash = (Get-FileHash $exe -Algorithm SHA256).Hash.ToLowerInvariant()
"$hash  GitHubCopilotCN.exe" | Set-Content dist\SHA256.txt -Encoding ascii
Get-Content dist\SHA256.txt
