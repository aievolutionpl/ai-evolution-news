.PHONY: test seo-preflight
test:
	python3 -B scripts/test_seo.py
	python3 -B scripts/check_live_sitemap.py --test
	python3 -B scripts/test_growth.py
	python3 -B scripts/check_growth_snapshot.py
	node scripts/test_favorites.cjs
	node scripts/test_middleware.mjs
	git diff --check

# Read-only deployment preflight; run after regenerating SEO on the release snapshot.
seo-preflight:
	python3 -B scripts/check_live_sitemap.py
