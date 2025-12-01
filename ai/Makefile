.PHONY: env run

env:
	python -m venv venv

install:
	.\venv\Scripts\activate && pip install -r requirements.txt

run:
	jupyter nbconvert --execute notebooks/SMDA_Model1.ipynb --to notebook --inplace
