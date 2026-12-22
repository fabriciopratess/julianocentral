# Suporte próprio da loja Juliano

O formulário compartilhado antigo `/suporte/novo` pertence à Kesney e enviava chamados ao painel errado.

Esta atualização em `scripts/main.js` modifica **apenas** links que apontam para `/suporte/novo`. Ela redireciona para o domínio público da Kesney Central e troca o caminho para `/suporte/loja/juliano`. Demais links e pedidos permanecem intactos. Captura tanto os links já presentes na página quanto links dinâmicos quando o visitante clica.

## Condição obrigatória
Não publicar este script até que a Kesney Central tenha sido atualizada com a rota `/suporte/loja/juliano` e o banco tenha a rota `juliano` ativa, associada ao workspace correto.

O link definitivo é
`https://kesneycentral.lovable.app/suporte/loja/juliano`.

Se a CentralCart tiver um campo próprio para URL do formulário de suporte, também é recomendado configurá-lo com esse endereço definitivo para não depender de reescrita de links em JavaScript.

## Testes
`node --check scripts/main.js` e `node scripts/test-support-routing.mjs`, executados no GitHub Actions.

O script usa o domínio público verificado do painel e não cria/ativa uma rota no banco; isso pertence ao PR #6 do repositório Kesney Central e precisa ser feito antes do deploy desta loja.
