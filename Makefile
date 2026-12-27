.PHONY: test
test:
	python3 -B scripts/test_seo.py
	python3 -B scripts/test_growth.py
	python3 -B scripts/check_growth_snapshot.py
	node scripts/test_favorites.cjs
	node scripts/test_middleware.mjs
	git diff --check
