#!/usr/bin/env bash
# =============================================================================
# deploy.sh — DravTech frontend build + Django wiring
#
# LOCATION  frontend/deploy.sh
# USAGE     cd frontend && ./deploy.sh
#
# WHAT IT DOES
#   1. Installs frontend packages
#   2. Builds React SPA → frontend/dist/
#   3. Copies dist/ → backend/frontend_dist/
#   4. Installs backend pip packages  (includes python-dotenv)
#   5. Runs Django migrations
#   6. Seeds the database if empty
#   7. Collects Django static files (admin CSS/JS)
#   8. Starts Django — reads DJANGO_ENV from backend/.env automatically
#
# ENV CONFIGURATION
#   Edit backend/.env before running.  The key setting is:
#     DJANGO_ENV=test        → serve React dist on localhost (default)
#     DJANGO_ENV=production  → serve React dist on live server
#   deploy.sh does NOT touch env vars — .env is loaded by Django itself.
# =============================================================================

set -euo pipefail

# ── Colours ───────────────────────────────────────────────────────
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

info()    { echo -e "${CYAN}[deploy]${NC} $*"; }
success() { echo -e "${GREEN}[deploy]${NC} $*"; }
warn()    { echo -e "${YELLOW}[deploy]${NC} $*"; }
error()   { echo -e "${RED}[deploy] ERROR:${NC} $*" >&2; exit 1; }
banner()  {
  echo -e "\n${BOLD}${CYAN}══════════════════════════════════════════${NC}"
  echo -e "${BOLD}${CYAN}  DravTech Deploy${NC}"
  echo -e "${BOLD}${CYAN}══════════════════════════════════════════${NC}\n"
}

# ── Paths ─────────────────────────────────────────────────────────
FRONTEND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$(cd "$FRONTEND_DIR/../backend" 2>/dev/null && pwd)" \
  || error "backend/ not found at $FRONTEND_DIR/../backend"

DIST_SRC="$FRONTEND_DIR/dist"
DIST_DST="$BACKEND_DIR/frontend_dist"

banner
info "Frontend : $FRONTEND_DIR"
info "Backend  : $BACKEND_DIR"

# ── Verify backend/.env exists ────────────────────────────────────
if [ ! -f "$BACKEND_DIR/.env" ]; then
  warn "backend/.env not found — creating from .env.example"
  if [ -f "$BACKEND_DIR/.env.example" ]; then
    cp "$BACKEND_DIR/.env.example" "$BACKEND_DIR/.env"
    success "Created backend/.env from .env.example"
    warn "Review backend/.env and adjust values if needed, then re-run deploy.sh"
  else
    error "Neither backend/.env nor backend/.env.example found."
  fi
fi

# Read DJANGO_ENV from .env for display purposes only (Django loads it itself)
DJANGO_ENV_DISPLAY=$(grep -E '^DJANGO_ENV=' "$BACKEND_DIR/.env" | head -1 | cut -d= -f2 | tr -d '"'"'" | tr -d '[:space:]')
DJANGO_ENV_DISPLAY="${DJANGO_ENV_DISPLAY:-test}"
info "DJANGO_ENV (from backend/.env): ${BOLD}$DJANGO_ENV_DISPLAY${NC}"

# ── Detect package manager ────────────────────────────────────────
PM=""
if [ -f "$FRONTEND_DIR/bun.lock" ] && command -v bun >/dev/null 2>&1; then
  PM="bun"
elif [ -f "$FRONTEND_DIR/pnpm-lock.yaml" ] && command -v pnpm >/dev/null 2>&1; then
  PM="pnpm"
elif command -v npm >/dev/null 2>&1; then
  PM="npm"
else
  error "No package manager found. Install bun, pnpm, or npm."
fi
info "Package manager: $PM"

# ── Detect Python ─────────────────────────────────────────────────
PY=""
if command -v python3 >/dev/null 2>&1; then
  PY="python3"
elif command -v python >/dev/null 2>&1; then
  PY="python"
else
  error "Python not found. Install Python 3.10+."
fi
info "Python: $($PY --version)"

# ═══════════════════════════════════════════════════════════════════
# STEP 1 — Install frontend packages
# ═══════════════════════════════════════════════════════════════════
info "[1/7] Installing frontend packages…"
cd "$FRONTEND_DIR"
case "$PM" in
  bun)  bun  install --frozen-lockfile 2>/dev/null || bun  install ;;
  pnpm) pnpm install --frozen-lockfile 2>/dev/null || pnpm install ;;
  npm)  npm  ci                        2>/dev/null || npm  install ;;
esac
success "Frontend packages ready."

# ═══════════════════════════════════════════════════════════════════
# STEP 2 — Build React SPA
# ═══════════════════════════════════════════════════════════════════
info "[2/7] Building React SPA…"
cd "$FRONTEND_DIR"
rm -rf "$DIST_SRC"

# Pass the mode to Vite so it loads the right .env.test / .env.production
BUILD_MODE="$DJANGO_ENV_DISPLAY"
# Vite only recognises "production" and "development" as built-in modes;
# "test" is a custom mode — pass it through as-is for .env.test to load.
case "$PM" in
  bun)  bun  exec vite build --config vite.spa.config.ts --mode "$BUILD_MODE" ;;
  pnpm) pnpm exec vite build --config vite.spa.config.ts --mode "$BUILD_MODE" ;;
  npm)  npx       vite build --config vite.spa.config.ts --mode "$BUILD_MODE" ;;
esac

[ -d "$DIST_SRC" ] || error "Build finished but dist/ was not created. Check vite.spa.config.ts."

# Vite names the HTML output after the input file (spa.html → spa.html)
# Rename to index.html which Django's FileResponse serves
if [ -f "$DIST_SRC/spa.html" ] && [ ! -f "$DIST_SRC/index.html" ]; then
  mv "$DIST_SRC/spa.html" "$DIST_SRC/index.html"
  info "Renamed dist/spa.html → dist/index.html"
fi

[ -f "$DIST_SRC/index.html" ] || error "index.html not found in dist/ after build."
[ -d "$DIST_SRC/assets"     ] || warn "assets/ folder not found in dist/ — JS/CSS may be missing."
success "React SPA built."

# ═══════════════════════════════════════════════════════════════════
# STEP 3 — Copy dist/ → backend/frontend_dist/
# ═══════════════════════════════════════════════════════════════════
info "[3/7] Copying build → backend/frontend_dist/…"
rm -rf  "$DIST_DST"
mkdir -p "$DIST_DST"
cp -r "$DIST_SRC/." "$DIST_DST/"

echo ""
echo -e "  ${BOLD}frontend_dist/ contents:${NC}"
if [ -f "$DIST_DST/index.html" ]; then
  echo "    index.html ✓"
else
  echo "    index.html ✗  MISSING"
fi
if [ -d "$DIST_DST/assets" ]; then
  asset_count=$(find "$DIST_DST/assets" -type f | wc -l)
  echo "    assets/    ✓  ($asset_count files)"
  find "$DIST_DST/assets" -type f | xargs -I{} basename {} | sort | sed 's/^/      /'
else
  echo "    assets/    ✗  MISSING"
fi
echo ""

[ -f "$DIST_DST/index.html" ] || error "index.html missing in frontend_dist/ — Django cannot serve the SPA."

# Clean up local dist/
rm -rf "$DIST_SRC"
success "Build copied → $DIST_DST"

# ═══════════════════════════════════════════════════════════════════
# STEP 4 — Install backend packages
# ═══════════════════════════════════════════════════════════════════
info "[4/7] Installing backend packages…"
cd "$BACKEND_DIR"
[ -f requirements.txt ] && $PY -m pip install -r requirements.txt -q
success "Backend packages ready."

# ═══════════════════════════════════════════════════════════════════
# STEP 5 — Migrate
# ═══════════════════════════════════════════════════════════════════
info "[5/7] Running Django migrations…"
cd "$BACKEND_DIR"
$PY manage.py migrate --run-syncdb -v 0
success "Migrations done."

# ═══════════════════════════════════════════════════════════════════
# STEP 6 — Seed if empty
# ═══════════════════════════════════════════════════════════════════
info "[6/7] Checking seed data…"
cd "$BACKEND_DIR"
COUNT=$($PY manage.py shell -c \
  "from core.models import Product; print(Product.objects.count())" 2>/dev/null || echo "0")
if [ "$COUNT" = "0" ]; then
  $PY manage.py seed_data
  success "Database seeded."
else
  info "Database already has $COUNT products — skipping seed."
fi

# ═══════════════════════════════════════════════════════════════════
# STEP 7 — Collectstatic
# ═══════════════════════════════════════════════════════════════════
info "[7/7] Collecting Django static files…"
cd "$BACKEND_DIR"
$PY manage.py collectstatic --noinput --clear -v 0
success "Static files → $BACKEND_DIR/staticfiles/"

# ═══════════════════════════════════════════════════════════════════
# STEP 8 — Start Django
# ═══════════════════════════════════════════════════════════════════
echo ""
echo -e "${BOLD}${GREEN}  ✓  Build complete — starting Django…${NC}"
echo ""
echo -e "  React dist   →  $DIST_DST"
echo -e "  Static files →  $BACKEND_DIR/staticfiles/"
echo -e "  Mode         →  $DJANGO_ENV_DISPLAY  (from backend/.env)"
echo ""

cd "$BACKEND_DIR"

if [ "$DJANGO_ENV_DISPLAY" = "production" ]; then
  info "Starting gunicorn (production)…"
  echo ""
  exec $PY -m gunicorn backend.wsgi:application --bind 0.0.0.0:8000 --workers 3
else
  info "Starting Django dev server (test)…"
  echo -e "  ${BOLD}Open:${NC}  http://127.0.0.1:8000/"
  echo ""
  exec $PY manage.py runserver
fi
