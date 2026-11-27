# Roteiro de Produção — Conceito "Da Farinha ao Pão" (Scroll-Scrubbing + 3D Pop-Out)

## Onde salvar os arquivos gerados
- **Clipes de vídeo do Google Flow (`.mp4`):**
  `c:\Users\ELITEBOOK\Documents\Projetos\DotInc\NinaEValter\conceito-receita\clips\`
  Nomes exatos: `clip-01.mp4`, `clip-02.mp4`, `clip-03.mp4`, `clip-04.mp4`, `clip-05.mp4`
- **Keyframes e recortes 3D do Gemini (`.png` / `.jpg`):**
  `c:\Users\ELITEBOOK\Documents\Projetos\DotInc\NinaEValter\conceito-receita\keyframes\`
  Nomes exatos: `kf-01.png` até `kf-06.png` e (opcional para o efeito 3D por cima do texto) `pop-01-farinha.png`, `pop-02-ovo-leite.png`, `pop-03-pao-heroi.png`.

---

## Parte 1 — 6 Keyframes para gerar no Gemini (Formato 16:9)

> **Regra de ouro:** Gere todos em **16:9** e mantenha o prompt em inglês (o Gemini/Imagen e o Google Flow/Veo mantêm consistência física muito maior em inglês). Se o Gemini permitir anexar a imagem anterior como referência de cenário, anexe o `kf-01.png` ao gerar `kf-02`..`kf-06` dizendo *"Keep the exact same wooden table, camera angle and lighting"*.

### `kf-01.png` — Abertura (Pães Artesanais Prontos)
```text
Editorial cinema food photography, locked-off fixed tripod camera at a 30-degree elevated angle, 50mm lens. A rustic dark walnut wood bakery workbench centered in frame against a moody dark warm espresso-brown bakery background softly out of focus. On the center of the workbench rests a woven wicker basket brimming with freshly baked golden crusty artisanal sourdough breads and rustic rolls, delicate warm steam rising into warm golden-hour morning sunlight streaming from the upper right. Rich warm amber, cream, and espresso color grading, ultra photorealistic, 16:9 widescreen, no text, no logos, no watermark.
```

### `kf-02.png` — Saco de Farinha Virando e Derramando
```text
Editorial cinema food photography, exact same locked-off fixed tripod camera at a 30-degree elevated angle, 50mm lens, exact same rustic dark walnut wood bakery workbench and moody dark warm espresso background. The basket is gone; now a rustic brown kraft paper flour sack is tilted from the upper right pouring a dramatic silky cascade and billowing cloud of fine white wheat flour into a generous mound in the center of the workbench, fine flour dust glowing in warm golden morning sunlight streaming from the upper right. Ultra photorealistic, 16:9 widescreen, no text, no logos, no watermark.
```

### `kf-03.png` — Ovos Quebrando na Farinha
```text
Editorial cinema food photography, exact same locked-off fixed tripod camera at a 30-degree elevated angle, 50mm lens, exact same rustic dark walnut wood bakery workbench and moody dark warm espresso background. In the center of the table is the mound of white wheat flour with a shallow well in the middle; two fresh brown farm eggs are cracking open right above the well, glossy golden egg yolks and whites falling mid-air into the center of the flour with tiny delicate puffs of white flour lifting around the impact, warm golden morning sunlight from the upper right. Ultra photorealistic, 16:9 widescreen, no text, no logos, no watermark.
```

### `kf-04.png` — Leite Derramando na Mistura
```text
Editorial cinema food photography, exact same locked-off fixed tripod camera at a 30-degree elevated angle, 50mm lens, exact same rustic dark walnut wood bakery workbench and moody dark warm espresso background. In the center of the table is the white flour mound holding the glossy golden egg yolks; a handmade cream ceramic pitcher tilted from the upper right pours a smooth continuous silky ribbon of fresh white milk directly into the eggs and flour well, creating delicate luminous splashes, warm golden morning sunlight from the upper right. Ultra photorealistic, 16:9 widescreen, no text, no logos, no watermark.
```

### `kf-05.png` — Processo Artesanal (Mãos Sovando a Massa)
```text
Editorial cinema food photography, exact same locked-off fixed tripod camera at a 30-degree elevated angle, 50mm lens, exact same rustic dark walnut wood bakery workbench lightly dusted with flour and moody dark warm espresso background. Artisanal baker hands dusted with flour are gently kneading a smooth, plump, elastic round golden-cream bread dough right in the center of the workbench, delicate flour particles floating in the warm golden morning sunbeams from the upper right. Ultra photorealistic, 16:9 widescreen, no text, no logos, no watermark.
```

### `kf-06.png` — Clímax (Pão Quentinho Saindo Pronto)
```text
Editorial cinema food photography, exact same locked-off fixed tripod camera at a 30-degree elevated angle, 50mm lens, exact same rustic dark walnut wood bakery workbench lightly dusted with flour and moody dark warm espresso background. Resting heroically in the exact center of the workbench is a single breathtaking freshly baked golden-brown artisanal sourdough loaf with a deeply blistered crispy crust, flour-dusted scored ear, and soft luminous warm steam rising gently into golden morning sunbeams from the upper right. Ultra photorealistic, 16:9 widescreen, no text, no logos, no watermark.
```

---

## Parte 2 — 3 Imagens Extras para o Efeito 3D "Passando por Cima do Texto" (Gemini)

> Estas 3 imagens serão recortadas (fundo transparente) para cruzarem **na frente das letras gigantes** e darem a sensação de sair da tela!

### `pop-01-farinha.png` — Saco de Farinha + Nuvem (Isolado)
```text
Studio product photography of a rustic kraft paper flour sack tilted diagonally pouring a dynamic billowing splash of white wheat flour, completely isolated on a pure solid flat white background #FFFFFF, crisp clean edges, warm natural studio lighting, photorealistic, no shadows on background, no text, no logos.
```

### `pop-02-ovo-leite.png` — Ovo Quebrando + Respingo de Leite (Isolado)
```text
High-speed studio food photography of a cracked brown egg shell with a glossy golden egg yolk falling mid-air intertwined with a dynamic sculptural splash of fresh white milk, completely isolated on a pure solid flat white background #FFFFFF, crisp clean edges, warm bright studio lighting, photorealistic, no text, no logos.
```

### `pop-03-pao-heroi.png` — Pão Artesanal Heroico (Isolado)
```text
Studio product photography of a single freshly baked golden-brown artisanal sourdough bread loaf with crispy blistered crust and scored flour-dusted top, dramatic 3/4 floating angle, completely isolated on a pure solid flat white background #FFFFFF, crisp clean edges, warm appetizing bakery lighting, photorealistic, no text, no logos.
```

---

## Parte 3 — 5 Prompts de Clipes para o Google Flow (Modo *Frames to Video* — Start → End)

> No **Google Flow**, escolha **Frames to Video**, coloque o **Start Frame** e o **End Frame** indicados abaixo e cole o prompt correspondente.

### `clip-01.mp4` (`kf-01.png` → `kf-02.png`)
```text
Locked-off fixed tripod camera, smooth continuous cinematic slow-motion transition. The bread basket glides smoothly out of frame as a rustic kraft flour sack tilts from the upper right, pouring a velvety cascade and swirling cloud of fine white wheat flour into a neat mound at the center of the dark walnut workbench. Floating flour dust catches the warm golden morning sunlight. Seamless continuous motion, no jump cuts, no camera shake, no text.
```

### `clip-02.mp4` (`kf-02.png` → `kf-03.png`)
```text
Locked-off fixed tripod camera, smooth continuous cinematic slow-motion shot. The flour sack lifts smoothly away as the white flour settles into a soft mound with a center well. Two fresh brown eggs enter gently from above and crack open cleanly, dropping glossy golden yolks into the flour well with delicate slow-motion puffs of white flour dust illuminated by warm morning light. Seamless continuous motion, no jump cuts, no text.
```

### `clip-03.mp4` (`kf-03.png` → `kf-04.png`)
```text
Locked-off fixed tripod camera, smooth continuous cinematic slow-motion shot. The eggshells move smoothly away as a handmade cream ceramic pitcher tilts in from the upper right and pours a glossy, silky continuous stream of fresh white milk directly onto the golden egg yolks and flour mound, creating gentle luminous liquid ripples. Warm golden side-lighting, seamless continuous motion, no jump cuts, no text.
```

### `clip-04.mp4` (`kf-04.png` → `kf-05.png`)
```text
Locked-off fixed tripod camera, smooth continuous culinary motion. The milk pitcher lifts away as flour-dusted artisanal baker hands enter gently from both sides, folding and kneading the flour, eggs, and milk together into a smooth, plump, elastic round bread dough at the center of the dark walnut workbench. Soft flour dust drifts slowly through the warm golden sunbeams. Seamless continuous motion, no jump cuts, no text.
```

### `clip-05.mp4` (`kf-05.png` → `kf-06.png`)
```text
Locked-off fixed tripod camera, smooth magical continuous cinematic transformation. The baker hands pull smoothly away from the round kneaded dough. bathed in warm golden oven-like glow, the dough rises and transforms seamlessly into a deeply golden-brown freshly baked artisanal sourdough loaf with a crispy blistered crust and delicate warm steam rising into the morning sunbeams. Seamless continuous motion, no jump cuts, no text.
```
