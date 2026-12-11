"""Run locally with Python Playwright, Pillow, Chromium and Tesseract installed."""
import base64
import io
import os
import shutil
import subprocess
import textwrap
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
BASE = "I ain’t never been given a reason to visit Missouri, but you might be messing up that streak 😂"
ACK = "I know that’s right"
OPTIONS = dict(safe="What’s one Missouri spot you’d actually vouch for?",
               authentic="Missouri owes you a referral fee 😂",
               turned_up="I’ll give you this, you got me curious.",
               laid_back="Fair enough, Missouri stays on the list.")
RESULT = dict(reply=OPTIONS["authentic"], recommended="Playful", alternates=OPTIONS,
              room_read=dict(their_energy="Light banter", what_it_may_mean="A playful acknowledgment.",
                             best_move="Keep it easy."), zodiac_lens=dict(applied=False),
              composure_check=dict(notes="Low pressure."), reasoning_summary="One callback.")


def screenshot(rows):
    image = Image.new("RGB", (1200, 440), "white")
    draw = ImageDraw.Draw(image)
    font = ImageFont.truetype("DejaVuSans.ttf", 20)
    for i, (side, message) in enumerate(rows):
        x = 12 if side == "left" else 610
        y = 10 + i * 125
        draw.rounded_rectangle((x, y, x + 566, y + 114), 12, fill="#e0e8ff")
        draw.multiline_text((x + 12, y + 10), textwrap.fill(message, 46), font=font, fill="black")
    output = io.BytesIO()
    image.save(output, format="PNG")
    return dict(name="synthetic.png", mimeType="image/png", buffer=output.getvalue())


def read_fixture(route):
    payload = route.request.post_data_json
    image = Image.open(io.BytesIO(base64.b64decode(payload["images"][0].split(",")[1])))
    lines = []
    for top in (10, 135, 260):
        for side, left in (("left", 12), ("right", 610)):
            if image.getpixel((left+20, top+5))[0] > 246:
                continue
            tile = image.crop((left+6, top+5, left+560, top+108))
            output = io.BytesIO()
            tile.save(output, format="PNG")
            words = subprocess.check_output(["tesseract", "stdin", "stdout", "--psm", "6"],
                                            input=output.getvalue(), stderr=subprocess.DEVNULL).decode().split()
            speaker = "ME" if side == payload["my_side"] else "THEM"
            lines.append(speaker + ": " + " ".join(words))
    route.fulfill(json=dict(transcript="\n".join(lines), message_count=len(lines)))


class SilentServer(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SilentServer, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium"), args=["--no-sandbox"])
    page = browser.new_page(service_workers="block", viewport={"width":402,"height":874}, is_mobile=True, has_touch=True)
    errors, requests, pending = [], [], []
    mode = "ok"
    page.on("pageerror", lambda error: errors.append(str(error)))

    def generation(route):
        requests.append(route.request.post_data_json)
        if mode == "hold":
            pending.append(route)
        elif mode == "fail":
            route.fulfill(status=503, json=dict(error="Fixture unavailable"))
        else:
            route.fulfill(json=RESULT)

    origin = f"http://127.0.0.1:{server.server_port}"
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin+"/")
               and "/api/" not in route.request.url else route.abort())
    page.route("**/api/read-screenshots", read_fixture)
    page.route("**/api/generate", generation)
    page.add_init_script("""window.spoken=[];
        Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],
          cancel:()=>{},speak:u=>window.spoken.push(u.text),addEventListener:()=>{}}});
        window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}};""")
    page.goto(origin)
    page.click('[data-go="studio"]')

    def upload(rows):
        page.locator("#saeShotInput").set_input_files(screenshot(rows))
        expect(page.locator("#saeShotStatus")).to_contain_text("ready")
        page.click("#analyzeBtn")

    def check_layout():
        assert page.evaluate("document.documentElement.scrollWidth === 402")
        assert not page.locator(".advancedStudio").evaluate("el => el.open")
        for selector in ("#personaChoice", "#zodiacChoice"):
            expect(page.locator(selector+" > summary")).to_be_visible()
            assert page.locator(selector).evaluate("el => !!(document.querySelector('#saeShotPanel').compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)")

    check_layout()
    expect(page.locator("#personaChoiceValue")).to_have_text("Grounded Sae")
    expect(page.locator("#zodiacChoiceValue")).to_have_text("Off")
    page.click(".advancedStudio > summary")
    page.click("#firstInteractionMode")
    page.click(".advancedStudio > summary")
    page.click("#personaChoice > summary")
    page.locator("#personas button").filter(has_text="Comedian Sae").click()
    check_layout()
    page.click("#personaChoice > summary")
    page.click("#zodiacChoice > summary")
    page.click("#zodiacToggle")
    page.select_option("#targetSign","Libra")
    check_layout()
    page.reload()
    page.click('[data-go="studio"]')
    check_layout()
    expect(page.locator("#personaChoiceValue")).to_have_text("Comedian Sae")
    expect(page.locator("#zodiacChoiceValue")).to_have_text("Libra")
    if os.getenv("STUDIO_SCREENSHOT"):
        page.locator("#personaChoice").evaluate("el => el.scrollIntoView({block:'center', behavior:'instant'})")
        page.screenshot(path=os.environ["STUDIO_SCREENSHOT"])
    page.fill("#saeShotNote", "Keep it easy")
    upload([("right", BASE), ("left", ACK)])
    expect(page.locator("#replyText")).to_have_text(RESULT["reply"])
    assert requests[-1]["user_context"] == "Keep it easy"
    assert requests[-1]["persona"] == "Comedian Sae"
    assert requests[-1]["zodiac"]["enabled"]
    assert requests[-1]["first_interaction"]["enabled"]
    assert requests[-1]["zodiac"]["target_sign"] == "Libra"
    page.click("#speakReply")
    page.wait_for_function("window.spoken.length === 1")
    assert page.evaluate("window.spoken[0]") == RESULT["reply"]
    page.locator('[data-sauce="humor"]').fill("8")
    page.click("#applySauce")
    expect(page.locator("#tweakStatus")).to_contain_text("applied")
    assert requests[-1]["sauce"]["humor"] == 8
    first = requests[-1]["conversation"]
    assert first.startswith("ME:") and "Missouri" in first and first.splitlines()[1].startswith("THEM:") and "know that" in first, first
    expect(page.locator("#recommendation")).to_contain_text("Playful")
    for label, value in zip(("Smooth","Playful","Bold","Laid-back"), OPTIONS.values()):
        page.get_by_role("button", name=label, exact=True).click()
        expect(page.locator("#alternateText")).to_have_text(value)
    page.click("#emojiToggle")
    page.get_by_role("button", name="Add 🫡", exact=True).click()
    edited = RESULT["reply"] + " 🫡"
    expect(page.locator("#replyText")).to_have_text(edited)
    page.click('[data-tweak="retry"]')
    expect(page.locator("#tweakStatus")).to_contain_text("applied")
    assert requests[-1]["revision"]["mode"] == "retry"
    assert requests[-1]["revision"]["current_reply"] == edited
    page.click("#backToStudio")
    upload([("left", ACK), ("right", "Fair enough")])
    expect(page.locator("#backToStudio")).to_be_visible()
    assert requests[-1]["conversation"].count("know that") == 1
    assert "Missouri" in requests[-1]["conversation"] and "Fair enough" in requests[-1]["conversation"]
    page.click("#backToStudio")
    page.click("#saeNewExchange")
    expect(page.locator("#saeShotNote")).to_have_value("")
    page.select_option("#saeMySide","left")
    mode = "fail"
    upload([("left","Testing left"),("right","Testing right")])
    expect(page.locator("#saeShotStatus")).to_contain_text("Retry")
    assert requests[-1]["conversation"] == "ME: Testing left\nTHEM: Testing right"
    assert not page.evaluate("sessionStorage.getItem('sm_exchange_transcript')")
    mode = "hold"
    page.click("#analyzeBtn")
    page.wait_for_timeout(200)
    assert pending
    page.click("#saeNewExchange")
    pending.pop().fulfill(json=RESULT)
    page.wait_for_timeout(200)
    expect(page.locator("#replyText")).to_be_empty()
    expect(page.locator("#analyzeBtn")).to_be_enabled()
    expect(page.locator("#saeShotCount")).to_have_text("0/4 attached")
    assert not errors, errors
    print("PASS: app entry, synthetic pixel OCR both sides, four choices, recommendation, retry, context once, follow-up overlap, failed generation, reset during generation.")
    browser.close()
server.shutdown()
