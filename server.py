import os, sqlite3, json, random, requests
from flask import Flask, request, jsonify, session
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__, static_folder="static", static_url_path="")
app.secret_key = os.environ.get("SECRET_KEY", "change-this-secret")
DB = os.environ.get("DB_PATH", "moodify.db")
KEY = os.environ.get("ANTHROPIC_API_KEY", "")

def db():
    c = sqlite3.connect(DB)
    c.row_factory = sqlite3.Row
    try: c.execute("alter table users add column gender text")
    except sqlite3.OperationalError: pass
    c.executescript(
        "create table if not exists users(email text primary key, name text, pw text, code text, gender text);"
        "create table if not exists favs(email text, id text, data text, primary key(email,id));")
    return c

def favs_of(c, e):
    return [json.loads(r["data"]) for r in c.execute("select data from favs where email=?", (e,))]

@app.get("/")
def home():
    return app.send_static_file("index.html")

@app.post("/api/register")
def register():
    d = request.json or {}
    e = (d.get("email") or "").strip().lower(); n = (d.get("name") or "").strip(); p = d.get("password") or ""
    g = "m" if d.get("gender") == "m" else "f"
    if not n or "@" not in e or len(p) < 6:
        return jsonify(error="invalid"), 400
    c = db()
    try:
        c.execute("insert into users(email,name,pw,gender) values(?,?,?,?)", (e, n, generate_password_hash(p), g))
        c.commit()
    except sqlite3.IntegrityError:
        return jsonify(error="exists"), 409
    session["u"] = e
    return jsonify(user={"email": e, "name": n, "gender": g}, favs=[])

@app.post("/api/login")
def login():
    d = request.json or {}
    e = (d.get("email") or "").strip().lower()
    c = db()
    u = c.execute("select * from users where email=?", (e,)).fetchone()
    if not u or not check_password_hash(u["pw"], d.get("password") or ""):
        return jsonify(error="bad"), 401
    session["u"] = e
    return jsonify(user={"email": e, "name": u["name"], "gender": u["gender"] or "f"}, favs=favs_of(c, e))

@app.post("/api/logout")
def logout():
    session.clear()
    return jsonify(ok=True)

@app.get("/api/me")
def me():
    e = session.get("u")
    if not e:
        return jsonify(user=None)
    c = db()
    u = c.execute("select name, gender from users where email=?", (e,)).fetchone()
    if not u:
        return jsonify(user=None)
    return jsonify(user={"email": e, "name": u["name"], "gender": u["gender"] or "f"}, favs=favs_of(c, e))

@app.post("/api/forgot")
def forgot():
    e = ((request.json or {}).get("email") or "").strip().lower()
    c = db()
    if c.execute("select 1 from users where email=?", (e,)).fetchone():
        code = str(random.randint(100000, 999999))
        c.execute("update users set code=? where email=?", (code, e)); c.commit()
        # لإرسال الكود بالإيميل فعليا اربطي خدمة SMTP هنا. حاليا بيظهر في سجل السيرفر.
        print("RESET CODE for", e, ":", code, flush=True)
    return jsonify(ok=True)

@app.post("/api/reset")
def reset():
    d = request.json or {}
    e = (d.get("email") or "").strip().lower(); p = d.get("password") or ""
    c = db()
    u = c.execute("select code from users where email=?", (e,)).fetchone()
    if not u or not u["code"] or u["code"] != str(d.get("code")) or len(p) < 6:
        return jsonify(error="bad"), 400
    c.execute("update users set pw=?, code=null where email=?", (generate_password_hash(p), e)); c.commit()
    return jsonify(ok=True)

@app.post("/api/fav")
def fav():
    e = session.get("u")
    if not e:
        return jsonify(error="auth"), 401
    item = (request.json or {}).get("item") or {}
    c = db()
    if c.execute("select 1 from favs where email=? and id=?", (e, item.get("id"))).fetchone():
        c.execute("delete from favs where email=? and id=?", (e, item.get("id")))
    else:
        c.execute("insert into favs values(?,?,?)", (e, item.get("id"), json.dumps(item)))
    c.commit()
    return jsonify(favs=favs_of(c, e))

SYSTEM = ("You are Moodi, a warm assistant inside a mood-based entertainment website (music, movies, activities). "
          "You understand every language and dialect, including Egyptian Arabic slang. Always reply in the user's language and dialect, "
          "in 2-4 short sentences. Be kind, suggest a type of song, movie and activity that fits their feeling. "
          "End with a final line exactly like: MOOD: key  where key is one of happy,sad,calm,energy,love,anxious,bored,angry,tired,focus,nostalgia,dance or none.")

@app.post("/api/chat")
def chat():
    d = request.json or {}
    if not KEY:
        return jsonify(reply=None)
    msgs = [m for m in (d.get("history") or [])[-8:] if m.get("role") in ("user", "assistant")]
    msgs.append({"role": "user", "content": d.get("message", "")})
    who = "The user is male; use masculine grammar." if d.get("gender") == "m" else "The user is female; use feminine grammar."
    try:
        r = requests.post("https://api.anthropic.com/v1/messages",
            headers={"x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json"},
            json={"model": "claude-sonnet-4-6", "max_tokens": 400, "system": SYSTEM + " " + who, "messages": msgs}, timeout=40)
        return jsonify(reply=r.json()["content"][0]["text"])
    except Exception:
        return jsonify(reply=None)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=False)