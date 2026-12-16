# Formulário de contato para O Verme Passeia

## Referência conferida
O Nyet Future tem um formulário com nome, email, assunto opcional e mensagem, campos retos, botão de envio e confirmação no próprio formulário. Ele guarda as mensagens e usa a notificação da Lovable para enviar ao proprietário do projeto, no email utilizado para entrar na conta.

No Verme, o bloco Comunidade já aparece na home e em `/comunidade`, com redes sociais e um link de parcerias para Google Forms.

## O que será feito
1. **Adicionar o formulário à Comunidade**, abaixo do bloco atual de parcerias. O mesmo formulário ficará disponível na home e em `/comunidade`, sem criar outra página nem aumentar o menu do topo. Preservar as redes, o Google Forms e as demais seções.
2. **Adaptar o visual do Nyet ao Verme:** fundo escuro, bordas retas, fontes e cores existentes, título “Contato”, nome e email lado a lado no computador e empilhados no celular, assunto opcional e mensagem. Rótulos legíveis, campos confortáveis e botão “Enviar mensagem” com ícone.
3. **Oferecer português e inglês**, incluindo validação, envio em andamento, confirmação de recebimento e mensagens de erro. Impedir cliques repetidos enquanto o envio estiver em andamento. Não prometer prazo de resposta.
4. **Guardar uma cópia privada de cada contato** no Lovable Cloud antes de enviar o email, evitando perder mensagens quando a notificação falhar. As mensagens poderão ser consultadas em Mais → Banco de dados → `contact_submissions`. Visitantes não poderão consultar, alterar ou apagar contatos.
5. **Enviar a notificação ao proprietário deste projeto**, no email de acesso à Lovable, não ao proprietário do Nyet. Incluir nome, email, assunto e mensagem; permitir responder ao visitante diretamente pelo email. O remetente será a Lovable, sem exigir configuração de domínio. Não enviar confirmação por email ao visitante.
6. **Adicionar proteção contra abuso:** validar campos no navegador e no servidor, limitar tamanho dos textos, bloquear cabeçalhos maliciosos, campo invisível contra robôs e controle de frequência no servidor. Manter mensagens e credenciais fora de registros públicos.
7. **Explicar o uso dos dados** junto ao formulário, com link para Privacidade, e ajustar somente o trecho necessário da política para descrever armazenamento e contato, sem inventar prazo de retenção.

## Detalhes técnicos
- Preservar React + Vite. O Nyet usa funções de TanStack Start, que não serão copiadas diretamente nem exigirão migração deste projeto.
- Criar um componente compartilhado de contato usando os controles e tokens existentes, com validação Zod.
- Implementar o recebimento em uma Edge Function e usar `notifyOwner` de `@lovable.dev/email-js` versão 0.12.0 ou superior exclusivamente no servidor.
- Conferir a estrutura real do banco antes da migração; criar ou ajustar `contact_submissions` com data, conteúdo e estado da notificação. Usar RLS e permissões explícitas, com acesso de gravação somente pelo servidor e sem leitura pública.
- Conferir a chave gerenciada da Lovable sem expor seu valor; provisionar pela ferramenta própria apenas se estiver ausente.
- Usar identificador da mensagem para evitar notificações duplicadas. Falha de email não deve pedir que o visitante reenvie uma mensagem já guardada.
- Não criar painel administrativo, login, serviço externo de formulários ou mudanças de sitemap, pois não haverá nova página.

## Verificação e entrega
- Testar campos obrigatórios, email inválido, limites de texto, proteção contra robôs e cliques repetidos, com testes pequenos mantidos no projeto.
- Abrir home e Comunidade em português e inglês, no celular e computador, verificando teclado, foco, contraste, mensagens e ausência de conteúdo fora da tela.
- Enviar uma mensagem de teste pelo formulário, confirmar a cópia no banco e confirmar o envio real da notificação nos registros do serviço. Apagar somente a mensagem de teste após a conferência.
- Atualizar documentação, regras técnicas e lista de tarefas sobre o formulário.

**Limite importante:** a Lovable limita notificações por hora no conjunto dos projetos da conta. A cópia privada preserva o contato se o email não for enviado. A entrega por email só será declarada confirmada após o teste real; qualquer impedimento será informado.
