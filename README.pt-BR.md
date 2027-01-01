[English](README.md) · [Português](README.pt-BR.md)

# Uma conversa, várias IAs

Eu falo com uma IA só. Ela decide o que importa, passa o trabalho para as outras e me conta o que preciso saber.

Uso isto todo dia, com Claude, Codex e Gemini, em vários projetos e dois computadores. Este repositório explica como funciona e traz um [kit pronto para copiar](#copie-o-kit).

![Como funciona: eu falo só com o Assistente. Ele passa trabalho aos Hubs, um por projeto, e à Operação, que abre workers e testa o que volta. Os resultados chegam por uma caixa de entrada. Cada projeto guarda a memória em arquivos: painel, contexto, decisões, minhas notas e notas da IA.](docs/team-pt.png)

## Quem faz o quê

| Papel | Trabalho | Fala comigo? |
|---|---|---|
| **Assistente** | Guarda a visão geral, discorda quando precisa e escreve o plano do dia | Sempre |
| **Operação** | Pega o próximo item da fila, entrega a um worker e testa o que volta | Não |
| **Hub** | É dono de um projeto: conhece as regras, o histórico e o próximo passo | Só quando quero detalhe |
| **Worker** | Faz uma tarefa fechada e vai embora | Não |
| **Infraestrutura** | Cuida dos robôs, dos scripts e dos dois computadores | Não |

A IA de cada papel pode mudar. Escolho a mais barata que faz bem a tarefa: [como escolher](ROUTING.md).

![Três degraus, rápido, padrão e mais forte, com Claude, Gemini e ChatGPT em todos. Comece embaixo e suba quando a IA penar.](docs/levels-pt.png)

## O caminho de um pedido

1. Eu peço no chat, do meu jeito.
2. O Assistente define como é um bom resultado e escreve na [fila](kit/operations/QUEUE.md).
3. A Operação abre um worker com um [pedido fechado](kit/briefs/worker.md): o que fazer, onde pode mexer e como provar que ficou pronto.
4. A Operação abre o resultado e testa. **Relatório de IA não é prova.**
5. Uma linha cai na [caixa de entrada](kit/assistant/INBOX.md). O Assistente lê e me conta só o que importa.

## A memória: Obsidian

Um chat esquece. Por isso cada projeto tem uma pasta de arquivos de texto, que eu abro no [Obsidian](https://obsidian.md) e as IAs leem direto. Qualquer IA nova entra no projeto lendo os mesmos arquivos.

| Arquivo | Responde a | Quem escreve |
|---|---|---|
| `PANEL` | Onde o projeto está hoje? | A IA, no fim de cada sessão |
| `CONTEXT` | O que é, para quê e com quais regras? | Muda pouco |
| `DECISIONS` | O que já decidimos, e por quê? | A IA registra, com número fixo |
| `MY-NOTES` | O que eu penso sobre isso? | **Só eu.** A IA lê e nunca apaga |
| `AI-NOTES` | O que já foi tentado e não funcionou? | A IA |

O motivo de cada decisão é o que mais importa. Sem ele, a próxima IA sugere de novo o que já foi descartado.

## O painel

![Painel de exemplo: o que depende de mim à esquerda e os projetos à direita](docs/dashboard.png)

Ele responde a duas perguntas: **o que precisa de mim** e **como está cada projeto**. As IAs não mexem nele. Cada Hub atualiza só o estado do próprio projeto, e o painel é montado a partir disso.

O meu fica no Notion, para abrir no celular: um script leva o estado para lá e traz as minhas respostas de volta. O kit vem com uma versão mais simples, que abre no navegador e não precisa de conta. Os projetos da imagem são inventados.

## Dois modos

| Estou por perto | Estou fora ou dormindo |
|---|---|
| **Parceiro:** a IA traz opções, recomenda uma e espera meu sim nas coisas grandes | **Piloto:** ela não pergunta nada, segue o que já foi decidido e anota cada ação |

Quando volto do piloto, a primeira mensagem tem até oito linhas: o que foi feito, o que travou e o que depende de mim.

## O que nenhuma IA faz

Pagar, usar senha, resolver captcha ou escrever para outra pessoa em meu nome. Regra escrita ajuda, mas pode ser esquecida. Por isso, para os casos mais graves, um script bloqueia a ação antes que ela aconteça.

## O que deu errado e virou regra

| O que aconteceu | O que mudou |
|---|---|
| Os relatórios caíam no meio da minha conversa | Eles vão para um arquivo, e só urgência interrompe |
| O aplicativo desligava o chat parado, e o alarme ia junto | O despertador fica fora do chat, no agendador do sistema |
| O que ficava só na conversa sumia quando o chat fechava ou enchia | O que importa vai para um arquivo antes de a sessão acabar |
| A lista do que dependia de mim chegou a 39 itens e ficou cansativa | Só entra o que uma IA não consegue resolver, e o urgente tem limite |
| Relatório de IA soa certo mesmo quando não está | Quem confere abre o resultado, e não é quem fez |

## Copie o kit

Precisa do [Node](https://nodejs.org) 20 ou mais novo e de uma IA que leia e escreva arquivos numa pasta.

1. Baixe este repositório e copie a pasta [`kit`](kit) para onde quiser. No Obsidian, use "Abrir pasta como cofre".
2. Crie o primeiro projeto:

   ```bash
   node hq.mjs project "Meu projeto"
   ```

3. Abra a sua IA nessa pasta e cole:

   > Você é o Assistente. Leia AGENTS.md e assistant/ROLE.md. Me faça perguntas, uma por vez, até conseguir preencher o CONTEXT.md do meu projeto e as prioridades do NOW.md. Não invente nada.

4. Abra outro chat, chame de "Meu projeto · Hub" e cole:

   > Você é o Hub deste projeto. Leia AGENTS.md e a pasta dele em brain. Diga em três linhas onde ele está e qual é o próximo passo.

5. Guarde o próximo passo que o Hub disse. O nome do projeto vira `meu-projeto`:

   ```bash
   node hq.mjs set meu-projeto --next "Preencher o CONTEXT.md com o Assistente"
   ```

6. Veja o painel e procure problemas:

   ```bash
   node hq.mjs dashboard
   node hq.mjs check
   ```

O `check` avisa quando um projeto ficou sem notícia ou sem próximo passo, um prazo passou, um link quebrou, há urgência demais ou um arquivo parece ter uma senha. Ele reconhece alguns formatos comuns de chave, não todos.

## Como eu recomendo usar

- **Primeira semana:** só o Assistente, um projeto e a memória. Se isso não ajudar, o resto também não vai.
- **Depois:** um Hub para cada projeto que você toca toda semana. Projeto parado não precisa de chat aberto.
- **Operação e piloto por último,** quando a fila tiver trabalho que não depende de você.
- **De manhã:** peça o resumo e escolha até três coisas. **À noite:** peça para gravar o que mudou.
- **Tarefa pequena:** faça na mesma conversa. Abrir outra IA custa mais do que resolver.
- **Uma vez por semana:** rode o `check` e feche o que não vale mais.

O modo piloto precisa de algo que acorde o chat, como o agendador do sistema, e de um aplicativo que aceite mensagens de fora. O kit traz as regras, não esse programa. Eu uso o Orca para abrir os chats e mandar mensagens entre eles.

**Tem só uma IA e um projeto?** Bastam dois arquivos: [`AGENTS.md`](templates/AGENTS.md), com as regras, e [`HANDOFF.md`](templates/HANDOFF.md), com onde você parou.

**Extras:** três [skills](skills) prontas, para planejar o dia, passar o trabalho adiante e preparar um projeto, e dois [scripts](scripts) que ligam uma pasta de skills a mais de uma IA.

## Limites

- É o meu jeito de trabalhar, não um produto. Os arquivos servem para qualquer IA que leia uma pasta; abrir os chats e mandar mensagens entre eles depende do aplicativo que você usa.
- Várias IAs gastam mais. Cada uma precisa ler o projeto de novo, então tarefa pequena fica em uma sessão só.
- Ainda erra. A conferência diminui o erro e não o elimina.

[MIT](LICENSE)
