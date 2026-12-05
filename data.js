/* ===== CONTEÚDO EDITÁVEL — troque aqui sem mexer no resto do site =====
   Fotos/vídeo: coloque os arquivos na raiz do repositório (mesma pasta do index.html) e escreva o caminho. Vazio = espaço reservado. */
window.LF = {
  numero: "17",                                  // número da sorte: aparece escondido na evidência (tela 4) e no topo de TODAS as perguntas (tela 5)
  fotoEvidencia: "./evidencia.jpg",
  sombra: "./sombra-homem.jpg",             // SOMBRA PADRÃO (usada se o professor não tiver a sua). Serve de foto dos perfis (capa, quadro e fichas) até a revelação final.
                                                 // Cada professor tem a sua: sombra-mulher.jpg e sombra-homem.jpg.         // foto da sombra, raspada na tela 4
  codigo: "REBECA",                              // palavra-código (tela 8): iniciais das 6 perguntas de cada professor, nesta ordem
  carta: {
    n: "001", palavra: "Paciência.",
    texto: ["Há pessoas que não apressam nossas descobertas. Elas permanecem ao nosso lado até que sejamos capazes de encontrar as respostas por conta própria.",
            "Observar cuidadosamente quem lhe ensinou a não desistir diante do que parecia impossível."],
    assinatura: "— Um informante"
  },
  palavras: ["Paciência", "Aprendizado", "Influência", "Legado"],   // exibidas em "Todas as Palavras"

  /* Cada professor tem:
     - ficha de investigador (palavra, marcante, mania, jeito, momento, registrado, ensinamento, deixado, pista)
       Campo vazio aparece como tarja preta (sigiloso).
     - perguntas: EXATAMENTE 6, cada uma com EXATAMENTE 3 dicas. Aparecem uma por vez, na ordem, no interrogatório (tela 5).
       "respostas": a primeira é a oficial; as outras são formas aceitas.
       Maiúsculas, acentos, pontuação e artigo inicial (o/a) são ignorados; erros leves de digitação em palavras longas também.
     - video: (opcional) vídeo do professor, exibido ao concluir o interrogatório dele. Vazio = não aparece nada.
     ATENÇÃO: a 1ª letra de cada pergunta forma R-E-B-E-C-A. Ao editar um texto, mantenha a letra inicial. */
  professores: (function(){
    // PERSONAGENS FICTÍCIOS (versão de demonstração). Todas as perguntas começam com R-E-B-E-C-A; a 5ª (C) é sobre a área de cada personagem.
    const comuns=[
      {texto:"Reunir dados em linhas e colunas para fazer tabelas e cálculos é a especialidade de qual programa do Pacote Office?",respostas:["Excel","Microsoft Excel","MS Excel"],dicas:["Trabalha com planilhas e fórmulas.","É muito usado em controles e relatórios.","Seu ícone tradicional tem a letra X."]},
      {texto:"Em qual parte do computador os arquivos ficam guardados de forma permanente, mesmo com ele desligado?",respostas:["HD","SSD","Disco rígido","Disco rigido","Armazenamento"],dicas:["Não é a memória RAM.","Pode ser um disco ou uma unidade de estado sólido.","Suas siglas são HD ou SSD."]},
      {texto:"Bastante importante para não perder arquivos, como se chama a cópia de segurança dos seus dados?",respostas:["Backup","Becape","Bakup"],dicas:["Serve para recuperar arquivos em caso de problema.","É uma palavra de origem inglesa.","Começa com B e termina com P."]},
      {texto:"Em qual combinação de teclas copiamos algo selecionado no Windows?",respostas:["Ctrl + C","Control + C","Ctrl C"],dicas:["É um dos atalhos mais usados.","Costuma vir antes do comando de colar.","Usa a tecla Ctrl com a letra C."]},
      null,
      {texto:"Aplicativo muito usado para criar apresentações com slides, qual é?",respostas:["PowerPoint","Power Point","Microsoft PowerPoint","PPT"],dicas:["Organiza ideias em sequências de slides.","É comum em trabalhos e reuniões.","Seu ícone tradicional tem a letra P."]}
    ];
    const mk=(nome,sombra,area,palavra,marcante,mania,jeito,ensin,qa)=>({
      nome,sombra,area,foto:sombra,palavra,marcante,mania,jeito,
      momento:"Quando a turma entendia a matéria de primeira",
      registrado:"Aulas em que todo mundo participava",
      ensinamento:ensin,
      deixado:"A vontade de aprender sempre mais",
      pista:"Anotação do caso: toda pergunta esconde um segredo na primeira letra. Junte todas e o código da surpresa final se revela. Erre à vontade: são 3 dicas por pergunta. E atenção, haverá uma sobre a sua área, porque o informante também gosta de testar o detetive.",
      video:"", depoimento:"",
      perguntas:comuns.map(q=>q||qa)
    });
    return [
      mk("Professora Aurora","./sombra-mulher.jpg","Informática","Curiosidade","Sorriso","Sempre com um caderno na mão","Calma e atenta a ajudar","Paciência e curiosidade",
        {texto:"Cérebro do computador, qual componente executa as instruções dos programas?",respostas:["Processador","CPU"],dicas:["Fica na placa-mãe.","Sua velocidade é medida em GHz.","Sua sigla é CPU."]}),
      mk("Professor Bento","./sombra-homem.jpg","Logística","Organização","Voz firme","Conferir tudo duas vezes","Direto e justo","Organização e responsabilidade",
        {texto:"Controle de entrada e saída de produtos em um depósito é o trabalho de qual área?",respostas:["Estoque","Logística de estoque","Controle de estoque"],dicas:["Envolve contar e conferir mercadorias.","Evita faltar ou sobrar produtos.","Começa com E e é o setor do depósito."]}),
      mk("Professora Clara","./sombra-mulher.jpg","Matemática","Persistência","Risada","Resolver tudo no quadro","Exigente e acolhedora","Persistência e confiança",
        {texto:"Calcule: quanto é 15% de 200?",respostas:["30","Trinta"],dicas:["10% de 200 é 20.","5% de 200 é 10.","Some 20 com 10."]}),
      mk("Professor Davi","./sombra-homem.jpg","Português","Escuta","Bom humor","Citar um livro por aula","Brincalhão e sério na hora certa","Respeito e boa comunicação",
        {texto:"Classe de palavras que dá nome a pessoas, animais, lugares e coisas, qual é?",respostas:["Substantivo","O substantivo"],dicas:["Exemplos: casa, Maria, cachorro.","Pode ser próprio ou comum.","Começa com S."]})
    ];
  })(),
  frase: "Ensinar é deixar uma parte de si no outro.",
  // ▶ VÍDEO GERAL DO DEPOIMENTO (reserva): NÃO é mais usado: cada professor só vê o vídeo do próprio perfil (campo "depoimento").
  //   Cada professor tem o seu depoimento no campo "depoimento" dentro do próprio professor (acima).
  //   Enquanto estiver tudo vazio, a TV mostra "O depoimento será exibido aqui."
  video: "",
  albumExtra: [],                                // fotos extras: [{foto:"./f1.jpg", legenda:""}]
  final: ["Existem pessoas que passam por nossas vidas sem deixar registros oficiais.",
          "Mas algumas deixam evidências em lugares que nenhum arquivo consegue guardar.",
          "No jeito que a gente aprende,", "no jeito que a gente continua.",
          "Esta investigação termina aqui.", "A importância que você teve, não."],
  assinaturaFinal: "— Rebeca ♡",
  // ▶ MISSÕES: o texto que aparece (com efeito de digitação) quando o professor chega em cada etapa. A chave é o número da etapa (2 a 11).
  missoes: {
    2: {titulo: "A mesa do investigador", texto: "Esta é a sua mesa de trabalho. Cada objeto guarda uma pista do caso. Para começar, abra a correspondência: é ela que dá início à investigação."},
    3: {titulo: "A primeira correspondência", texto: "Leia a carta com atenção. Ela esconde uma palavra-chave importante. Quando terminar de ler, toque em Registrar Dedução para avançar."},
    4: {titulo: "A evidência", texto: "Arraste o dedo (ou o mouse) sobre a foto para raspar e revelar um número especial. Se preferir, use o botão Revelar sem raspar."},
    5: {titulo: "O interrogatório", texto: "Responda uma pergunta de cada vez. Se travar, peça uma dica: são 3 por pergunta. E fique atento: toda pergunta esconde um segredo na primeira letra."},
    6: {titulo: "O quadro de investigação", texto: "Toque na sua fotografia para abrir a sua ficha de investigador. Leia tudo com calma e depois feche a ficha para seguir a pista."},
    7: {titulo: "A frase misteriosa", texto: "Reorganize as palavras, arrastando ou tocando nelas, até formar a frase correta. Se precisar, use o botão Dica."},
    8: {titulo: "O informante", texto: "O responsável foi identificado. Agora você precisa descobrir quem é o informante. Para isso, será preciso um código secreto formado pelas iniciais das perguntas. O Caderno de Dedução pode ajudar."},
    9: {titulo: "O depoimento", texto: "Chegou a hora do depoimento. Ele foi gravado especialmente para você. Quando estiver pronto, toque em Eternizar e assista ao vídeo até o final."},
    10: {titulo: "Caso encerrado", texto: "Investigação concluída! Aqui ficam todas as memórias guardadas. Toque nas fotos para ampliar e use os botões abaixo para rever palavras, caderno, vídeo e a carta."},
    11: {titulo: "A carta", texto: "A carta está vazia. Toque em Gerar carta e uma mensagem nova aparece, e cada clique traz uma diferente. Use quantas vezes quiser."}
  },
  // ▶ CARTAS DA TELA FINAL: cada clique em "Gerar carta" monta uma mensagem nova = 1 abertura + 1 trecho do meio + 1 fecho (nunca repete a mesma combinação).
  //   Para ter ainda mais cartas diferentes, é só acrescentar frases em qualquer uma das três listas.
  cartas: {
    aberturas: [
      "Se eu pudesse guardar uma lembrança num arquivo, seria a de ter passado pela sua sala.",
      "Passou o tempo, mas algumas aulas continuam tocando dentro da gente.",
      "Quando penso em quem me ajudou a chegar até aqui, o seu nome aparece sem esforço.",
      "Nem tudo o que você ensinou cabia no caderno, e foi justamente isso que ficou.",
      "Talvez você nunca saiba o tamanho do que deixou por onde passou, então deixo registrado aqui.",
      "Esta investigação tinha só um objetivo: provar que você deixou marcas.",
      "Existem pessoas que a gente encontra no caminho e a vida muda de direção.",
      "Eu precisava dizer isso em algum lugar, e este arquivo me pareceu o lugar certo."
    ],
    meios: [
      "Você ensinou conteúdo, mas também ensinou a não desistir quando o caminho ficava difícil.",
      "Cada explicação sua transformou o que parecia impossível em algo que eu consegui fazer.",
      "Teve paciência nos dias em que eu mesma não tinha, e isso fez toda a diferença.",
      "Você enxergou potencial onde eu só via dúvida, e acreditar em mim primeiro me ensinou a acreditar também.",
      "As suas aulas viraram lembranças que eu carrego até fora da escola.",
      "O jeito como você trata as pessoas me ensinou mais do que qualquer matéria.",
      "Cada conselho, cada puxão de orelha e cada risada ficaram guardados com carinho.",
      "Foi com você que aprendi que errar faz parte e que recomeçar também é aprender.",
      "Você transformou uma sala de aula em um lugar onde dava vontade de voltar.",
      "Sem fazer barulho, você abriu portas que eu nem sabia que existiam."
    ],
    fechos: [
      "Obrigada por tudo o que você plantou. Eu levo comigo.",
      "O caso está encerrado, mas a gratidão continua aberta.",
      "A importância que você teve não cabe em nenhum registro oficial.",
      "Que você saiba, sempre: o que você ensinou continua vivo em mim.",
      "Foi uma honra ter sido sua aluna. Continuo aprendendo com você.",
      "Memórias preservadas. Gratidão eterna.",
      "Se um dia o mundo perguntar quem me inspirou, eu já sei a resposta.",
      "Esta carta termina aqui. O que você deixou em mim, não."
    ]
  }
};
