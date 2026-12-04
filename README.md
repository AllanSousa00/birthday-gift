# Birthday Gift - Feliz Aniversário

Projeto de presente digital feito para uma única pessoa, com narrativa emocional e personalização centralizada.

## Estrutura

```text
/birthday-gift
 ├── index.html
 ├── css/
 │    └── style.css
 ├── js/
 │    └── script.js
 ├── assets/
 │    ├── images/
 │    ├── videos/
 │    └── audio/
 └── README.md
```

## Como personalizar

Edite apenas `js/script.js`, no objeto `pessoa`:

```js
const pessoa = {
  nome: "NOME_DA_PESSOA",
  idade: null,
  relacao: "amizade | romance | familia",
  dataAniversario: "YYYY-MM-DD",
  mensagemInicial: "",
  mensagens: [],
  videos: [],
};
```

Campos extras já suportados no mesmo objeto:

- `videos`: array de vídeos com texto contextual (`Jean`, `Marcel`, etc.)
- `surpresaMensagem`: frase liberada na surpresa interativa
- `encerramento`: texto final do abraço emocional
- `assinatura`: assinatura no rodapé

`videos`:

```js
[
  {
    arquivo: "assets/videos/video-01.mp4",
    tipo: "video/mp4",
    titulo: "Vídeo de Jean",
    etiqueta: "Amigo",
    contexto: "Mensagem emocional curta",
  },
  {
    arquivo: "assets/videos/video-02.mp4",
    tipo: "video/mp4",
    titulo: "Vídeo de Marcel",
    etiqueta: "Marido",
    contexto: "Mensagem emocional curta",
  },
];
```

`mensagens`:

```js
[
  { titulo: "Carta 1", texto: "Texto da carta..." },
  { titulo: "Carta 2", texto: "Texto da carta..." },
];
```

## Assets

- Imagens: coloque em `assets/images/`
- Vídeos: coloque em `assets/videos/`
- Áudio de fundo: `assets/audio/trilha.mp3`
- Áudio da surpresa (opcional): `assets/audio/surpresa.mp3`

## Fluxo da seção de vídeos

- O site mostra **um vídeo por vez**.
- O botão de avançar só libera quando o vídeo atual termina.
- Após finalizar todos, o restante do presente é desbloqueado automaticamente.
- O desbloqueio fica salvo no navegador (não precisa assistir tudo de novo ao recarregar).
- Após desbloquear, os vídeos aparecem em lista para rever livremente.

## Otimização aplicada

- Tema consolidado em um único padrão escuro rosa (sem sobreposições conflitantes).
- CSS limpo de seções removidas e regras duplicadas.
- Cursor custom removido para reduzir processamento e evitar ruído visual.
- Fluxo de vídeo com estado persistente para melhorar experiência em produção.

## Executar

Abra `index.html` no navegador.

## Checklist QA

- [ ] O conteúdo está claramente pessoal para essa pessoa
- [ ] Não parece template genérico
- [ ] As cartas têm linguagem humana e específica
- [ ] Os vídeos estão em `assets/videos/` e com nomes corretos
- [ ] A surpresa gera reação emocional imediata
- [ ] Layout está bom em desktop e mobile
- [ ] Contraste e legibilidade estão bons

## Créditos, licenças e políticas

Consulte [CREDITOS_E_DIREITOS.md](CREDITOS_E_DIREITOS.md) para créditos, autoria, termos dos recursos de terceiros e observações sobre direitos de uso.