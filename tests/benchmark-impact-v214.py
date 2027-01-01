"""Measure JSON text volume for a direct node request, raw shard vs filtered 10-edge result.
Not an AI benchmark: raw shards intentionally contain unrelated methods; filtered output
also truncates edge lists to 10. Use full records for more detail when required.
"""
from pathlib import Path
import json,subprocess,sys,tiktoken,statistics
P=Path(__file__).resolve().parents[1];G=P/'public/docs/ai/impact'
m=json.loads((G/'manifest.json').read_text());e=tiktoken.get_encoding('o200k_base')
rows=[]
for t in m['topics']:
 topic=json.loads((G/t['record']).read_text());r=topic['roots'][0];raw=(G/r['record']).read_text()
 filtered=subprocess.check_output([sys.executable,str(P/'tools/impact-v214.py'),'--id',str(r['id']),'--limit','10'],text=True)
 count=lambda s:len(e.encode_ordinary(s))
 rows.append({'topic':t['id'],'methodId':r['id'],'rawShardTokens':count(raw),'filteredTokens':count(filtered),'topicRecordTokens':count((G/t['record']).read_text())})
print(json.dumps({'tokenizer':tiktoken.__version__+':o200k_base','cases':rows,'medianRawShardTokens':statistics.median(r['rawShardTokens'] for r in rows),'medianFilteredTokens':statistics.median(r['filteredTokens'] for r in rows),'medianTopicTokens':statistics.median(r['topicRecordTokens'] for r in rows),'limitations':'Raw JSON includes other nodes; filtered JSON is one node and max 10 per edge/candidate list. This is a retrieval-volume measurement, not equivalent full evidence or AI usage.'},indent=2))
