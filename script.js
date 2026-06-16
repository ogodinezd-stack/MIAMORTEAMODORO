const DEFAULT_CLAUSES = [["Cláusula primera", "Declaro que te amo mucho y que soy feliz contigo, incluso cuando la distancia o el tiempo hacen que no podamos vernos tanto."], ["Cláusula segunda", "Me comprometo a quererte con respeto, cuidarte con ternura, apoyarte en tus sueños y recordarte lo especial que eres cuando se te olvide."], ["Cláusula tercera", "Si algún día estás cansada de estudiar leyes, artículos o casos, prometo darte ánimos, hacerte reír y recordarte que puedes con todo."], ["Cláusula cuarta", "Queda establecido que tus sonrisas, tus mensajes y tu forma de ser tendrán valor probatorio suficiente para alegrarme el corazón."], ["Cláusula quinta", "Me obligo voluntariamente a elegirte bonito, a escucharte con atención y a hacerte sentir amada en los detalles pequeños."], ["Cláusula sexta", "Si mi amor desea agregar nuevas cláusulas, se tendrá por admitida su petición sin necesidad de audiencia previa."], ["Cláusula final", "Este contrato no busca atarte a nada; solo dejar por escrito algo que ya siento: quiero amarte bonito, elegirte con cariño y firmar en persona todo lo que aquí prometo."]];
    const DEFAULT_CLAUSE_TEXT = "Cláusula primera: Declaro que te amo mucho y que soy feliz contigo, incluso cuando la distancia o el tiempo hacen que no podamos vernos tanto.\n\nCláusula segunda: Me comprometo a quererte con respeto, cuidarte con ternura, apoyarte en tus sueños y recordarte lo especial que eres cuando se te olvide.\n\nCláusula tercera: Si algún día estás cansada de estudiar leyes, artículos o casos, prometo darte ánimos, hacerte reír y recordarte que puedes con todo.\n\nCláusula cuarta: Queda establecido que tus sonrisas, tus mensajes y tu forma de ser tendrán valor probatorio suficiente para alegrarme el corazón.\n\nCláusula quinta: Me obligo voluntariamente a elegirte bonito, a escucharte con atención y a hacerte sentir amada en los detalles pequeños.\n\nCláusula sexta: Si mi amor desea agregar nuevas cláusulas, se tendrá por admitida su petición sin necesidad de audiencia previa.\n\nCláusula final: Este contrato no busca atarte a nada; solo dejar por escrito algo que ya siento: quiero amarte bonito, elegirte con cariño y firmar en persona todo lo que aquí prometo.";

    const $ = (id) => document.getElementById(id);

    const nameInput = $("nameInput");
    const nameForm = $("nameForm");
    const hint = $("hint");
    const contractPaper = $("contractPaper");
    const contractName = $("contractName");
    const clausesArea = $("clausesArea");
    const editorBox = $("editorBox");
    const clausesInput = $("clausesInput");
    const downloadBox = $("downloadBox");
    const floating = $("floating");
    const toast = $("toast");

    function cleanName() {
      const value = (nameInput.value || "").trim();
      return value || "Mi amor";
    }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("show");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
    }

    function parseClauseText(text) {
      return (text || "")
        .split(/\n\s*\n/)
        .map(block => block.trim())
        .filter(Boolean);
    }

    function renderClauses() {
      clausesArea.innerHTML = "";
      const blocks = parseClauseText(clausesInput.value || DEFAULT_CLAUSE_TEXT);

      blocks.forEach(block => {
        const p = document.createElement("p");
        const splitIndex = block.indexOf(":");
        if (splitIndex > -1) {
          const strong = document.createElement("strong");
          strong.textContent = block.slice(0, splitIndex + 1) + " ";
          p.appendChild(strong);
          p.append(document.createTextNode(block.slice(splitIndex + 1).trim()));
        } else {
          p.textContent = block;
        }
        clausesArea.appendChild(p);
      });
    }

    function showContract(shouldScroll = false) {
      const n = cleanName();
      contractName.textContent = n;
      renderClauses();
      contractPaper.classList.add("show");
      editorBox.classList.add("show");
      downloadBox.classList.add("show");
      hint.textContent = "Contrato listo. Descárgalo y yo lo firmaré en persona, mi amor.";
      burstHearts(18);
      if (shouldScroll) {
        contractPaper.scrollIntoView({ behavior:"smooth", block:"start" });
      }
    }

    function contractText() {
      const n = cleanName();
      const clausesText = parseClauseText(clausesInput.value || DEFAULT_CLAUSE_TEXT).join("\n\n");
      return [
        "Contrato privado de amor bonito",
        "",
        `Comparecen: ${n}, en adelante “la persona que hace mis días más lindos”, y quien creó este regalo, en adelante “el acusado de amarte demasiado”.`,
        "",
        clausesText,
        "",
        "Descárgalo y yo lo firmaré en persona, mi amor.",
        "",
        "Firma de ella: ______________________",
        "",
        "Mi firma en persona: ______________________"
      ].join("\n");
    }

    function contractHtmlDocument() {
      const n = cleanName();
      const safe = (str) => String(str)
        .replaceAll("&","&amp;")
        .replaceAll("<","&lt;")
        .replaceAll(">","&gt;")
        .replaceAll('"',"&quot;");
      const paragraphs = parseClauseText(clausesInput.value || DEFAULT_CLAUSE_TEXT).map(block => `<p>${safe(block)}</p>`).join("\n");
      return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Contrato de amor bonito</title>
<style>
body{font-family:Georgia,serif;background:#fff8f1;color:#351421;padding:24px;line-height:1.7}
.paper{max-width:760px;margin:auto;border:2px solid #5b0b28;border-radius:22px;padding:28px;box-shadow:inset 0 0 0 8px rgba(243,198,111,.18)}
h1{text-align:center;color:#5b0b28}
.sign{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:42px}
.line{border-top:2px solid #5b0b28;text-align:center;padding-top:8px}
@media(max-width:600px){.sign{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="paper">
<h1>Contrato privado de amor bonito</h1>
<p><strong>Comparecen:</strong> ${safe(n)}, en adelante “la persona que hace mis días más lindos”, y quien creó este regalo, en adelante “el acusado de amarte demasiado”.</p>
${paragraphs}
<p style="text-align:center;font-weight:bold;color:#5b0b28">“Descárgalo y yo lo firmaré en persona, mi amor.”</p>
<div class="sign"><div class="line">Firma de ella</div><div class="line">Mi firma en persona</div></div>
</div>
</body>
</html>`;
    }

    function downloadFile(filename, content, type) {
      const blob = new Blob([content], { type });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
      }, 500);
    }

    function fileSafeName() {
      return cleanName()
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "") || "mi_amor";
    }

    function burstHearts(count) {
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          const h = document.createElement("div");
          h.className = "heart";
          const icons = ["💗","💞","🍷","✨","🌹","💌"];
          h.textContent = icons[Math.floor(Math.random()*icons.length)];
          h.style.left = (42 + Math.random()*16) + "vw";
          h.style.top = "45svh";
          h.style.setProperty("--drift", (Math.random()*180-90) + "px");
          h.style.animationDuration = (Math.random()*3+4) + "s";
          h.style.fontSize = (Math.random()*10+16) + "px";
          floating.appendChild(h);
          setTimeout(() => h.remove(), 7200);
        }, i*35);
      }
    }

    nameForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!nameInput.value.trim()) {
        showToast("Primero escribe tu nombre, mi amor 🍷");
        nameInput.focus();
        return;
      }
      showContract(true);
    });

    nameInput.addEventListener("input", () => {
      if (nameInput.value.trim().length >= 2) {
        showContract(false);
      }
    });

    $("applyEdit").addEventListener("click", () => {
      renderClauses();
      showContract(true);
      showToast("Cambios aplicados ✨");
    });

    $("addClause").addEventListener("click", () => {
      clausesInput.value = (clausesInput.value.trim() || DEFAULT_CLAUSE_TEXT) + "\n\nCláusula agregada por mi amor: Escribe aquí tu nueva cláusula romántica y legalmente adorable.";
      clausesInput.focus();
      clausesInput.setSelectionRange(clausesInput.value.length, clausesInput.value.length);
    });

    $("downloadTxt").addEventListener("click", () => {
      showContract(false);
      downloadFile(`contrato_de_amor_${fileSafeName()}.txt`, contractText(), "text/plain;charset=utf-8");
      showToast("Contrato TXT descargado 📄");
    });

    $("downloadHtml").addEventListener("click", () => {
      showContract(false);
      downloadFile(`contrato_de_amor_${fileSafeName()}.html`, contractHtmlDocument(), "text/html;charset=utf-8");
      showToast("Contrato HTML descargado 🍷");
    });

    $("copyContract").addEventListener("click", async () => {
      showContract(false);
      try {
        await navigator.clipboard.writeText(contractText());
        showToast("Contrato copiado 💌");
      } catch (error) {
        showToast("Mantén presionado el contrato para copiarlo 💌");
      }
    });

    $("printPdf").addEventListener("click", () => {
      showContract(false);
      setTimeout(() => window.print(), 200);
    });

    clausesInput.value = DEFAULT_CLAUSE_TEXT;
    renderClauses();

    setInterval(() => {
      if (Math.random() > .55) return;
      const h = document.createElement("div");
      h.className = "heart";
      const icons = ["💗","🍷","✨","💌"];
      h.textContent = icons[Math.floor(Math.random()*icons.length)];
      h.style.left = Math.random()*100 + "vw";
      h.style.top = "-30px";
      h.style.setProperty("--drift",(Math.random()*150-75)+"px");
      h.style.animationDuration = (Math.random()*3+5)+"s";
      floating.appendChild(h);
      setTimeout(() => h.remove(), 7200);
    }, 900);
