# ENNEAD: As Contendas de Hórus e Seth

Jogo educativo de ação-aventura 2D em visão lateral (*side-scroller*) e puzzles narrativos, com estética retrô *pixel art* 16-bit inspirada no Antigo Egito. 

O projeto é inteiramente construído com **HTML5**, **CSS3**, **JavaScript (ES6 Modules)** e a **API HTML5 Canvas 2D**, sem dependências externas pesadas ou compiladores obrigatórios.

---

## 🏛️ Fundamentação Histórica e Mitológica
O enredo e a ambientação foram desenvolvidos a partir do **Papiro Chester Beatty I** (*The Contendings of Horus and Seth*, XX Dinastia Raméssida) e das pesquisas genealógicas da Enéade de Heliópolis (UCL *Digital Egypt*, British Museum e Global Egyptian Museum).

O jogo utiliza um sistema de distinção crítica para os diálogos:
* **`[D]` Documentado:** Fato ou diálogo diretamente preservado nas fontes egípcias e papiros.
* **`[A]` Adaptação:** Escolha narrativa e de design do grupo para jogabilidade e ritmo.
* **`[I]` Inferência:** Interpretação acadêmica onde as fontes antigas divergem.

---

## 📂 Estrutura do Projeto

```text
Jogo-Jefferson/
├── index.html                   # Página principal com container 16:9, HUD e modais
├── README.md                    # Documentação do projeto e instruções
├── Documento-codex-ENNEAD.pdf   # Documento oficial de Game Design e Fundamentação
├── História do ENNEAD...pdf     # Roteiro completo cena a cena da contenda
├── css/
│   └── style.css                # Estilização temática egípcia, responsividade e pixel art
└── js/
    ├── main.js                  # Ponto de entrada (Bootstrap do motor e cenas)
    ├── config.js                # Configurações globais (resolução virtual 640x360, física, teclas)
    ├── core/
    │   ├── engine.js            # Loop de jogo (Game Loop, delta time, renderização)
    │   ├── input.js             # Gerenciador de teclado e controles de toque virtuais
    │   ├── camera.js            # Câmera 2D com suavização (lerp), limites e screenshake
    │   ├── sound.js             # Sintetizador procedural de áudio via Web Audio API
    │   └── storage.js           # Salvamento e carregamento de progresso no localStorage
    ├── data/
    │   ├── codexData.js         # Banco de dados de divindades, locais e fontes acadêmicas
    │   └── actsData.js          # Roteiro dos 6 Atos e diálogos estruturados
    ├── entities/
    │   ├── entity.js            # Classe base para entidades móveis e interativas
    │   ├── player.js            # Controlador do jogador (Hórus / Seth / Ísis)
    │   └── npc.js               # NPCs com detecção de proximidade e balões de ação [E]
    ├── graphics/
    │   ├── sprites.js           # Animações em PNG de Hórus e sprites procedurais dos demais personagens
    │   └── renderer.js          # Renderizador de templos, colunas de lótus e partículas
    ├── scenes/
    │   ├── scene.js             # Interface base de cenas
    │   ├── sceneManager.js      # Gerenciador de transições com fade suave entre cenas
    │   ├── menuScene.js         # Menu principal interativo e estilizado
    │   ├── introScene.js        # Prólogo narrativo dos registros murais egípcios
    │   └── act1Scene.js         # Ato I jogável (Tribunal da Enéade em Heliópolis)
    └── systems/
        ├── dialogue.js          # Sistema de diálogos (efeito máquina de escrever e notas educativas)
        └── codex.js             # Sistema interativo do Codex/Enciclopédia com busca e filtros
```

---

## 🎮 Como Executar o Jogo

Como o projeto utiliza **Módulos ES6 nativos** (`import` / `export`), é recomendado servi-lo via um servidor HTTP local simples:

### Usando Python 3 (Já instalado no sistema):
```bash
# Na raiz do repositório:
python3 -m http.server 8000
```
Em seguida, abra o navegador em: **`http://localhost:8000`**

---

## 🕹️ Controles

| Ação | Teclado | Mobile / Touch |
| :--- | :--- | :--- |
| **Mover para Esquerda** | `A` ou `Seta Esquerda` | Botão `◀` |
| **Mover para Direita** | `D` ou `Seta Direita` | Botão `▶` |
| **Interagir / Avançar Diálogo** | `E`, `Enter` ou `Espaço` | Botão `Ação [E]` |
| **Abrir / Fechar Codex** | Tecla `C` | Botão `📜 CODEX` no HUD |
| **Alternar Áudio (Mute)** | Tecla `M` | Botão `🔊` no HUD |
| **Voltar / Menu** | `Esc` | Botão `⚙️` no HUD |

---

## 📜 Funcionalidades Implementadas
1. **Loop 16-bit de Alta Precisão:** Resolução virtual interna de `640x360` com escala nítida *pixelated*.
2. **Sintetizador de Áudio Procedural:** Sons de passos, diálogos em máquina de escrever, martelo de deliberação do tribunal divino, fanfarras e drone místico sem necessidade de baixar MP3s externos.
3. **Câmera com Suavização e Shake:** Câmera fluida com limites de salão e impacto visual nas falas divinas de Seth e Rá.
4. **Sistema de Diálogo & Fidelidade Histórica:** Renderiza diálogos do roteiro original destacando tags `[D]`, `[A]` e `[I]` para ensino crítico de fontes históricas.
5. **Notas Educativas Dinâmicas:** Gaveta contextual que surge após interações explicando o contexto cosmológico do Olho de Hórus, Maat e a Enéade.
6. **Codex Mitológico Integrado:** Enciclopédia acessível a qualquer momento com busca por nome, categorias da Enéade, divindades do conflito, locais sagrados e fontes museológicas.
7. **Prólogo Visual dos Registros de Parede:** Narrativa dos antecedentes de Osíris e Ísis inspirada na arte parietal dos templos egípcios.
8. **Ato I Jogável:** Caminhe com Hórus pelo Grande Salão do Tribunal em Heliópolis, fale com Thoth, inspecione o Olho Sagrado e apresente a reivindicação do trono perante Rá e Seth.