# Reads each line of $In with a built-in Windows voice (no sound) and writes the phonemes it reports to $Out.
# Used by speech.mjs. ASCII only: Windows PowerShell 5.1 misreads UTF-8 scripts without a BOM.
param([string]$In, [string]$Out, [string]$Voice)
Add-Type -ReferencedAssemblies System.Speech -TypeDefinition @'
using System; using System.IO; using System.Text; using System.Speech.Synthesis;
public static class Reader {
  public static void Run(string input, string output, string voice) {
    using (var s = new SpeechSynthesizer()) {
      s.SelectVoice(voice); s.SetOutputToNull(); s.Rate = 10;
      var sb = new StringBuilder();
      s.PhonemeReached += (o, e) => { lock (sb) { sb.Append(e.Phoneme); } };
      using (var w = new StreamWriter(output, false, new UTF8Encoding(false)))
        foreach (var line in File.ReadAllLines(input, new UTF8Encoding(false))) {
          lock (sb) { sb.Clear(); }
          s.Speak(line);
          lock (sb) { w.WriteLine(sb.ToString()); }
        }
    }
  }
}
'@
[Reader]::Run($In, $Out, $Voice)
