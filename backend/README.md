# Private AI service

Import this repository into Netlify from main with the repository root as the base. The root netlify.toml publishes only backend/public. Disable untrusted deploy contexts and do not expose production secrets to preview builds. Only deploy reviewed commits.

Set OPENAI_API_KEY and VIRALSCOPE_ACCESS_CODE in the Netlify project environment, restricted to production and Functions where available. Choose a separate random access code of at least 24 characters. Never reuse the provider key. Redeploy after setting or rotating values. Anyone with the access code can incur charges. Do not distribute it publicly.

The public Pages frontend uses the explicit Netlify origin in docs/service.js. No credentials belong there. Keep the URL blank to disable the cloud evaluator. Use a private host under your control and remove this URL before relinquishing that host.

The function accepts POST /api/review from the GitHub Pages origin with a bearer access code. It uses OpenAI gpt-4.1-mini with store disabled. No raw error bodies or request contents are logged by application code. The hosting provider and OpenAI still process requests under their own policies. Rate limits are abuse controls, not a spending cap.
