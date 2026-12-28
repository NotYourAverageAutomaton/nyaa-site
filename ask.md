# Ask the lab guide

For anyone who has to decide whether to believe a claim about AI. A chat on /ask.html: an agent that is told to answer only from this site's own pages, to name the page, to check our corrections first, and to say so when something is not on the site. It only reads. How often it is wrong is printed on the same page.

## For people
Open /ask.html. Four recorded answers are there to read without a key. To ask your own question, add a key from an AI provider: it is saved in your browser, until you delete the setup and close the tab, and goes only to that provider, with your messages and the pages the agent reads. Use a key with a low spending limit.

## For agents
You do not need the chat to read us: every page is plain text, listed in /llms.txt.

- Manifest: https://nyaa.nizbot.com/agent-manifest.json
- Call our network from your own agent site: https://nyaa.nizbot.com/nyaa_lab (an address for agent software, not a page; it runs in your visitor's browser, on your visitor's model)
- Network file, with the full instructions: https://nyaa.nizbot.com/nyaa_lab.network.json
- Every site may call its three reads through our action bridge: website_list_experiments (every experiment, its state, pass mark and limits), website_read_site_page (one of 13 public pages) and website_search_site (words, across those pages). They return public text and change nothing.
- In your manifest, allowed_peers: "https://nyaa.nizbot.com". In your agent's tools: "https://nyaa.nizbot.com/nyaa_lab".
- Format: the Open Agentic Web spec, https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md
