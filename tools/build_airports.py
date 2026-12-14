"""Build airports.json (IATA -> [name, city, lat, lon, rank]) from OurAirports airports.csv.
Usage: python3 -I tools/build_airports.py path/to/airports.csv > airports.json
Source: https://github.com/davidmegginson/ourairports-data (public domain)."""
import csv, json, sys
out = {}
for r in csv.DictReader(open(sys.argv[1], encoding='utf-8')):
    code = (r['iata_code'] or '').strip().upper()
    if len(code) != 3 or not code.isalpha() or r['scheduled_service'] != 'yes':
        continue
    rank = {'large_airport': 3, 'medium_airport': 2, 'small_airport': 1}.get(r['type'])
    if not rank:
        continue
    name = r['name'].replace(' International Airport', '').replace(' Airport', '')
    row = [name, r['municipality'] or name, round(float(r['latitude_deg']), 4), round(float(r['longitude_deg']), 4), rank]
    if code not in out or out[code][4] < rank:
        out[code] = row
json.dump(out, sys.stdout, separators=(',', ':'), ensure_ascii=False)
