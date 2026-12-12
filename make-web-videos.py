#!/usr/bin/env python3
"""
make-web-videos.py  -  turns your big original videos into small web videos.

 1. Put your ORIGINAL videos (any size, even 500 MB) in a folder called   originals/
    (this folder is in .gitignore, so it is never uploaded to GitHub)
 2. Run:   python3 make-web-videos.py
 3. It writes to assets/videos/ :
       <name>.mp4           720p H.264, starts playing before it finishes downloading
       <name>-preview.mp4   480p, 5 seconds, silent  (used on the cards)
    Names are made safe:  "Anbessa cc.mov" -> anbessa-cc.mp4

Every web video is kept under MAX_MB (default 40 MB, below GitHub's 50 MB warning).
If a video is still too big it is re-encoded smaller; if it STILL does not fit, the script tells you
to host that one on YouTube/Vimeo or a CDN instead.

Options:   --src originals   --out assets/videos   --max-mb 40
Needs ffmpeg installed.
"""
import argparse, hashlib, os, re, subprocess, sys

EXT = (".mp4", ".mov", ".m4v", ".mkv", ".webm", ".avi")

def slug(n):
    base = os.path.splitext(n)[0]
    s = re.sub(r"[^a-z0-9]+", "-", base.lower()).strip("-")
    if len(s) < 3 or not base.isascii():   # Amharic or other scripts: add a short stable code so names never clash
        s = (s + "-" if s else "video-") + hashlib.md5(base.encode("utf-8")).hexdigest()[:6]
    return s

def scale(px):   # limit the SHORTER side to px, keep aspect ratio (works for vertical videos too)
    return "scale='if(gt(iw,ih),-2,min(%d,iw))':'if(gt(iw,ih),min(%d,ih),-2)'" % (px, px)

def run(cmd):
    r = subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    if r.returncode:
        print("   ffmpeg error:", (r.stderr.strip().splitlines() or ["?"])[-1])
    return r.returncode == 0

def mb(p):
    return os.path.getsize(p) / 1048576

PRESET = "slow"

def fps_of(src):
    try:
        o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate",
                            "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip()
        n, d = o.split("/")
        return float(n) / float(d)
    except Exception:
        return 30.0

def encode_full(src, dst, px, crf):
    # most compatible settings: H.264 Main profile, 8-bit 4:2:0, AAC stereo 48 kHz, max 30 fps,
    # moov atom at the start (faststart) -> plays on every phone, tablet, TV and browser, and starts quickly
    vf = scale(px) + (",fps=30" if fps_of(src) > 30.5 else "")
    return run(["ffmpeg", "-y", "-v", "error", "-i", src, "-map", "0:v:0", "-map", "0:a:0?", "-vf", vf,
                "-c:v", "libx264", "-preset", PRESET, "-profile:v", "main", "-level", "4.0", "-crf", str(crf),
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-ac", "2", "-ar", "48000",
                "-movflags", "+faststart", dst])

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="originals")
    ap.add_argument("--out", default="assets/videos")
    ap.add_argument("--max-mb", type=float, default=40)
    ap.add_argument("--preset", default="slow", help="ffmpeg speed: slow = best quality, veryfast = quicker")
    ap.add_argument("--only", default="", help="only convert files whose name contains this text")
    a = ap.parse_args()
    global PRESET
    PRESET = a.preset
    if not os.path.isdir(a.src):
        sys.exit("Folder '%s' not found. Create it next to index.html and put your original videos in it." % a.src)
    os.makedirs(a.out, exist_ok=True)
    files = sorted(f for f in os.listdir(a.src) if f.lower().endswith(EXT) and a.only.lower() in f.lower())
    if not files:
        sys.exit("No videos found in '%s'." % a.src)
    too_big = []
    for f in files:
        sl, src = slug(f), os.path.join(a.src, f)
        full, prev = os.path.join(a.out, sl + ".mp4"), os.path.join(a.out, sl + "-preview.mp4")
        print("%s  (%.0f MB)  ->  %s.mp4" % (f, mb(src), sl))
        # try 720p/crf25, then 720p/crf29, then 540p/crf30, then 480p/crf32, until it fits
        for px, crf in ((720, 25), (720, 29), (540, 30), (480, 32)):
            if encode_full(src, full, px, crf) and mb(full) <= a.max_mb:
                break
            print("   %dp crf%d is %.0f MB, trying smaller..." % (px, crf, mb(full) if os.path.exists(full) else 0))
        if not os.path.exists(full) or mb(full) > a.max_mb:
            too_big.append(f)
        if not os.path.exists(prev):
            run(["ffmpeg", "-y", "-v", "error", "-ss", "1", "-t", "5", "-i", src, "-an", "-vf", scale(480),
                 "-c:v", "libx264", "-preset", PRESET, "-profile:v", "main", "-level", "4.0", "-crf", "30", "-pix_fmt", "yuv420p", "-movflags", "+faststart", prev])
        for p in (full, prev):
            if os.path.exists(p):
                print("   %-46s %6.1f MB" % (os.path.basename(p), mb(p)))
    print()
    if too_big:
        print("TOO BIG for GitHub even after compressing (over %g MB):" % a.max_mb)
        for f in too_big:
            print("   -", f)
        print("Host these on YouTube/Vimeo or a CDN (see README.txt) and do not commit them.")
    else:
        print("Done. Every web video is under %g MB. Commit the assets/videos folder." % a.max_mb)

main()
