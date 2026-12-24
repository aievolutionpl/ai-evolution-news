.PHONY: test
test:
	python3 -B scripts/test_seo.py
	node scripts/test_middleware.mjs
	git diff --check
