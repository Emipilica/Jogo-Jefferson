# ENNEAD — Prompts Técnicos para Geração de Animações e GIFs por IA

Este documento reúne as especificações técnicas, parâmetros de estilo e prompts estruturados para a geração de cutscenes animadas (formato GIF ou MP4 pixel art 16-bit) e spritesheets complementares, conforme as Seções 6 e 12 da documentação de Game Design de **ENNEAD: As Contendas de Hórus e Seth**.

O sistema do jogo (`js/scenes/cutsceneScene.js`) já possui reprodução nativa e procedural em Canvas 2D perfeitamente calibrada, estando também arquitetado para receber esses arquivos pré-renderizados caso sejam gerados futuramente.

---

## 🎨 Parâmetros de Estilo e Consistência Visual

- **Direção de Arte:** 16-bit pixel art com refinamento contemporâneo, iluminação atmosférica, cores ricas e contornos nítidos (sem filtros de interpolação borrados/bicúbicos).
- **Proporção de Tela:** 16:9 (640 × 360 nativo ou 1280 × 720 com pixel scale 2×).
- **Taxa de Quadros:** 12 a 15 FPS para cutscenes cinematográficas; 8 a 12 FPS para spritesheets de caminhada/ação.
- **Paleta Dominante:**
  - Azul-marinho profundo (`#0b1c2c`, `#070a10`)
  - Lápis-lazúli e azul-celeste (`#1c3d5a`, `#2b6cb0`)
  - Ouro Real e Areia (`#f9d877`, `#e5b352`)
  - Areia, Ocre e Terracota (`#d4a373`, `#c85a32`)
  - Vermelho-queimado e Carvão para Seth (`#8b2612`, `#1a1a1a`)
  - Verde-esmeralda e Linho Sagrado para Osíris (`#15803d`, `#f8fafc`)

---

## 🎬 Prompts Estruturados para as Cutscenes

### 1. Cena 1 — O Reino de Osíris
- **Identificador:** `cutscene_shot1_osiris_reign`
- **Duração:** 4 a 6 segundos (Loop suave ou transição)
- **Prompt:**
  > `16-bit retro pixel art, high quality side view cinematic cutscene of Ancient Egypt during the golden age of Osiris. Majestic Nile river in the foreground with flowing water and specular sunlight reflections. In the background, monumental sandstone pyramids under a radiant golden sunset sky with floating sunbeams. Inside an open-air monumental hypostyle hall with lotus-headed papyrus columns, King Osiris sits serenely on a golden royal throne. Osiris has emerald-green skin, wearing the white Atef crown with red ostrich feathers, ceremonial divine beard, white linen burial shroud, holding the golden crook (Heka) and flail (Nekhakha) crossed over his chest. Warm atmospheric lighting, dust particles, swaying palm trees, nostalgic pixel art aesthetic, no modern elements, detailed pixel shading, 16:9 aspect ratio.`

---

### 2. Cena 2 — A Interrupção do Trono
- **Identificador:** `cutscene_shot2_seth_crisis`
- **Duração:** 4 a 6 segundos
- **Prompt:**
  > `16-bit pixel art dramatic cutscene of betrayal and divine discord in Ancient Egypt. Dark, stormy crimson and charcoal sky with violent desert sandstorm winds blowing through a ruined royal palace. Slanted cracked sandstone pillars. In the center, the sacred golden royal throne sits vacant and fractured with cracks. On the right, the god Seth stands imposing, muscular reddish-brown skin, black and vermilion warrior shendyt skirt, wearing the distinctive curved Sha animal head with rectangular erect ears and piercing scarlet glowing eyes, holding the tall Was sceptre. Sparks of tempest energy, red wind particles, dramatic high-contrast lighting, no gore, symbolic rupture of the throne, 16-bit side-scroller aesthetic.`

---

### 3. Cena 3 — A Fuga de Ísis
- **Identificador:** `cutscene_shot3_isis_flight`
- **Duração:** 4 a 6 segundos
- **Prompt:**
  > `16-bit pixel art nighttime cinematic scene of goddess Isis fleeing along the banks of the Nile river. Deep navy blue night sky with a full glowing silver moon and starry sky (Nut). Isis in side profile, divine appearance with radiant white linen garments, gold breastplate, crescent cow horns holding a glowing solar disc crown. Majestic feathered wings of golden and turquoise plumage spread protectively around her as she moves towards the secluded reed marshes. Gentle water ripples, swaying green papyrus reeds, glowing fireflies and water reflections, solemn and determined mood, high fidelity pixel art.`

---

### 4. Cena 4 — O Refúgio de Quemis
- **Identificador:** `cutscene_shot4_chemmis_refuge`
- **Duração:** 4 a 6 segundos
- **Prompt:**
  > `16-bit pixel art lush morning delta landscape of Chemmis (Quemis) in Lower Egypt. Dense aquatic papyrus thickets with feathery umbrella tops, serene flowing turquoise river channels, pink blooming lotus flowers on water. In the center, goddess Isis tenderly watches over Young Horus. Young Horus is a royal prince with a distinct young peregrine falcon head, curved golden beak, glowing amber eyes, wearing a white and gold shendyt skirt, small royal blue cape blowing gently, holding a wooden and gold training staff. Peaceful, sacred sanctuary atmosphere, sunlight breaking through palm tree canopies, pixel art side-view, 16:9.`

---

### 5. Cena 5 — A Conclusão da Primeira Fase (O Primeiro Pergaminho)
- **Identificador:** `cutscene_shot5_first_scroll`
- **Duração:** 4 a 6 segundos
- **Prompt:**
  > `16-bit pixel art victory animation scene in the sacred sanctuary of Chemmis. Young Horus standing atop an ancient carved sandstone altar, triumphantly raising an illuminated golden papyrus scroll adorned with royal Egyptian seals. Golden divine sparkles and mystical hieroglyphic particles radiating from the scroll. In the background, tranquil Nile reeds and the distant silhouette of the restored temple. Triumphant lighting, vivid colors, royal gold and deep lapis lazuli highlights, crisp pixel art.`

---

## 🕹️ Especificações de Spritesheets (Gameplay)

Para a produção externa de spritesheets de Hórus Jovem em PNG com canal alfa (fundo transparente):
- **Dimensões do Quadro:** 48 × 48 pixels (alinhamento em grade horizontal)
- **Posição de Registro:** Pé de apoio no pixel Y = 46, centralizado no eixo X (X = 24)
- **Animações Obrigatórias:**
  1. `horus_young_idle`: 4 quadros (respiração suave e capa)
  2. `horus_young_walk`: 6 quadros (passos ritmados)
  3. `horus_young_run`: 6 quadros (corrida com corpo inclinado e capa esticada)
  4. `horus_young_jump`: 3 quadros (impulso, ápice, queda)
  5. `horus_young_attack`: 4 quadros (antecipação, golpe do bastão com rastro dourado, recuperação)
  6. `horus_young_guard`: 2 quadros (postura defensiva com escudo de luz de Ísis)
  7. `horus_young_dodge`: 4 quadros (rolamento frontal)
  8. `horus_young_hurt`: 2 quadros (recuo com impacto)
