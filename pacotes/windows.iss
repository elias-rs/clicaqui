; Instalador do Windows (Inno Setup 6). Instala só para o usuário atual, sem pedir administrador.
; Uso: ISCC /DVersao=0.1.0 pacotes\windows.iss
[Setup]
AppId={{A41F7D52-88C3-4E0B-B1C7-52E9C06F3B18}
AppName=Clicaqui
AppVersion={#Versao}
AppPublisher=elias-rs
AppPublisherURL=https://github.com/elias-rs/clicaqui
DefaultDirName={autopf}\Clicaqui
DisableProgramGroupPage=yes
DisableDirPage=yes
PrivilegesRequired=lowest
PrivilegesRequiredOverridesAllowed=dialog
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
LicenseFile=..\LICENSE
SetupIconFile=..\icones\clicaqui.ico
UninstallDisplayIcon={app}\clicaqui.exe
OutputDir=..\entrega
OutputBaseFilename=Clicaqui-{#Versao}-Windows-instalador
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
CloseApplications=yes

[Languages]
Name: "pt"; MessagesFile: "compiler:Languages\BrazilianPortuguese.isl"

[Tasks]
Name: "atalho"; Description: "Criar atalho na área de trabalho"

[Files]
Source: "..\target\release\clicaqui.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\LICENSE"; DestDir: "{app}"; DestName: "LICENSE.txt"
Source: "..\ui\fontes\LICENCA-*.txt"; DestDir: "{app}\licencas"

[Icons]
Name: "{autoprograms}\Clicaqui"; Filename: "{app}\clicaqui.exe"
Name: "{autodesktop}\Clicaqui"; Filename: "{app}\clicaqui.exe"; Tasks: atalho

[Run]
Filename: "{app}\clicaqui.exe"; Description: "Abrir o Clicaqui"; Flags: nowait postinstall skipifsilent

; Desinstalar não apaga os perfis: eles ficam em %LOCALAPPDATA%\Clicaqui.
