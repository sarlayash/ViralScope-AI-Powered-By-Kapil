# ViralScope AI · Personal MVP

Open ViralScope.html in Chrome or Edge for offline use. The first report is a labeled example. Choose New test, enter your intent and creative copy, then run the assessment. Expand each criterion for the evidence. Review edits opens the revision editor. Run blind retest evaluates both texts separately in randomized order. Reveal shows the original, revision and score changes. The dashboard then shows the candidate even if it lost. Export JSON includes the baseline after comparison.

## Optional AI mode

Use Node.js 22 or later. In PowerShell from this extracted folder run

```powershell
$env:OPENAI_API_KEY = Read-Host -MaskInput "OpenAI API key"
node server.mjs
```

Open http://127.0.0.1:4173 and choose OpenAI under Evaluator in New test. Stop with Ctrl+C and clear the key with Remove-Item Env:OPENAI_API_KEY. The default model is gpt-4.1-mini. OPENAI_MODEL can override it with a compatible Chat Completions model supporting JSON mode and image input. Charges may apply. A paired AI evaluation makes two requests. Do not expose this local server to the internet.

AI evaluation sends the form and optional image to OpenAI. The server requests store=false. Review https://platform.openai.com/docs/guides/your-data for retention terms before sending sensitive work. The app saves reports including creative text in unencrypted browser storage. Files are not saved by the app. Delete reports in Test history or clear all in Settings. Comparisons contain their own copy of the original. File mode and localhost have separate history. Export before moving files or clearing browser data.

## Scope

Local rules are English text heuristics. They use opening length, term overlap, lexical variety, spacing and cue words. They cannot establish factual accuracy, visual quality, market originality or real audience response. Hooks and reactions are templates in local mode. Image analysis requires AI mode. Video playback is local. Provide a timed transcript with one cue per line for timing suggestions. No frame or audio analysis. Retests compare text only, including transcribed image copy. Evaluators receive no prior scores or version markers. An author may recognize either version.

Weights are editable defaults based on the earlier evaluation. Scores are weighted means, with a provisional review threshold of 75. The overview rounds to the nearest integer. Check precise scores under Crash test. Priority fixes use the three lowest raw scores. No publication, accounts or team synchronization. Verify recommendations and approve copy yourself.
