[English](README.md) · [Português](README.pt-BR.md)

![Troque de IA sem recomeçar do zero: qualquer IA lê os mesmos arquivos do projeto](docs/banner.svg)

# Multi-AI dev workflow

Você está no meio de uma funcionalidade e a sua IA bate no limite. Você abre outra, e ela não sabe de nada.

Este é um pequeno conjunto de arquivos que resolve isso. Use com duas IAs, cinco, ou apenas uma que esquece.

## Teste em um projeto

1. Copie [`AGENTS.md`](templates/AGENTS.md) e [`HANDOFF.md`](templates/HANDOFF.md) para o seu projeto e preencha as lacunas.
2. Antes de parar, diga à sua IA:

   > Atualize o HANDOFF.md com o ponto em que estamos, o que vem a seguir e o que decidimos.

3. Abra qualquer outra IA na mesma pasta e diga:

   > Leia AGENTS.md e HANDOFF.md e continue.

A ideia inteira é essa. Tudo abaixo é opcional.

## O que vem no pacote

| Arquivo | Para que serve |
|---|---|
| [`templates/AGENTS.md`](templates/AGENTS.md) | As regras do projeto, escritas uma vez só |
| [`templates/HANDOFF.md`](templates/HANDOFF.md) | Onde o trabalho parou, o que vem a seguir e por quê |
| [`ROUTING.md`](ROUTING.md) | Como escolher uma IA para cada tarefa sem queimar seus limites |
| [`skills/handoff`](skills/handoff/SKILL.md) | Escreve o handoff para você |
| [`skills/new-project`](skills/new-project/SKILL.md) | Configura os arquivos em um projeto |
| [`skills/daily-plan`](skills/daily-plan/SKILL.md) | Transforma a lista de hoje em sessões separadas de IA, com prompts prontos para colar |

Sua ferramenta não lê `AGENTS.md`? Dê a ela um arquivo de uma linha apontando para lá. [`templates/CLAUDE.md`](templates/CLAUDE.md) faz isso para o Claude Code.

## Hábitos que ajudam

- **Uma tarefa, uma sessão, uma branch.** Duas IAs nos mesmos arquivos fazem bagunça. [Git worktrees](https://git-scm.com/docs/git-worktree) mantêm tudo separado.
- **Comece pelo modelo mais barato.** Suba de nível quando ele patinar, não antes.
- **Não divida tarefas pequenas.** Cada nova sessão precisa ler o projeto de novo.
- **Peça uma segunda opinião quando importa.** Login, dados, dinheiro, produção: deixe uma IA diferente revisar essas partes.
- **Mantenha segredos fora de tudo isso.** Esses arquivos são lidos por todas as ferramentas que você usa.

## Compartilhe skills entre ferramentas

Skills são pastas com instruções que uma IA pode carregar. Mantenha uma única cópia e crie links onde suas ferramentas procuram:

```bash
# macOS e Linux
./scripts/link-skills.sh ~/.claude/skills ~/.agents/skills
```

```powershell
# Windows
.\scripts\link-skills.ps1 -All -SourceRoot "$HOME\.claude\skills" -TargetRoots "$HOME\.agents\skills"
```

Para ver antes o que aconteceria, use `./scripts/link-skills.sh --dry-run ...`, ou adicione `-DryRun` no final no Windows. Pastas que já existem não são alteradas.

## Deixe com a sua cara

Renomeie o que quiser, apague o que não precisa, troque pelas suas ferramentas. Se encontrar um hábito melhor, [abra uma issue](https://github.com/arthurribettm/multi-ai-dev-workflow/issues).

[MIT](LICENSE)
