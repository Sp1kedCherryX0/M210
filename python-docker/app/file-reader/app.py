from flask import Flask
from markupsafe import escape

app = Flask(__name__)

@app.route('/')
def read_file():
    with open('/data/data.txt', 'r', encoding='utf-8') as f:
        content = f.read()
    return f'Inhalt der Datei: {escape(content)}'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
