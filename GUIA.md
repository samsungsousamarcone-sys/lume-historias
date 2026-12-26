# Como escrever uma história do Lume

A coleção é `historias.json`. O app lê este arquivo até 3 vezes por dia.

## Regras

1. **Só fatos confirmados em uma página lida nesta rodada.** Se as fontes discordam, diga "conta-se que" ou deixe de fora. Nunca escrever de memória.
2. **Palavras próprias.** Nada copiado ou traduzido frase a frase. Sem letras de música nem trechos de roteiro.
3. **Português do Brasil, simples e caloroso**, para um casal lendo no celular. Frases curtas. Nada de termo técnico.
4. Nada de boato, crime, doença, vício ou vida íntima de pessoa real. Crimes reais: sobre como o filme foi feito, sem detalhes violentos.
5. Não repetir assunto que já existe. Começar pelos lugares mais vazios. Meta: 20 em cada um.
6. Nunca apagar nem reescrever histórias existentes, a não ser para corrigir um erro com fonte.

## Formato

- `id`: letras minúsculas, números e hífen. Único.
- `tipo`: `tema` (vale para as categorias). `filme`, `serie` e `canal` são para títulos do catálogo; `filme` exige `ano`.
- **`ver`: o título que o botão do final abre.** Toda história de `tema` que fala de um filme leva `"ver": {"nomes": ["Nome no Brasil", "Nome original"], "anos": [1997]}`; de uma série, `"ver": {"nomes": ["Nome no Brasil", "Nome original"], "serie": true}`. O ano é o do lançamento e tem de estar confirmado: é ele que impede abrir outro filme de mesmo nome. Só quando não há título nenhum (um festival, um show, um lugar), escrever `"semTitulo": true`. Se o título não estiver no app, o botão leva para a primeira categoria da história: a primeira de `categorias` tem de ser a que melhor combina.
- `nomes`: lista com o assunto. `assunto`: nome curto.
- `titulo` até 70 letras, `chamada` 8 a 130, `resumo` 4 a 70.
- `paginas`: 2 a 6, cada uma com `cena`, `titulo` (até 70) e `texto` (até 260). Uma ideia por página, com um final que valha a pena.
- `cena`: só nomes que estão em `cenas.json`.
- `perguntas`: 2, para o casal conversar.
- `fontes`: 1 a 6, com `nome` e `url` https da página lida.
- `categorias`: os lugares onde aparece, com pelo menos um formato: filmes, series, curtas, desenhos, animes, documentarios, shows.
- No topo do arquivo, `em` é a data do dia, `AAAA-MM-DD`, sem nenhuma letra depois, e nunca anterior à que já está lá.

## Conferir

`node conferir.mjs` tem de terminar em "Tudo certo". Sem isso, não salvar.
