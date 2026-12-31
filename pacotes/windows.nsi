; Instalador montado fora do Windows (NSIS). Instala só para o usuário atual, sem pedir administrador.
Unicode true
SetCompressor /SOLID lzma
Name "Clicaqui"
OutFile "${SAIDA}"
InstallDir "$LOCALAPPDATA\Programs\Clicaqui"
RequestExecutionLevel user
Icon "..\icones\clicaqui.ico"
UninstallIcon "..\icones\clicaqui.ico"
!include MUI2.nsh
!define MUI_ICON "..\icones\clicaqui.ico"
!define MUI_UNICON "..\icones\clicaqui.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\Clicaqui.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir o Clicaqui"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "PortugueseBR"
!define CHAVE "Software\Microsoft\Windows\CurrentVersion\Uninstall\Clicaqui"
Section
  SetOutPath "$INSTDIR"
  File "${ORIGEM}\Clicaqui.exe"
  File "${ORIGEM}\WebView2Loader.dll"
  File "${ORIGEM}\LICENSE.txt"
  WriteUninstaller "$INSTDIR\Desinstalar.exe"
  CreateShortcut "$SMPROGRAMS\Clicaqui.lnk" "$INSTDIR\Clicaqui.exe"
  CreateShortcut "$DESKTOP\Clicaqui.lnk" "$INSTDIR\Clicaqui.exe"
  ; O Windows guarda ícones antigos: pede para desenhar de novo
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
  WriteRegStr HKCU "${CHAVE}" "DisplayName" "Clicaqui"
  WriteRegStr HKCU "${CHAVE}" "DisplayVersion" "0.1.0"
  WriteRegStr HKCU "${CHAVE}" "DisplayIcon" "$INSTDIR\Clicaqui.exe"
  WriteRegStr HKCU "${CHAVE}" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
SectionEnd
; Os perfis ficam em %LOCALAPPDATA%\Clicaqui e não são apagados
Section "Uninstall"
  Delete "$INSTDIR\Clicaqui.exe"
  Delete "$INSTDIR\WebView2Loader.dll"
  Delete "$INSTDIR\LICENSE.txt"
  Delete "$INSTDIR\Desinstalar.exe"
  RMDir "$INSTDIR"
  Delete "$SMPROGRAMS\Clicaqui.lnk"
  Delete "$DESKTOP\Clicaqui.lnk"
  DeleteRegKey HKCU "${CHAVE}"
SectionEnd
