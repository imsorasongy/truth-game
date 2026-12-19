
/* ══ 12-16 작가: 스토리모드 대화 인물의 얼굴 크기 통일. 그림마다 [머리 끝, 턱] 위치(위에서 몇 %)를 재어, 머리 끝~턱 길이와 턱 높이가 모두 같게 놓는다. 값이 없는 그림은 기본값 ══ */
(() => {
  const T = {}; `hero-m 3,62 hero-f 3,63 hero-f_confident 3,65 face-oh-50 4,60 face-kang 1,59 face-kang-casual 1,60 face-jung-40 1,64 face-bang 2,61 face-mother 1,64 face-baechang-plain 1,39 face-baechang-court 6,61 face-lee 1,68 face-lee-suui 0,68 face-choi 1,62 insp 1,64 kwon 4,61 face-citylaw 0,64 face-pf 0,66 face-im 1,50 face-park 7,65 face-park-suui 7,66 face-yoo 2,62 face-special 16,72 face-namki 1,47 face-anjae 2,55 face-yang 1,54 face-baeseong 1,47 face-domi 1,53 face-mun 1,52 face-gowife 1,51 prosecutor2 2,65
n50f1 3,64 n30m4 3,67 n30f1 3,62 n60m3 4,67 n60f4 5,71 n30m1 3,63 n30f3 6,69 n40m3 2,65 n50m2 5,68 n20f2 6,69 n40f1 5,66 n60f1 2,69 n50m3 3,67 n40f3 4,69 n40m1 4,66 n40f2 3,68 n40m4 3,68 n50m1 4,67 n50f3 3,70 n60f2 1,69 n60m1 2,67 n50m4 3,67 n60m4 3,69 n60f3 3,69 n20m2 5,68 n30f2 3,68 n20f3 2,68 n60m2 6,67 n30m3 3,67 n30m2 5,67 n30f4 3,67 n40m2 3,66 n50f2 4,68 n20f1 3,71
p-f2-owner 6,60 p-f2-clerk 1,62 p-f2-mom 2,62 p-f2-gear 1,58 p-f2-boss 2,63 p-m3-civil 1,60 p-f3-desk 1,62 p-f3-comp 1,62 p-f3-acct 3,64 p-f3-peer 0,58 p-f3-union 2,62 p-f3-legal 1,60 p-f3-guard 1,64 p-f3-outside 2,65 p-f4-desk 1,61 p-f4-guard 3,64 p-f4-clerk2 3,63 p-f4-arch 2,61 p-f4-clerkgu 1,63 p-f4-nurse 1,62 p-f4-books 2,64 p-f4-reporter 2,63 m-baesang 2,60 p-m4-keeper 3,62 p-mok-mgr 2,60 p-h1-cln 1,63 p-h1-lnd 1,64 p-h1-tka 1,64 p-h1-ndl 3,61 p-h1-sgp 1,60 p-h1-grd 2,62 p-h1-prs 2,60 p-h1-drvp 1,63 p-h1-ndp 0,60 p-h1-nb 3,62 p-h1-guest 2,63 p-h1-fmd 2,64 p-f3-sec 3,63 p-f3-wife 5,65 p-f4-ethics 1,62 p-m4-kimbap 1,65
h1-eom 2,48 h1-evid 3,55 h1-shim 1,47 h1-pharmacist 1,50 h1-ko 2,45 h1-tak 1,51 h1-tak-scar 1,51 h1-tak-suui 1,50 h1-no 1,51 h1-manager 2,49 h1-forensic 3,52 m-father 2,45 f-father 2,46 m-mom 3,57 f-mom 3,58 f-seong2 5,48 f-kid 8,65 m-kid 7,60`.trim().split(/\s+/).forEach((x, i, a) => { if (i % 2 === 0) T[x] = a[i + 1].split(",").map(Number); });
  const key = src => (/([\w-]+)\.webp/.exec(src || "") || [])[1] || "";
  const geo = k => T[k] || T[k.replace(/_(confident|flustered|neutral|serious)$/, "")] || [3, 64];
  const fit = () => {
    if (document.documentElement.classList.contains("pc")) return;
    const face = innerWidth >= 600 ? 200 : Math.min(176, innerWidth * .43), mid = face * .56, gap = face * .3; // 얼굴 길이, 얼굴 가운데 자리, 턱에서 대화창까지
    document.querySelectorAll("#app:not(.court) > .stage > img.who, .kscene .ks-stage img.who").forEach(im => {
      const k = key(im.getAttribute("src")); if (!k || /^judge$|silhouette/.test(k)) { if (im.dataset.nlF) { im.dataset.nlF = ""; im.removeAttribute("style"); } return; }
      const id = k + innerWidth; if (im.dataset.nlF === id) return; im.dataset.nlF = id;
      const [a, b] = geo(k), s = face / (b - a) * 100, rt = im.classList.contains("rt"), set = (p, v) => im.style.setProperty(p, v, "important");
      set("width", s + "px"); set("height", s + "px"); set("max-height", "none"); set("max-width", "none"); set("position", "absolute"); set("margin", "0");
      set("top", "auto"); set("bottom", gap - s * (1 - b / 100) + "px"); set(rt ? "right" : "left", mid - s / 2 + "px"); set(rt ? "left" : "right", "auto");
    });
  };
  // 12-16 작가: '누구와 이야기할까?'에 나란히 선 사람들과 동그란 얼굴도 같은 크기로
  const group = () => {
    if (document.documentElement.classList.contains("pc")) return;
    document.querySelectorAll(".stage > .nl-group").forEach(g => {
      const L = [...g.querySelectorAll("img")], W = g.clientWidth, id = L.length + "/" + W; if (!L.length || !W || g.dataset.nlF === id) return; g.dataset.nlF = id;
      const n = L.length, face = Math.min(innerWidth >= 600 ? 200 : 176, W * (n > 2 ? .27 : n > 1 ? .37 : .43));
      L.forEach((im, i) => {
        const [a, b] = geo(key(im.getAttribute("src"))), s = face / (b - a) * 100, x = W * (n > 2 ? [.17, .5, .83][i] : n > 1 ? [.25, .75][i] : .5), set = (p, v) => im.style.setProperty(p, v, "important");
        set("position", "absolute"); set("width", s + "px"); set("height", s + "px"); set("max-width", "none"); set("margin", "0"); set("left", x - s / 2 + "px"); set("bottom", face * .3 - s * (1 - b / 100) + "px");
      });
    });
    document.querySelectorAll(".pop-card img.nl-face:not([data-nl-f])").forEach(im => {
      const [a, b] = geo(key(im.getAttribute("src"))), h = (b - a) * 1.16, t = Math.max(0, a - (b - a) * .05); im.dataset.nlF = 1;
      im.style.setProperty("object-position", "50% 50%", "important"); im.style.setProperty("object-view-box", `inset(${t}% ${50 - h / 2}% ${100 - t - h}% ${50 - h / 2}%)`);
    });
  };
  new MutationObserver(group).observe(document.body, { childList: true, subtree: true }); addEventListener("resize", group);
  new MutationObserver(fit).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "class"] });
  addEventListener("resize", fit); fit();
})();
