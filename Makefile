.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1801 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1801 demo
grafico:
	./bin/ara1801 grafico assets/grafico.svg
serve:
	./bin/ara1801 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1801 grafico /tmp/ara1801-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1801-grafico-check.svg
	./bin/ara1801 demo > /dev/null
	./bin/ara1801 board exemplo/partidas.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
