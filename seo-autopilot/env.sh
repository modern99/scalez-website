# Vor jedem Lauf: source seo-autopilot/env.sh  (aus dem Repo-Root)
# Bereitet die Claude-SEO-Laufzeit in einer frischen Cloud-Sitzung vor.
export CLAUDE_PLUGIN_ROOT="$(ls -d ~/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/*/ 2>/dev/null | sort -V | tail -1)"
export CLAUDE_PLUGIN_ROOT="${CLAUDE_PLUGIN_ROOT%/}"
export SEO="$CLAUDE_PLUGIN_ROOT/scripts/claude-seo"
# Sandbox-Proxy der Cloud-Umgebung zulassen (sonst blockiert url_safety)
if [ -n "$HTTPS_PROXY" ]; then
  export CLAUDE_SEO_TRUSTED_PROXIES="$(echo "$HTTPS_PROXY" | sed -E 's#^[a-z]+://([^@]*@)?##; s#/.*##')"
fi
[ -f /root/.ccr/ca-bundle.crt ] && export REQUESTS_CA_BUNDLE=/root/.ccr/ca-bundle.crt SSL_CERT_FILE=/root/.ccr/ca-bundle.crt
# Drift-Baselines im Repo speichern statt im fluechtigen ~/.cache
mkdir -p "$PWD/seo-autopilot/drift" ~/.cache/claude-seo
[ -L ~/.cache/claude-seo/drift ] || rm -rf ~/.cache/claude-seo/drift
ln -sfn "$PWD/seo-autopilot/drift" ~/.cache/claude-seo/drift
# Google Search Console: Service-Account-JSON kommt base64-codiert aus der
# Umgebungsvariable GOOGLE_SEO_SA_JSON_B64 (Cloud-Umgebung > Edit > Umgebungsvariablen).
# Nie ins Repo committen.
if [ -n "$GOOGLE_SEO_SA_JSON_B64" ]; then
  mkdir -p ~/.config/claude-seo && chmod 700 ~/.config/claude-seo
  echo "$GOOGLE_SEO_SA_JSON_B64" | base64 -d > ~/.config/claude-seo/service_account.json
  chmod 600 ~/.config/claude-seo/service_account.json
  cat > ~/.config/claude-seo/google-api.json <<JSON
{
  "service_account_path": "$HOME/.config/claude-seo/service_account.json",
  "default_property": "${GOOGLE_SEO_GSC_PROPERTY:-sc-domain:scale-z.ch}",
  "sites": {"scale-z.ch": {"gsc_property": "${GOOGLE_SEO_GSC_PROPERTY:-sc-domain:scale-z.ch}"}}
}
JSON
  chmod 600 ~/.config/claude-seo/google-api.json
fi
