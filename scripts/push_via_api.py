import json
import os
import subprocess
import urllib.request

REPO = "aumaraalee/gkd-subscription"
API = f"https://api.github.com/repos/{REPO}"
TOKEN = os.environ["GH_TOKEN"]
CWD = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def api(path, payload=None, method=None):
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(
        API + path,
        data=data,
        method=method or ("POST" if data is not None else "GET"),
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json",
            "User-Agent": "gkd-publish",
        },
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        raw = r.read().decode()
    return json.loads(raw) if raw else None


def git(*args):
    return subprocess.run(
        ["git", *args], cwd=CWD, capture_output=True, text=True, check=True
    ).stdout.strip()


# 关键修复：不再维护写死的文件清单（曾导致新增的 app 规则文件漏推，
# 线上 dist 只有 globalGroups 的禁用项、却没有对应 app 规则，等于规则全失效）。
# 改为推送仓库内所有已跟踪文件，保证远端树与本地工作区完全一致。
tracked = [p for p in git("ls-files").splitlines() if p.strip()]

# 排除不该上云的本地辅助文件
# dist/ 也不推：交给 CI 用最新源码重新构建，避免本地旧版本覆盖远端更高版本
SKIP_PREFIX = (".workbuddy/", "dist/")
files = [
    p
    for p in tracked
    if not p.startswith(SKIP_PREFIX) and os.path.isfile(os.path.join(CWD, p))
]

self_path = "scripts/push_via_api.py"
if self_path not in files:
    files.append(self_path)

message = git("log", "-1", "--format=%s")

ref = api("/git/ref/heads/main")
base = ref["object"]["sha"]
base_commit = api(f"/git/commits/{base}")
base_tree = base_commit["tree"]["sha"]

entries = []
for f in files:
    with open(os.path.join(CWD, f.replace("/", os.sep)), "rb") as fh:
        content = fh.read()
    try:
        text = content.decode("utf-8")
        blob = api("/git/blobs", {"content": text, "encoding": "utf-8"})
    except UnicodeDecodeError:
        import base64

        blob = api(
            "/git/blobs",
            {"content": base64.b64encode(content).decode(), "encoding": "base64"},
        )
    entries.append({"path": f, "mode": "100644", "type": "blob", "sha": blob["sha"]})

tree = api("/git/trees", {"base_tree": base_tree, "tree": entries})
commit = api(
    "/git/commits",
    {"message": message, "tree": tree["sha"], "parents": [base]},
)
api("/git/refs/heads/main", {"sha": commit["sha"], "force": False}, method="PATCH")

print(f"pushed_commit={commit['sha']}")
print(f"parent={base}")
print(f"files={len(files)}")
print("message=" + message)
