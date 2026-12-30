[English](README.md) · [Português](README.pt-BR.md)

# Uma conversa, várias IAs

Eu falo com uma IA só. Ela decide o que importa, passa o trabalho para as outras e me conta o que preciso saber.

Uso isto todo dia, com Claude, Codex e Gemini, em vários projetos e dois computadores. Este repositório explica como funciona e traz os arquivos para você montar o seu.

```mermaid
flowchart TD
    Eu([Eu]) <--> A[Assistente<br/>conversa, prioriza, questiona]
    A -->|fila| O[Operação<br/>executa e confere]
    A -->|pedidos| H[Hubs<br/>um dono por projeto]
    O --> W1[Worker]
    H --> W2[Worker]
    O -->|caixa de entrada| A
    H -->|caixa de entrada| A
    H -->|status| P[(Painel)]
    P <--> Eu
```

## Quem faz o quê

| Papel | Trabalho | Fala comigo? |
|---|---|---|
| **Assistente** | Guarda a visão geral, discorda quando precisa e escreve o plano do dia | Sempre |
| **Operação** | Pega o próximo item da fila, entrega a um worker e testa o que volta | Não |
| **Hub** | É dono de um projeto: conhece as regras, o histórico e o próximo passo | Só quando quero detalhe |
| **Worker** | Faz uma tarefa fechada e vai embora | Não |
| **Infraestrutura** | Cuida dos robôs, dos scripts e dos dois computadores | Não |

A IA de cada papel pode mudar. Escolho a mais barata que faz bem a tarefa: [como escolher](ROUTING.md).

## O caminho de um pedido

1. Eu peço no chat, do meu jeito.
2. O Assistente define como é um bom resultado e escreve na [fila](system/QUEUE.md).
3. A Operação abre um worker com um [pedido fechado](system/worker-brief.md): o que fazer, onde pode mexer e como provar que ficou pronto.
4. A Operação abre o resultado e testa. **Relatório de IA não é prova.**
5. Uma linha cai na [caixa de entrada](system/INBOX.md). O Assistente lê e me conta só o que importa.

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
| Uma decisão ficou só na conversa e se perdeu na sessão seguinte | O que importa vai para um arquivo antes de a sessão acabar |
| A lista do que dependia de mim passou de 30 itens, e parei de olhar | Só entra o que uma IA não consegue resolver, e o urgente tem limite |
| Um worker disse "pronto" e não estava | Quem confere não é quem fez |

## Comece pequeno

Você não precisa de tudo isto. Eu comecei com dois arquivos.

1. **Uma IA que esquece:** copie [`AGENTS.md`](templates/AGENTS.md) e [`HANDOFF.md`](templates/HANDOFF.md) para o projeto. O primeiro guarda as regras; o segundo, onde você parou.
2. **Duas ou mais IAs:** acrescente o [guia de escolha](ROUTING.md) e o [pedido de worker](system/worker-brief.md).
3. **Vários projetos:** acrescente [os papéis](system/roles.md), a fila, a caixa de entrada e os [modos](system/modes.md).

## Limites

- É o meu jeito de trabalhar, não um produto. Os arquivos servem para qualquer IA que leia uma pasta; abrir os chats e mandar mensagens entre eles depende do aplicativo que você usa.
- Várias IAs gastam mais. Cada uma precisa ler o projeto de novo, então tarefa pequena fica em uma sessão só.
- Ainda erra. A conferência diminui o erro e não o elimina.

[MIT](LICENSE)
