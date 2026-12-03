# Run in Google Colab: upload Data_Collectiom_From_-_Sheet1.csv first, then run this cell.
# It trains the model and writes model.json (download it and put it in your Space).
import pandas as pd, json
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split, cross_val_score

CSV = '/content/Data_Collectiom_From_-_Sheet1.csv'   # change if your path differs
df = pd.read_csv(CSV)
T = 'How would you describe your walking ability'
num = ['Age', 'Weight', 'Height cm']
cat = ['Gender','Which type of stroke have you experienced','How long ago did you have your stroke',
 'Can you eat by yourself','Can you drink by yourself','Do you have difficulty chewing or swallowing',
 'Do you have problems remembering things','Do you experience confusion or disorientation',
 'Can you bathe yourself','Can you dress yourself','Can you use the toilet independently',
 'Can you transfer from bed to chair independently','Can you control your bowel movements',
 'Can you control urination','Can you climb stairs']
d = df[num + cat + [T]].copy()
for c in cat: d[c] = d[c].fillna(d[c].mode()[0])
X = pd.get_dummies(d[cat].astype(str), dtype=float)
mu, sd = d[num].mean(), d[num].std()
X = pd.concat([(d[num] - mu) / sd, X], axis=1)
y = d[T]
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=.2, random_state=42, stratify=y)
test_acc = LogisticRegression(max_iter=3000).fit(Xtr, ytr).score(Xte, yte)
cv_acc = cross_val_score(LogisticRegression(max_iter=3000), X, y, cv=5).mean()
m = LogisticRegression(max_iter=3000).fit(X, y)
out = dict(classes=list(m.classes_), features=list(X.columns),
  coef=m.coef_.round(5).tolist(), intercept=m.intercept_.round(5).tolist(),
  num={c: dict(mean=float(mu[c]), sd=float(sd[c]), min=float(d[c].min()), max=float(d[c].max())) for c in num},
  options={c: sorted(d[c].astype(str).unique()) for c in cat},
  meta=dict(test_accuracy=round(test_acc, 3), cv_accuracy=round(cv_acc, 3), n=len(d)))
json.dump(out, open('model.json', 'w'))
print(out['meta'])
try:
    from google.colab import files; files.download('model.json')
except Exception: pass
