# Deploy guide

## 1. Create the model (Google Colab)
1. Open a new Colab notebook and upload `Data_Collectiom_From_-_Sheet1.csv` (left panel > Files).
2. Paste the contents of `colab_export_model.py` into a cell and run it.
3. It prints the accuracy and downloads `model.json`.

## 2. Create the Space
1. huggingface.co > New > Space > SDK: **Static**.
2. Upload: `index.html`, `style.css`, `app.js`, `config.js`, `favicon.svg`, `model.json`, `README.md`, `.gitattributes`.
   (`colab_export_model.py` and `google_apps_script.gs` are optional.)

## 3. (Optional) Save responses to Google Sheets
1. Create a Google Sheet > Extensions > Apps Script. Paste `google_apps_script.gs`.
2. Deploy > New deployment > Web app > Execute as **Me**, access **Anyone**. Copy the URL.
3. In `config.js` set `APPS_SCRIPT_URL` to that URL and `SAVE_RESPONSES: true`. Commit the change.

Do not enable saving unless users know their answers are stored.
