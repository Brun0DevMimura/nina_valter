# BRIEFING.md — Padaria Nina & Valter

## 1. Posicionamento da Marca
- **Nome:** Padaria Nina & Valter
- **Slogan:** *Pães, Bolos, Doces & Delícias — Feitos com amor para adoçar o seu dia!*
- **Proposta de Valor:** Padaria e confeitaria artesanal afetiva que combina fornadas frescas de pães rústicos, bolos caseiros recheados e brigadeiros gourmet sob encomenda, com pedido rápido pelo WhatsApp e pagamento facilitado via Pix.
- **Objetivo Principal de Conversão:** Encantar quem acessa pelo QR Code ou link, apresentar o cardápio visual com apelo sensorial imediato e coletar encomendas estruturadas via Modal Guiado → WhatsApp + opção de pagamento por Pix estático.

---

## 2. Design Tokens (Editorial Quente + Assinatura Nina & Valter)
```css
:root {
  --bg: #F8F2E9;          /* Creme manteiga / linho quente */
  --surface: #EFE5D6;     /* Trigo suave para cards e seções alternadas */
  --surface-card: #FFFDF9;/* Papel editorial para cards do cardápio e modais */
  --ink: #261712;         /* Espresso profundo (alto contraste) */
  --muted: #6E584E;       /* Cacau suave */
  --accent: #B84A52;      /* Framboesa/terracota do logo Nina & Valter */
  --accent-dark: #96373E; /* Hover de alta elegância */
  --accent-gold: #C58B3C; /* Dourado caramelo / crosta de pão */
  --accent-ink: #FFFDF9;  /* Texto claro sobre accent */
  --pix-green: #2F855A;   /* Verde Pix confiável */
  --wa-green: #25D366;    /* Verde WhatsApp */
  --border: rgba(38, 23, 18, 0.10);
}
```
- **Tipografia Display:** `Playfair Display` (weights 500, 600, 700, italic 400/600)
- **Tipografia Body / UI:** `DM Sans` (weights 400, 500, 600, 700)

---

## 3. Roteiro Cinematográfico de 4 Atos (`#cinema-stage`)

| Ato | Scroll | Headline (Editorial) | Subtítulo / Pílulas | Cena Visual |
| :---: | :---: | :--- | :--- | :--- |
| **01** | `0–24%` | *Pães quentinhos, feitos com amor.* | Fornadas artesanais com crosta dourada, miolo macio e aroma que abraça. | Close-up editorial de cesta de pães artesanais dourados e espigas de trigo sob luz dourada da manhã, espaço limpo à esquerda para tipografia. |
| **02** | `25–52%` | *Bolos e doces que adoçam o dia.* | Recheios generosos, chocolate intenso e morangos frescos selecionados. | Bolo de chocolate artesanal com calda brilhante, morangos frescos e brigadeiros em boleira de cerâmica rosa suave, luz quente lateral. |
| **03** | `53–78%` | *Receitas de família, sem pressa.* | Pílulas glassmorphic: `Produção Artesanal` · `Encomendas Sob Medida` · `Retirada ou Entrega` | Mesa farta de padaria boutique com pães rústicos, xícara de café fumegante, fatia de bolo e docinhos em ambiente acolhedor banhado pelo sol. |
| **04** | `79–100%` | *Escolha suas delícias e encomende.* | Monte seu pedido em segundos pelo cardápio e envie direto no WhatsApp. | Composição macro apetitosa de brigadeiros gourmet e doces finos com iluminação suave e vinheta quente para destacar os CTAs (*Ver Cardápio* + *Fazer Encomenda*). |

---

## 4. Prompts de Mídia (Zero Texto / Zero Logotipos)

### 4 Cenas Cinematográficas 16:9 (`assets/scenes/`)
- **`scene-01.png`:** *Editorial food photography of warm artisanal sourdough breads, golden crusty baguettes and braided rolls in a woven wicker basket with wheat stalks on a rustic linen table, warm morning golden hour sunlight streaming from the right, soft atmospheric steam, rich warm amber and cream color grading, shallow depth of field, clean darker negative space on the left side for overlay typography, 85mm lens, photorealistic, ultra detailed, no text, no watermark, no logos.*
- **`scene-02.png`:** *Luxury artisanal chocolate layer cake with glossy dark chocolate drip, fresh glossy red strawberries and gourmet chocolate sprinkles truffles on top, resting on a dusty-rose ceramic cake stand on a warm cream marble counter, soft warm sunlit bakery background bokeh, moody warm editorial lighting, clean negative space on the left side, 85mm food photography, photorealistic, ultra detailed, no text, no watermark, no logos.*
- **`scene-03.png`:** *Wide editorial sunlit artisanal bakery table scene with crusty rustic breads in linen-lined basket, a ceramic mug of freshly poured hot coffee with gentle steam, a slice of rich chocolate layer cake and pastel pink stand with gourmet brigadeiros, warm golden sunlight through linen curtains, cozy boutique patisserie atmosphere, rich warm tones, photorealistic, 50mm lens, no text, no watermark, no logos.*
- **`scene-04.png`:** *Close-up editorial overhead-angled composition of assorted Brazilian gourmet brigadeiros (dark chocolate, coconut beijinho, strawberry bicho de pe) and golden butter pastries arranged artfully on warm handmade stoneware plates, dark espresso wood background with soft warm directional spotlight, generous calm negative space on the left, ultra appetizing food photography, photorealistic, no text, no watermark, no logos.*

### 1 Prompt de Vídeo (5s — Image-to-Video Futuro)
- *Slow smooth continuous dolly-in glide across a sunlit artisanal bakery table filled with crusty golden sourdough loaves, glossy chocolate strawberry cake, steaming coffee and gourmet brigadeiros, gentle floating flour dust and soft steam in warm golden hour light, 24fps cinema camera, no jump cuts, no text.*

---

## 5. Cardápio Inicial (Fácil de Editar em `app.js`)
Organizado em 4 categorias filtráveis:
1. **Pães Artesanais:** Pão Caseiro Tradicional, Pão Rústico de Fermentação Natural, Rosca Doce Trançada com Coco, Pão de Queijo Artesanal (pacote c/ 12 un.).
2. **Bolos Caseiros & Festivos:** Bolo Brigadeiro com Morangos, Bolo de Cenoura com Cobertura Vulcão de Chocolate, Bolo Ninho com Morango (sob encomenda).
3. **Doces & Brigadeiros:** Caixa de Brigadeiros Gourmet (12 un.), Cento de Docinhos para Festa (100 un.), Torta Banoffee Individual / Média.
4. **Kits & Encomendas:** Cesta Café da Manhã Nina & Valter, Kit Festa Doce (1 Bolo + 50 Docinhos).

---

## 6. Conversão, Modal de Encomenda & Pix Estático
- **Modal de Encomenda:**
  - Pré-seleciona o item clicado no cardápio, com controle `+ / -` de quantidade e botão para adicionar mais itens do cardápio no mesmo pedido.
  - Seletor **Retirada no local** vs. **Entrega** (exibe campos de Rua, Número, Bairro e Complemento/Referência quando Entrega está ativo).
  - Nome do cliente, data/horário desejado e observações.
  - Seletor de **Forma de Pagamento**: **Pix** (com acesso imediato ao QR Code estático + botão copiar chave), **Cartão** ou **Dinheiro** (com campo de troco).
  - Gera mensagem estruturada para WhatsApp (`https://wa.me/55...`) com todos os detalhes e total estimado.
- **Área Pix Estático:** QR Code nítido + botão "Copiar Chave Pix" + instrução *"Após o pagamento, envie o comprovante pelo WhatsApp"*.
