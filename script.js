const allQuestions = {
  easy: [
    { q: "Quem foi o descobridor oficial do Brasil?", a: "Pedro Álvares Cabral", options: ["Dom Pedro I", "Pedro Álvares Cabral", "José Bonifácio", "Pero Vaz de Caminha"] },
    { q: "Em que ano o Brasil foi descoberto?", a: "1500", options: ["1498", "1500", "1522", "1600"] },
    { q: "Qual é a capital do Brasil?", a: "Brasília", options: ["Rio de Janeiro", "São Paulo", "Salvador", "Brasília"] },
    { q: "Qual é o idioma oficial do Brasil?", a: "Português", options: ["Espanhol", "Português", "Tupi", "Francês"] },
    { q: "Quem pintou o quadro 'Abaporu'?", a: "Tarsila do Amaral", options: ["Anita Malfatti", "Tarsila do Amaral", "Portinari", "Di Cavalcanti"] },
    { q: "Qual é o prato símbolo da culinária brasileira?", a: "Feijoada", options: ["Feijoada", "Acarajé", "Moqueca", "Tapioca"] },
    { q: "Qual é o bioma predominante no Nordeste brasileiro?", a: "Caatinga", options: ["Amazônia", "Cerrado", "Caatinga", "Pantanal"] },
    { q: "Em que cidade nasceu o samba?", a: "Rio de Janeiro", options: ["Salvador", "Rio de Janeiro", "São Paulo", "Recife"] },
    { q: "Quem é o autor de 'O Guarani'?", a: "José de Alencar", options: ["Machado de Assis", "José de Alencar", "Lima Barreto", "Aluísio Azevedo"] },
    { q: "O que representa o verde da bandeira do Brasil?", a: "As matas brasileiras", options: ["O mar", "A esperança", "As matas brasileiras", "A monarquia"] },
    { q: "Quem escreveu o Hino Nacional Brasileiro?", a: "Joaquim Osório Duque Estrada", options: ["Carlos Gomes", "Joaquim Osório Duque Estrada", "Villa-Lobos", "Tom Jobim"] },
    { q: "Quem foi o primeiro presidente do Brasil?", a: "Deodoro da Fonseca", options: ["Floriano Peixoto", "Getúlio Vargas", "Deodoro da Fonseca", "Dom Pedro II"] },
    { q: "Qual é o ritmo tradicional das festas juninas?", a: "Forró", options: ["Samba", "Baião", "Forró", "Frevo"] },
    { q: "Quem é considerado o 'Rei do Baião'?", a: "Luiz Gonzaga", options: ["Dominguinhos", "Luiz Gonzaga", "Jackson do Pandeiro", "Alceu Valença"] },
    { q: "Qual cidade é famosa pelo frevo?", a: "Recife", options: ["Fortaleza", "Recife", "Salvador", "Belém"] },
    { q: "Qual é o gênero literário de 'Iracema'?", a: "Romance indianista", options: ["Crônica", "Romance realista", "Romance indianista", "Poema épico"] },
    { q: "Quem escreveu 'Capitães da Areia'?", a: "Jorge Amado", options: ["Machado de Assis", "Graciliano Ramos", "Jorge Amado", "Clarice Lispector"] },
    { q: "Qual é o símbolo central da bandeira do Brasil?", a: "Esfera azul com estrelas", options: ["Sol", "Cruz", "Esfera azul com estrelas", "Mapa do Brasil"] },
    { q: "Quem foi o primeiro imperador do Brasil?", a: "Dom Pedro I", options: ["Dom João VI", "Dom Pedro II", "Dom Pedro I", "José Bonifácio"] },
    { q: "Em que ano foi proclamada a independência do Brasil?", a: "1822", options: ["1808", "1822", "1889", "1922"] }
  ],
  medium: [
    { q: "Quem foi o autor de 'Dom Casmurro'?", a: "Machado de Assis", options: ["Machado de Assis", "José de Alencar", "Lima Barreto", "Jorge Amado"] },
    { q: "Qual foi o movimento artístico da Semana de Arte Moderna de 1922?", a: "Modernismo", options: ["Romantismo", "Realismo", "Modernismo", "Barroco"] },
    { q: "Quem é o autor de 'Grande Sertão: Veredas'?", a: "Guimarães Rosa", options: ["Clarice Lispector", "Guimarães Rosa", "Graciliano Ramos", "Jorge Amado"] },
    { q: "Quem compôs 'Aquarela do Brasil'?", a: "Ary Barroso", options: ["Tom Jobim", "Ary Barroso", "Noel Rosa", "Pixinguinha"] },
    { q: "Quem foi o líder da Inconfidência Mineira?", a: "Tiradentes", options: ["Dom Pedro I", "Tiradentes", "José Bonifácio", "Marquês de Pombal"] },
    { q: "Qual é o estilo musical da Tropicália?", a: "Mistura de ritmos brasileiros e rock", options: ["Samba puro", "Mistura de ritmos brasileiros e rock", "Música clássica", "Bossa nova tradicional"] },
    { q: "Quem dirigiu 'Central do Brasil'?", a: "Walter Salles", options: ["Glauber Rocha", "Walter Salles", "José Padilha", "Fernando Meirelles"] },
    { q: "Quem escreveu 'Vidas Secas'?", a: "Graciliano Ramos", options: ["Jorge Amado", "Clarice Lispector", "Graciliano Ramos", "José de Alencar"] },
    { q: "Quem foi Getúlio Vargas?", a: "Presidente do Brasil", options: ["Poeta", "Pintor", "Presidente do Brasil", "Cantor"] },
    { q: "O que foi a Ditadura Militar?", a: "Período de repressão política", options: ["Movimento artístico", "Período de repressão política", "Era republicana", "Movimento indígena"] },
    { q: "Quem foi Zumbi dos Palmares?", a: "Líder quilombola", options: ["Líder indígena", "Líder quilombola", "Escritor", "Político"] },
    { q: "Quem foi Chico Buarque?", a: "Músico e escritor", options: ["Pintor", "Político", "Músico e escritor", "Jornalista"] },
    { q: "Quem foi Carmen Miranda?", a: "Cantora e atriz brasileira", options: ["Escritora", "Cantora e atriz brasileira", "Pintora", "Atleta"] },
    { q: "Qual foi o objetivo do movimento modernista?", a: "Romper com o academicismo", options: ["Manter a tradição", "Romper com o academicismo", "Exaltar o passado", "Promover a arte clássica"] },
    { q: "Quem é considerado o pai da Bossa Nova?", a: "João Gilberto", options: ["Tom Jobim", "João Gilberto", "Vinicius de Moraes", "Chico Buarque"] },
    { q: "Quem escreveu 'O Auto da Compadecida'?", a: "Ariano Suassuna", options: ["Graciliano Ramos", "Ariano Suassuna", "Jorge Amado", "Nelson Rodrigues"] },
    { q: "Quem é o autor de 'Macunaíma'?", a: "Mário de Andrade", options: ["Mário de Andrade", "Oswald de Andrade", "Manuel Bandeira", "Vinicius de Moraes"] },
    { q: "Quem compôs 'Garota de Ipanema'?", a: "Tom Jobim e Vinicius de Moraes", options: ["Caetano Veloso", "Tom Jobim e Vinicius de Moraes", "Chico Buarque", "João Gilberto"] },
    { q: "Quem é o personagem central de 'Memórias Póstumas de Brás Cubas'?", a: "Brás Cubas", options: ["Bentinho", "Brás Cubas", "Santiago", "Macunaíma"] },
    { q: "Quem foi Cândido Portinari?", a: "Pintor modernista", options: ["Poeta", "Pintor modernista", "Cantor", "Ator"] }
  ],
  hard: [

  { 
    q: "Qual foi o impacto principal da Lei Eusébio de Queirós (1850) na sociedade brasileira?", 
    a: "Aboliu o tráfico internacional de escravos", 
    options: ["Deu liberdade total aos escravizados", "Criou a Lei do Ventre Livre", "Aboliu o tráfico internacional de escravos", "Determinou a reforma agrária"]
  },
  { 
    q: "Em que consiste o conceito de 'antropofagia cultural' proposto no Modernismo brasileiro?", 
    a: "A ideia de absorver influências estrangeiras e transformá-las em algo nacional", 
    options: ["O resgate de rituais indígenas", "A rejeição completa à cultura europeia", "A ideia de absorver influências estrangeiras e transformá-las em algo nacional", "A mistura entre o sagrado e o profano nas artes"]
  },
  { 
    q: "Qual região brasileira é mais conhecida pelo uso do barro em suas expressões artísticas, como no artesanato de Caruaru e Tracunhaém?", 
    a: "Nordeste", 
    options: ["Sul", "Centro-Oeste", "Nordeste", "Sudeste"]
  },
  { 
    q: "O que caracteriza a música sertaneja de raiz em relação ao sertanejo universitário?", 
    a: "Temas rurais, instrumentação simples e poesia regional", 
    options: ["Batidas eletrônicas e temas urbanos", "Temas rurais, instrumentação simples e poesia regional", "Uso de sintetizadores e vocais múltiplos", "Influência do rock norte-americano"]
  },
  { 
    q: "Qual foi a principal consequência da Ditadura Militar (1964–1985) para a produção cultural no Brasil?", 
    a: "Censura e repressão às expressões artísticas e intelectuais", 
    options: ["Incentivo à liberdade artística", "Criação de novas universidades", "Censura e repressão às expressões artísticas e intelectuais", "Valorização da cultura popular"]
  },
  { 
    q: "Como a arte indígena brasileira se diferencia das expressões artísticas ocidentais?", 
    a: "Integra o espiritual e o cotidiano, com função simbólica e ritual", 
    options: ["É puramente decorativa", "É sempre figurativa", "Integra o espiritual e o cotidiano, com função simbólica e ritual", "Usa exclusivamente tintas naturais"]
  },
  { 
    q: "O que simboliza o samba no contexto da identidade nacional brasileira?", 
    a: "A união das raízes africanas, europeias e indígenas", 
    options: ["A influência europeia na música", "A união das raízes africanas, europeias e indígenas", "A origem militar da dança", "A cultura indígena tradicional"]
  },
  { 
    q: "Qual o papel da religiosidade afro-brasileira na formação da cultura nacional?", 
    a: "Influenciou músicas, festas e tradições populares, mantendo heranças africanas vivas", 
    options: ["Foi totalmente reprimida e desapareceu", "Influenciou músicas, festas e tradições populares, mantendo heranças africanas vivas", "Ficou restrita aos quilombos", "É um fenômeno recente do século XX"]
  },
  { 
    q: "O que é o 'cinema de retomada' no Brasil?", 
    a: "Período de revitalização do cinema nacional nos anos 1990", 
    options: ["Cinema feito por militares", "Período de revitalização do cinema nacional nos anos 1990", "O movimento do Cinema Novo", "A volta do cinema mudo"]
  },
  { 
    q: "Qual foi o impacto da escravidão na formação social e cultural do Brasil contemporâneo?", 
    a: "Produziu desigualdades raciais estruturais e uma cultura marcada por resistência e mistura", 
    options: ["Criou uma sociedade homogênea", "Eliminou as diferenças culturais", "Produziu desigualdades raciais estruturais e uma cultura marcada por resistência e mistura", "Não teve influência nas relações atuais"]
  },
  { 
    q: "Por que o regionalismo é importante na literatura brasileira?", 
    a: "Revela a diversidade cultural, linguística e social do país", 
    options: ["Uniformiza a linguagem nacional", "Revela a diversidade cultural, linguística e social do país", "Apaga as tradições locais", "Valoriza apenas a cultura urbana"]
  },
  { 
    q: "Qual é o significado sociopolítico das festas juninas no Brasil?", 
    a: "Representam a valorização do campo, da colheita e das tradições populares", 
    options: ["São festas religiosas europeias", "Representam a valorização do campo, da colheita e das tradições populares", "Foram criadas por imigrantes italianos", "São celebrações militares do Império"]
  },
  { 
    q: "Como o movimento Tropicália desafiou os padrões culturais da época?", 
    a: "Misturando elementos da cultura popular com influências estrangeiras e críticas políticas", 
    options: ["Rejeitando toda influência estrangeira", "Defendendo apenas o folclore", "Misturando elementos da cultura popular com influências estrangeiras e críticas políticas", "Reproduzindo estilos clássicos"]
  },
  { 
    q: "Qual é o principal elemento da cidadania participativa?", 
    a: "Engajamento ativo do cidadão nas decisões políticas e sociais", 
    options: ["Obediência cega às leis", "Engajamento ativo do cidadão nas decisões políticas e sociais", "Abstenção eleitoral", "Dependência do Estado"]
  },
  { 
    q: "De que forma o cangaço influenciou a cultura popular nordestina?", 
    a: "Inspirou literatura de cordel, música e cinema sobre resistência e injustiça", 
    options: ["Foi apagado da memória coletiva", "Inspirou literatura de cordel, música e cinema sobre resistência e injustiça", "Influenciou apenas a política", "Não teve impacto cultural"]
  },
  { 
    q: "Por que a arte de Tarsila do Amaral é considerada um símbolo da brasilidade modernista?", 
    a: "Porque combinou formas europeias com cores e temas nacionais", 
    options: ["Porque copiou artistas estrangeiros", "Porque combinou formas europeias com cores e temas nacionais", "Porque retratou apenas temas religiosos", "Porque representou a cultura africana exclusivamente"]
  },
  { 
    q: "Como a Constituição de 1988 redefiniu o conceito de cidadania no Brasil?", 
    a: "Ampliou direitos civis, sociais e culturais, incluindo minorias e grupos marginalizados", 
    options: ["Restringiu direitos políticos", "Aumentou o poder militar", "Ampliou direitos civis, sociais e culturais, incluindo minorias e grupos marginalizados", "Eliminou a liberdade de expressão"]
  },
  { 
    q: "Qual a principal característica da literatura pós-modernista brasileira?", 
    a: "Mistura de gêneros, ironia e questionamento das verdades absolutas", 
    options: ["Rigor formal e objetividade", "Temas exclusivamente históricos", "Mistura de gêneros, ironia e questionamento das verdades absolutas", "Resgate do romantismo clássico"]
  },
  { 
    q: "O que distingue o maracatu das demais manifestações culturais brasileiras?", 
    a: "Sua origem afro-religiosa e estrutura de cortejo real simbólico", 
    options: ["Ser uma dança indígena", "Sua origem afro-religiosa e estrutura de cortejo real simbólico", "Ser uma música sertaneja", "Ser inspirada em festas europeias"]
  },
  { 
    q: "Como a cultura sertaneja contribuiu para a identidade nacional?", 
    a: "Representa valores de resistência, fé e vida simples do interior brasileiro", 
    options: ["É isolada das outras tradições", "Representa valores de resistência, fé e vida simples do interior brasileiro", "É uma invenção urbana recente", "Baseia-se apenas em modismos comerciais"]
  }

  ]
};

const points = { easy: 4, medium: 6, hard: 10 };
let selectedQuestions = [];
let score = 0;

document.getElementById("startBtn").addEventListener("click", startQuiz);

function startQuiz() {
  const main = document.getElementById("main");
  selectedQuestions = [
    ...shuffle(allQuestions.easy).slice(0,5).map(q=>({...q, level:"easy"})),
    ...shuffle(allQuestions.medium).slice(0,5).map(q=>({...q, level:"medium"})),
    ...shuffle(allQuestions.hard).slice(0,5).map(q=>({...q, level:"hard"}))
  ];
  selectedQuestions = shuffle(selectedQuestions);

  let html = `<h1>QUIZ EDUCA+</h1><form id="quizForm">`;
  selectedQuestions.forEach((q,i)=>{
    html += `
      <div class="question-container">
        <div class="question">${i+1}. ${q.q}</div>
        <div class="options">
          ${q.options.map(opt=>`
            <label><input type="radio" name="q${i}" value="${opt}">${opt}</label>
          `).join('')}
        </div>
      </div>`;
  });
  html += `<button type="submit" class="btn">Finalizar</button></form>`;
  main.innerHTML = html;

  document.getElementById("quizForm").addEventListener("submit", finishQuiz);
}

function finishQuiz(e){
  e.preventDefault();
  const form = new FormData(e.target);
  score = 0;
  let resultHTML = "<h2>Resultado</h2>";
  resultHTML += "<div id='answers'>";
  selectedQuestions.forEach((q,i)=>{
    const userAns = form.get(`q${i}`);
    const correct = userAns === q.a;
    if(correct) score += points[q.level];
    resultHTML += `<p><strong>${i+1}. ${q.q}</strong><br>
    Sua resposta: ${userAns ? userAns : "(em branco)"}<br>
    Correta: ${q.a}<br>
    ${correct ? "<span class='correct'>✔ Acertou!</span>" : "<span class='wrong'>✖ Errou</span>"}</p>`;
  });
  resultHTML += `</div><h3>Pontuação total: ${score} pontos</h3>`;
  document.getElementById("main").innerHTML = resultHTML;
}

function shuffle(arr){
  return arr.sort(()=>Math.random()-0.5);
}
