# Contato

O formulário aparece na Comunidade da home e em `/comunidade`, depois do bloco de parcerias. O Google Forms e as redes sociais permanecem intactos.

## Campos e entrega

Nome, email e mensagem são obrigatórios; assunto é opcional. Interface em português e inglês. Cada mensagem é guardada antes da notificação por email ao proprietário do projeto, no endereço usado para entrar na Lovable. O proprietário pode responder ao email do visitante. Não há confirmação por email para o visitante.

As cópias ficam em **Mais → Banco de dados → contact_submissions**. Não existe página pública de mensagens nem painel administrativo novo.

## Proteção

- Validação no navegador e na função de contato: nome até 100 caracteres, email até 255, assunto até 150, mensagem até 2.000.
- Campos de cabeçalho recusam quebras de linha e caracteres nulos.
- Campo invisível identifica robôs; contatos marcados como spam não são notificados.
- Limite de 3 mensagens por email e 10 por conexão em uma hora, aplicado atomicamente no banco. Conexões são identificadas por hash protegido, não pelo endereço em texto aberto.
- Identificador de envio permite repetir uma solicitação interrompida sem guardar ou notificar duas vezes.
- RLS e permissões impedem leitura ou alteração por visitantes. Somente a função acessa os contatos com credenciais do servidor.
- A notificação usa `notifyOwner`, sem domínio próprio; a Lovable limita notificações por hora para o conjunto dos projetos da conta.
- Falha de email preserva a mensagem e não orienta o visitante a reenviar um contato já guardado.

## Verificação

Testes de regras: `bun test src/lib/contact.test.ts`.
Validar um envio pela interface, confirmar a linha no banco, conferir `sent: true` nos registros da função e apagar apenas a linha de teste pelo identificador. Não confundir armazenamento bem-sucedido com entrega de email confirmada.

Em 16/12/2026, o formulário foi aberto em PT e EN, com larguras de 390 e 1280 pixels, sem erros ou transbordamento. Um envio real pela interface respondeu com mensagem guardada e notificação enviada; os registros da função confirmaram `sent: true`. O formulário da home e o link de parcerias também foram conferidos.