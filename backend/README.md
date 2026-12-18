# Private AI workspace

GitHub Pages serves the local evaluator. Its Private AI link opens the separate Netlify Login protected dashboard on gleeful-sundae-56892a.netlify.app. The dashboard and POST /api/review use the same origin. Keep Netlify Login enabled. If the project domain changes update the production origin in the private frontend and function and the link in docs/index.html before redeploying. Remove the public link before relinquishing the domain.

Set OPENAI_API_KEY and VIRALSCOPE_ACCESS_CODE as production environment variables in Netlify with Functions access. Use a separate random code of at least 24 characters, preferably 32 random alphanumeric characters. Mark both sensitive. Never put values in the repository. Redeploy after changing variables. The dashboard takes only the separate code for a test. A person with both Netlify access and the code can incur charges.

The root netlify.toml publishes backend/public and builds backend/netlify/functions. This project was manually deployed. Pushing to GitHub only updates Pages. For manual updates upload the private bundle containing public, netlify/functions, package.json and netlify.toml with the corresponding paths. Do not upload credentials.

The function uses OpenAI gpt-4.1-mini with store disabled. Netlify and OpenAI process requests under their own policies. Application code does not log request content or return raw provider error bodies. Rate limits are not a spending cap. Reports are stored in browser storage on each origin separately.
