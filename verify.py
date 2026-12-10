from pathlib import Path
from html.parser import HTMLParser
import json,re,collections

R=Path(__file__).resolve().parent
copy=json.loads((R/'copy.json').read_text())
def norm(s): return re.sub(r'\s+',' ',s).strip()
expected=[copy[k] for k in ['H','S','P','CTA','N','I','I1','I2','W','W1','W2','W3','G']]
for g in copy['guarantees']:expected.extend([g['title'],g['description']])
expected.append(copy['T'])
for s in copy['services']:expected.extend([s['title'],s['description']])
expected.extend([copy['F'],copy['FP'],copy['CTA']])
class Audit(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.main=False;self.header=False;self.header_text=[];self.text=[];self.sections=0;self.images=0;self.controls=[];self.panels=[];self.local=[]
 def handle_starttag(self,t,a):
  a=dict(a)
  if t=='main':self.main=True
  if t=='header':self.header=True
  if t=='img':self.images+=1
  if self.main and t=='section':self.sections+=1
  if t=='button' and a.get('class')=='service-trigger':self.controls.append(a)
  if t=='div' and a.get('class')=='service-panel':self.panels.append(a)
  for k in ['href','src']:
   if a.get(k) and not a[k].startswith(('#','http:','https:','mailto:','tel:')):self.local.append(a[k])
 def handle_endtag(self,t):
  if t=='main':self.main=False
  if t=='header':self.header=False
 def handle_data(self,d):
  if self.main:self.text.append(d)
  if self.header:self.header_text.append(d)

report=[]
for n in range(1,7):
 p=R/f'dist/version-{n}/index.html';a=Audit();a.feed(p.read_text())
 expected_order=([expected[1],expected[0]]+expected[2:]) if n==4 else expected.copy()
 if n==5:
  assert norm(' '.join(a.header_text))==norm(copy['H']+' Chiama HOME SERVIZI LAVORI SVOLTI'),'Header copy changed in version 5'
  expected_order.remove(copy['H'])
  expected_order.remove(copy['N'])
  expected_order.insert(expected_order.index(copy['W']),'Perché scegliere noi')
  expected_order.insert(expected_order.index(copy['T']),'servizi')
  expected_order.insert(expected_order.index(copy['F']),'i nostri lavori')
 assert norm(' '.join(a.text))==norm(' '.join(expected_order)),f'Copy changed in version {n}'
 assert a.sections==(6 if n==5 else 5),(n,a.sections)
 assert a.images==(1 if n in (4,5) else 0),f'Unexpected image count in version {n}'
 assert len(a.controls)==7 and len(a.panels)==7,n
 assert [x['aria-expanded'] for x in a.controls]==['true']+['false']*6,n
 assert 'hidden' not in a.panels[0] and all('hidden' in x for x in a.panels[1:]),n
 for u in a.local:
  f=(p.parent/u.split('?')[0]).resolve()
  assert f.exists(),f'Missing local asset: {u}'
 report.append({'version':n,'exact_copy':True,'sections':a.sections,'services':len(a.controls),'images':a.images})
(R/'verification.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report))
