' Runs tools/install.sh --auto with no window. The "Forge auto install" Windows task starts this
' every 10 minutes, so new phone and watch builds go on as soon as a device is on the home Wi-Fi.
Set fso = CreateObject("Scripting.FileSystemObject")
here = fso.GetParentFolderName(WScript.ScriptFullName)
CreateObject("WScript.Shell").Run """C:\Program Files\Git\bin\bash.exe"" """ & here & "\install.sh"" --auto", 0, False
