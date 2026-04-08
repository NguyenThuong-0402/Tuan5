from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():
    return "<h1>Flask đang chạy trong Docker!</h1><p>Bài 9: Hoàn thành thành công.</p>"

if __name__ == "__main__":
    
    app.run(host="0.0.0.0", port=5000, debug=True)