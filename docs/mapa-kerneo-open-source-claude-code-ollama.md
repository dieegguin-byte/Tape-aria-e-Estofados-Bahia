# MAPA COMPLETO — Kerneo × Open Source × Claude Code × Ollama

**Fase 1 — Pesquisa. Nada foi construído.**
Data: 11 de agosto de 2026
Método: clone e leitura do código-fonte, verificação de flags no CLI instalado, auditoria de 42 repositórios, 3 testes executados.

---

## 0. O que NÃO foi possível verificar

**Limite 1 — Hardware do usuário.** Esta sessão roda num contêiner Linux na nuvem (Ubuntu 24.04, Xeon 4 vCPU, 15 GB RAM, sem GPU), não no Windows do usuário. Nenhuma recomendação de modelo Ollama pode ser feita sem os dados reais da máquina.

**Limite 2 — Preços do Kerneo.** O proxy bloqueia `hotmart.com` e `pay.hotmart.com`. A página de vendas (extraída do repositório-fonte) não exibe preços. Três produtos identificados: `C105392153Y`, `P105900491U`, `S105885674C`. **Não foi possível confirmar valores.**

**Limite 3 — Só o "Lite" foi auditado.** O repositório público é o **Kerneo Lite** (MIT). O produto pago é o "Pacote Completo" (GUI própria, vozes temáticas, 2 livros, suporte). Não há acesso ao código do Full — o que se diz dele vem da página de vendas, não de evidência técnica.

---

## 1. RELATÓRIO 1 — O que o Kerneo realmente faz

Repositório: `github.com/vjdanilocoimbra/Kerneo` · Licença MIT · v0.4 beta

| Métrica | Valor |
|---|---|
| Linhas de JavaScript | 6.691 |
| Dependências npm | 5 (`better-sqlite3`, `dotenv`, `openai`, `selfsigned`, `ws`) |
| Commits | 10, autor único, quase todos "Add files via upload" (4–5 mai 2026) |
| Tamanho | 676 KB |
| Issues / PRs | 0 / 0 |

As 5 dependências já derrubam várias afirmações: não há Playwright, Whisper local, Electron, embeddings, banco vetorial nem SDK de MCP.

### Anúncio × código

| Afirmação pública | O que o código mostra | Veredito |
|---|---|---|
| Auto-evolução: cria as próprias skills | Real. `skill_create.js` gera `.js` via LLM, valida com 5 regex, salva e carrega a quente | Confirmado |
| Memória persistente SQLite | Real, simples: 3 tabelas. Busca é `LIKE '%texto%'` | Confirmado |
| 8 providers LLM com fallback | Real e bem-feito. Cooldown de 60s por provider | Confirmado |
| Controla apps e sistema | Real (`system_app_open`, `screen_capture`, `file_io`) | Confirmado |
| Busca semântica / RAG / embeddings | **Não existe.** Zero ocorrências de `embedding`/`vector` | Não encontrado |
| "Voz nativa em PT-BR" | STT e TTS via **API paga da OpenAI**. `stt()` falha sem `openai.apiKey` | Enganoso |
| "Privacidade real — nada vai pra nuvem" | Vale para o banco. **Não vale para a voz** — áudio vai para a OpenAI | Contradito |
| "Funciona offline (com Ollama)" | Só chat em texto. Offline a voz para e a busca degrada | Parcial |
| Navegação inteligente | `browser_search.js` roda `start <url>`. Não preenche formulário, não extrai dados | Exagerado |
| Loop ReAct / 17 estágios cognitivos | Só no README e no marketing. No código: regex + tool calling, máx. 5 iterações | Nome de marketing |
| Suporte a MCP | Uma menção no `TUTORIAL.md` como "próximos passos" | Não existe |
| Integração com Claude Code | Zero ocorrências no repositório | Não existe |

### O que "auto-evolução" significa tecnicamente

**Geração de código por LLM.** O modelo escreve um arquivo JavaScript seguindo um template; o arquivo passa por cinco expressões regulares (bloqueiam `eval()`, `new Function()`, `process.exit` e dois padrões destrutivos), é gravado em disco e importado dinamicamente.

Não é aprendizado, não é auto-modificação, não são agentes recursivos. É *codegen* com *hot-reload*. Boa ideia de engenharia, execução simples — e o maior problema de segurança do projeto (ver Relatório 5).

### Inventário completo (23 capacidades)

16 ferramentas: `browser_open`, `browser_search`, `file_io`, `kerneo_help`, `kerneo_self_update`, `memory_op`, `screen_capture`, `skill_create`, `skill_install_url`, `skill_iterate`, `skill_list`, `skill_remove`, `skill_share`, `system_app_open`, `system_info`, `web_search`.

7 sistemas de base: roteador multi-provider, memória SQLite, orquestrador com reflexos regex, GUI web via HTTPS local, STT, TTS, visão.

---

## 2. RELATÓRIO 2 — Alternativas gratuitas, auditadas

42 repositórios clonados; data real do último commit e arquivo de licença lidos diretamente. Não se confiou em estrelas nem em blogs.

### Memória e busca semântica

| Projeto | Último commit | Licença | Classificação |
|---|---|---|---|
| `asg017/sqlite-vec` | 2026-05-17 | Apache-2.0 ou MIT | 🟢 Busca vetorial dentro do SQLite; mantém o modelo "um arquivo, apagável" |
| `mem0ai/mem0` | 2026-08-07 | Apache-2.0 | 🟡 Mais poderoso, mais peças |
| `topoteretes/cognee` | 2026-08-10 | Apache-2.0 | 🟡 Memória com grafo; complexo para MVP |
| `basicmachines-co/basic-memory` | 2026-08-10 | AGPL-3.0 | 🟡 Markdown legível via MCP; atenção à AGPL |
| `letta-ai/letta` | 2026-08-01 | Apache-2.0 | 🟡 Ex-MemGPT; grande demais para começar |

### Navegador e automação Windows

| Projeto | Último commit | Licença | Classificação |
|---|---|---|---|
| `microsoft/playwright-mcp` | 2026-08-07 | Apache-2.0 | 🟢 Navegador real via MCP; resolve o que falta no Kerneo |
| `CursorTouch/Windows-MCP` | 2026-08-09 | MIT | 🟢 Mouse, teclado, janelas, apps |
| `wonderwhy-er/DesktopCommanderMCP` | 2026-08-04 | MIT | 🟡 Sobrepõe o que o Claude Code já faz |
| `browser-use/browser-use` | 2026-08-06 | MIT | 🟡 Autônomo, consome muitos tokens |
| `nut-tree/nut.js` | 2024-05-01 | — | 🔴 Parado há 2+ anos |
| `asweigart/pyautogui` | 2023-06-07 | BSD | 🔴 Parado há 3 anos |

### Voz (maior ganho sobre o Kerneo)

| Projeto | Último commit | Licença | Classificação |
|---|---|---|---|
| `ggml-org/whisper.cpp` | 2026-08-07 | MIT | 🟢 Whisper local real, roda em CPU. Substitui API paga por R$0 |
| `snakers4/silero-vad` | 2026-07-16 | MIT | 🟢 Detecção de fala; habilita interrupção (barge-in) |
| `hexgrad/kokoro` | 2025-08-06 | Apache-2.0 | 🟡 Leve (~82M), licença permissiva; **testar qualidade em PT-BR** |
| `OHF-Voice/piper1-gpl` | 2026-08-09 | **GPL-3.0** | 🟡 Rápido em CPU, tem vozes PT-BR; GPL restringe distribuição |
| `SYSTRAN/faster-whisper` | 2025-11-19 | MIT | 🟡 Mais rápido com GPU; manutenção mais lenta |
| `coqui-ai/TTS` | 2024-02-10 | MPL-2.0 | 🔴 Abandonado (empresa fechou) |

### Modelos, roteamento e base

| Projeto | Último commit | Licença | Classificação |
|---|---|---|---|
| `ollama/ollama` | 2026-08-10 | MIT | 🟢 Base do modo local |
| `BerriAI/litellm` | 2026-08-10 | MIT | 🟢 Roteamento + fallback, 100+ provedores |
| `modelcontextprotocol/servers` | 2026-07-29 | Apache-2.0 | 🟢 Servidores MCP oficiais |
| `ggml-org/llama.cpp` | 2026-08-11 | MIT | 🟡 Só para controle fino |

### Interface

| Projeto | Último commit | Licença | Classificação |
|---|---|---|---|
| `tauri-apps/tauri` | 2026-08-10 | Apache-2.0 ou MIT | 🟢 Desktop leve (~10 MB vs ~150 MB do Electron) |
| `Mintplex-Labs/anything-llm` | 2026-08-10 | MIT | 🟢 Desktop com RAG, licença limpa |
| `open-webui/open-webui` | 2026-07-27 | **Licença própria** | 🟡 Cláusula de marca; não é OSS padrão |
| `khoj-ai/khoj` | 2026-08-01 | AGPL-3.0 | 🟡 AGPL é exigente |

### Achado de licença relevante

O **Agent SDK da Anthropic em TypeScript não é open source**: `LICENSE.md` diz "© Anthropic PBC. All rights reserved", sob os Termos Comerciais. A versão **Python é MIT**. Preferir Python — ou o caminho do CLI, recomendado abaixo, que não tem essa questão.

---

## 3. RELATÓRIO 3 — Arquitetura proposta

### Validação empírica (testes executados nesta sessão)

**Teste 1 — orquestração programática.**
`claude -p "crie um arquivo..." --output-format json --allowedTools "Write" --permission-mode acceptEdits`
→ JSON estruturado de volta; arquivo `ola.txt` criado com o conteúdo correto.

**Teste 2 — continuidade de sessão.**
`--session-id <uuid>` num processo, `--resume <uuid>` noutro processo separado.
→ Contexto preservado (guardou 42 no turno 1, devolveu 42 no turno 2).

A documentação oficial confirma o caminho: *"To drive the same agent loop from another language, run the CLI as a subprocess with the `-p` flag and `--output-format json`."*

Flags verificados no CLI instalado (v2.1.227): `--print`, `--output-format` (`text`/`json`/`stream-json`), `--input-format`, `--resume`, `--session-id`, `--fork-session`, `--allowedTools`, `--disallowedTools`, `--permission-mode`, `--mcp-config`, `--append-system-prompt`, `--add-dir`, `--agents`.

### Diagrama

```
VOCÊ  (fala ou digita, em português)
  │
  ├─ voz: whisper.cpp local ──┐
  │                           │
  ▼                           ▼
INTERFACE  (chat + histórico + botão de permissão)
  │
  ▼
ROTEADOR DE INTENÇÃO  ← única peça 100% código próprio
  │
  ├── tarefa trivial ─────────► Ollama local          (R$0, offline)
  │
  ├── PROGRAMAÇÃO ───────────► claude -p --output-format json
  │                             --resume <id> para continuar
  │
  ├── conversa/raciocínio ────► LiteLLM → Claude / Gemini / Groq
  │
  └── ação no PC ────────────► servidores MCP
                                ├ Windows-MCP      (apps, mouse, teclado)
                                ├ playwright-mcp   (navegador real)
                                └ filesystem       (arquivos)
  │
  ▼
MEMÓRIA  SQLite + sqlite-vec   (local · legível · editável · apagável)
  │
  ▼
LOG + PERMISSÕES  (toda ação registrada; ação perigosa pede confirmação)
```

### Três decisões

**Não recriar o sistema de skills.** O Claude Code já tem skills nativas: `.claude/skills/<nome>/SKILL.md` com frontmatter YAML (`name`, `description`, `disable-model-invocation`), carregadas automaticamente ou por `/nome`. Escopo pessoal (`~/.claude/skills/`) ou por projeto.

Cobre melhor que o Kerneo por segurança: skill do Kerneo é **JavaScript executável** com acesso a `child_process` e `fs`; skill do Claude Code é **instrução em Markdown**, executada por ferramentas já sujeitas a permissões.

**Não recriar o roteador multi-provider.** O do Kerneo (527 linhas, 8 provedores) é competente. O LiteLLM faz o mesmo para 100+ provedores, é MIT, e tem equipe mantendo.

**Voz local, não voz na nuvem.** whisper.cpp + Silero VAD + Piper/Kokoro roda na máquina, R$0, offline de verdade — melhor que o Kerneo, não só equivalente.

---

## 4. RELATÓRIO 4 — Custos

| Item | Custo | Observação |
|---|---|---|
| Ollama + modelos locais | **R$0** | Ilimitado, offline |
| Todos os projetos OSS do Relatório 2 | **R$0** | Sem limite de uso |
| whisper.cpp + Silero VAD + Piper/Kokoro | **R$0** | No Kerneo isto custa por minuto de áudio |
| Kerneo Lite | **R$0** | MIT |
| Servidores MCP | **R$0** | — |
| SQLite + sqlite-vec | **R$0** | — |
| **Claude Code** | **Pago** | Documentação: exige Pro, Max, Team, Enterprise ou Console. **Plano gratuito não dá acesso.** |
| Voz do Kerneo (STT + TTS) | Pago | API OpenAI, por uso |
| Groq | R$0 com limites | Camada gratuita, sujeita a rate limit |
| Kerneo "Pacote Completo" + livros | **Não confirmado** | Hotmart bloqueado |

Valores de tabela dos planos Claude encontrados apenas em fontes secundárias (Pro US$20/mês; Max US$100 ou US$200/mês) — **não confirmados em fonte primária**. Confirmar em `claude.com/pricing`. O que está confirmado pela documentação oficial é que algum plano pago é obrigatório.

**Conclusão:** todo o resto é R$0. O único custo recorrente é o plano do Claude já existente. Nada precisa ser comprado.

---

## 5. RELATÓRIO 5 — Riscos

### Segurança

O `skill_create` do Kerneo grava código gerado por LLM e o executa **no mesmo processo Node, sem isolamento**, com acesso total a `fs` e `child_process`. A proteção são cinco regex. O próprio template *instrui* o modelo a usar `child_process`. A regra que proíbe `rm`/`del`/`format` só casa com a forma `require('child_process')`, que o template não usa (ele usa `import`).

**Mitigações obrigatórias no nosso projeto:**
- Lista de permissões explícita por ferramenta (`--allowedTools`, nunca `--dangerously-skip-permissions`)
- Confirmação obrigatória para apagar, instalar ou executar comando administrativo
- Log de toda ação
- Segredos só em `.env`, fora do repositório
- Diretório de testes isolado
- Nenhuma skill nova ganha permissão de execução automaticamente

### Licenças

- **GPL-3.0** — `piper1-gpl`. Uso local é livre; distribuir embutido tem obrigações. Kokoro (Apache-2.0) é a alternativa.
- **AGPL-3.0** — `basic-memory`, `khoj`. Alcança uso em rede.
- **Licença própria** — `open-webui`, com cláusula de marca.
- **Proprietária** — Agent SDK TypeScript da Anthropic (o Python é MIT).
- **MIT do Kerneo** — legalmente pode ser lido, usado e adaptado mantendo o aviso de copyright. Recomendação ainda assim: estudar a arquitetura e escrever código próprio.

### Manutenção

Kerneo: um único mantenedor, 10 commits por upload web, zero issues, zero PRs. Se ele parar, o projeto para.

Componentes propostos têm equipes por trás (Microsoft, ggml-org, BerriAI) — risco distribuído em vez de concentrado.

Riscos do nosso lado: o roteador de intenção é código próprio e precisa de manutenção; os flags do Claude Code podem evoluir (risco baixo — interface pública documentada); a qualidade de TTS em PT-BR precisa ser avaliada pelo usuário.

---

## 6. RELATÓRIO 6 — MVP

| Etapa | Entrega | Como | Teste |
|---|---|---|---|
| 1 | Ambiente isolado | Pasta separada, longe do Diego One | — |
| 2 | Chat + memória + logs | Python, SQLite, sem GUI | J |
| 3 | Ponte com Claude Code | `subprocess` → `claude -p --output-format json` + `--resume` | E, F |
| 4 | Permissões e confirmação | Allowlist, confirmação para ação destrutiva | D |
| 5 | Ollama para tarefas simples | Roteador: trivial → local, complexo → nuvem | H |
| 6 | Navegador e pesquisa | `playwright-mcp` | A, B, G |
| 7 | Arquivos e apps | `Windows-MCP` | C |
| 8 | Skills | Skills nativas do Claude Code (`SKILL.md`) | I |
| 9 | Interface | Web local simples; Tauri depois | — |
| 10 | Voz (opcional) | whisper.cpp + Silero VAD + Piper | — |

A voz fica por último de propósito: aumenta muito a complexidade e o sistema é plenamente útil por texto antes disso.

Cada etapa só é considerada pronta quando o teste correspondente passa e o resultado é registrado.

---

## 7. Resposta à pergunta principal

Denominador explícito: **23 capacidades distintas no Kerneo Lite** (16 ferramentas + 7 sistemas de base). A classificação é do autor deste relatório, baseada na auditoria — discutível, mas rastreável.

| Medida | Valor |
|---|---|
| Têm equivalente gratuito | **23/23 (100%)** |
| Já vêm prontas no Claude Code | 11 (48%) |
| Resolvidas instalando OSS auditado | 8 (35%) |
| Exigem código de integração próprio | 4 (17%) |

As 4 que exigem trabalho real: **roteador de intenção**, **ponte com Claude Code**, **loop de voz**, **camada de permissões e logs**. Nenhuma depende de tecnologia proprietária.

### Vale a pena comprar o Kerneo?

**Para o objetivo técnico descrito, não é necessário.** Três razões verificadas:

1. **O produto técnico central já é gratuito.** O Kerneo Lite é MIT — pode ser baixado, lido e adaptado hoje. O pacote pago acrescenta GUI, vozes, dois livros e suporte: *conteúdo e serviço*, não capacidade técnica exclusiva.

2. **Nenhuma capacidade depende dele.** As 23 têm equivalente livre, e em três frentes o caminho aberto é **melhor**: busca semântica real (o Kerneo usa `LIKE`), navegador real (ele só abre URLs), voz local gratuita (a dele é API paga).

3. **O que mais se quer, ele não tem.** A arquitetura central desejada é assistente → orquestrador → Claude Code. O Kerneo tem **zero** integração com Claude Code e **zero** suporte a MCP.

**Ressalva honesta:** se o objetivo fosse *aprender* engenharia de agentes com material didático em português e suporte direto, os livros podem ter valor próprio — não avaliável aqui, porque não foram lidos e não serão pirateados. Mas isso é decisão sobre didática, não sobre tecnologia.

**Recomendação:** não comprar nada agora. Construir o MVP do Relatório 6.

---

## 8. Pendências para a Fase 2

### Especificações da máquina (PowerShell no Windows)

```powershell
Get-CimInstance Win32_ComputerSystem |
  Select-Object @{n='RAM_GB';e={[math]::Round($_.TotalPhysicalMemory/1GB,1)}}
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores
Get-CimInstance Win32_VideoController |
  Select-Object Name, @{n='VRAM_GB';e={[math]::Round($_.AdapterRAM/1GB,1)}}
Get-PSDrive C | Select-Object @{n='Livre_GB';e={[math]::Round($_.Free/1GB,1)}}
nvidia-smi  # ignore o erro se não houver placa NVIDIA
```

Em placas com mais de 4 GB, `AdapterRAM` às vezes reporta errado; `nvidia-smi` é a fonte confiável.

**Sobre modelos Ollama:** foram encontradas listas de recomendação por faixa de VRAM, mas em blogs de ranking, e **o registro do Ollama está bloqueado nesta sessão** — nenhum nome ou tamanho de modelo pôde ser confirmado em fonte primária. Os nomes não são repetidos aqui para não induzir download de algo inexistente. Com o hardware em mãos, verificar direto em `ollama.com`.

### Diretório de teste

O prompt original trazia `[DIRETORIO_DE_TESTE]` sem preencher. Sugestão: `C:\Users\<usuário>\assistente-lab`, isolado do Diego One (que permanece intocado, conforme seção 15 do pedido).

---

## Fontes

- Código-fonte: `github.com/vjdanilocoimbra/Kerneo` (clone completo, MIT)
- Página pública: `github.com/vjdanilocoimbra/ia` (fonte do GitHub Pages)
- Documentação Claude Code: `code.claude.com/docs` — MCP, skills, Agent SDK, setup
- CLI Claude Code v2.1.227 (`claude --help`, executado localmente)
- 42 repositórios auditados por clone direto (data de commit e arquivo de licença)

**Não confirmado:** preços Hotmart, código do Kerneo Full, catálogo de modelos Ollama, valores de tabela dos planos Claude.
