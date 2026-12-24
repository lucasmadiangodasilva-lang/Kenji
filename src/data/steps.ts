export type WhenCondition = {
  expr: string;
  op: string;
  value: string;
};

export interface OptionItem {
  label: string;
  to?: string;
  image?: string;
  emoji?: string;
}

export interface ComparisonBar {
  n?: string;
  p: number;
}

export interface ComparisonItem {
  label: string;
  image: string;
  description: string;
  percent: number;
  bars?: ComparisonBar[];
  callout: string;
}

export interface FunnelLayer {
  type:
    | "text"
    | "image"
    | "button"
    | "options"
    | "field"
    | "video"
    | "weight"
    | "height"
    | "loading"
    | "audio"
    | "metric"
    | "alert"
    | "comparison";
  html?: string;
  src?: string;
  cover?: string;
  width?: number;
  height?: number;
  basis?: number | string;
  label?: string;
  placeholder?: string;
  to?: string;
  url?: string;
  pulse?: boolean;
  delay?: number;
  name?: string;
  required?: boolean;
  multiple?: boolean;
  cols?: string;
  icon?: string;
  iconPosition?: string;
  background?: string;
  transparentImage?: boolean;
  options?: OptionItem[];
  value?: number;
  playerId?: string;
  accountId?: string;
  title?: string;
  subtitle?: string;
  seconds?: number;
  showTitle?: boolean;
  showPercent?: boolean;
  showProgress?: boolean;
  percent?: number;
  legends?: string[];
  color?: string;
  showDot?: boolean;
  variant?: string;
  when?: WhenCondition[][];
  items?: ComparisonItem[];
}

export interface FunnelStep {
  id: string;
  title: string;
  showProgress?: boolean;
  layers: FunnelLayer[];
  n: number;
}

export const FUNNEL_STEPS: FunnelStep[] = [
  {
    "id": "h01-capa",
    "title": "h01-capa",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\">FAÇA ESSA RECEITA DO ROXO JAPONÊS NA SUA CASA PARA SECAR A BARRIGA RÁPIDO EM CASA</h2>"
      },
      {
        "type": "image",
        "src": "/assets/capa-kenji-bullets3.webp",
        "width": 1254,
        "height": 1340
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"color: rgb(3, 7, 18);\">Sem ginásio, sem largar a cerveja e sem gastar uma fortuna por mês em canetas. A barriga seca rápido. Faça a avaliação de 1 minuto e pegue a sua receita sob medida 👇</span></p>"
      },
      {
        "type": "button",
        "label": "QUERO MINHA RECEITA AGORA 👉🏼",
        "to": "h02-objetivo",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 1
  },
  {
    "id": "h02-objetivo",
    "title": "h02-objetivo",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">O que você quer melhorar no seu corpo?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Escolha tudo o que você quer conquistar:</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_UKTHMo",
        "multiple": true,
        "cols": "grid-cols-2",
        "icon": "select",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>⚖️ Perder peso</p>"
          },
          {
            "label": "<p>🔥 Secar a barriga</p>"
          },
          {
            "label": "<p>👕 Voltar a vestir minhas roupas com conforto</p>"
          },
          {
            "label": "<p>⚡ Ter mais energia e disposição</p>"
          },
          {
            "label": "<p>💪 Me sentir bem ao tirar a camisa</p>"
          },
          {
            "label": "<p>❤️ Cuidar melhor da minha saúde</p>"
          },
          {
            "label": "<p>🎈 Reduzir o inchaço da barriga</p>"
          },
          {
            "label": "<p>😎 Melhorar minha autoestima</p>"
          }
        ]
      },
      {
        "type": "button",
        "label": "CONTINUAR",
        "to": "h05-onde",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 2
  },
  {
    "id": "h05-onde",
    "title": "h05-onde",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Onde você quer eliminar gordura primeiro?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Selecione abaixo:</u></p>"
      },
      {
        "type": "image",
        "src": "/assets/corpo-homem-916.webp",
        "width": 720,
        "height": 1280,
        "basis": "45"
      },
      {
        "type": "options",
        "name": "opcoes_QBhIlY",
        "multiple": true,
        "cols": "grid-cols-1",
        "icon": "select",
        "background": "contrast",
        "transparentImage": true,
        "basis": "55",
        "options": [
          {
            "label": "<p>Barriga</p>"
          },
          {
            "label": "<p>Laterais da cintura</p>"
          },
          {
            "label": "<p>Peito</p>"
          },
          {
            "label": "<p>Papada</p>"
          },
          {
            "label": "<p>Costas</p>"
          },
          {
            "label": "<p>Braços</p>"
          }
        ]
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h03-idade",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 3
  },
  {
    "id": "h03-idade",
    "title": "h03-idade",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Vamos montar a sua receita para perder 12kg em 30 dias!</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Qual é a sua idade?</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_0ZyAqh",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>30 a 39 anos</p>",
            "image": "/media/idade-homem-1-h15.webp",
            "to": "h04-quilos"
          },
          {
            "label": "<p>40 a 49 anos</p>",
            "image": "/media/idade-homem-2-h15.webp",
            "to": "h04-quilos"
          },
          {
            "label": "<p>50 a 59 anos</p>",
            "image": "/media/idade-homem-3-h15.webp",
            "to": "h04-quilos"
          },
          {
            "label": "<p>60 anos ou mais</p>",
            "image": "/media/idade-homem-4-h15.webp",
            "to": "h04-quilos"
          }
        ]
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"background-color: rgb(249, 250, 251); color: rgb(3, 7, 18);\">Depois dos 40 o fogo digestivo apaga mais rápido, e a sua receita é ajustada para a sua idade.</span></p>"
      }
    ],
    "n": 4
  },
  {
    "id": "h04-quilos",
    "title": "h04-quilos",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Quantos quilos você quer perder?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">O Mounjaro Roxo Japonês reacende o seu fogo digestivo e queima a gordura de forma acelerada.</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_fzuSPo",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Até 10 kg</p>",
            "image": "/media/inlead/uploads/24117/2025-06-28/oxjoA-peso-5-a-10kg-1.webp",
            "to": "h06-nome"
          },
          {
            "label": "<p>Mais de 10 até 20 kg</p>",
            "image": "/media/inlead/uploads/24117/2025-06-28/V03fw-peso-15-a-20kg-1.webp",
            "to": "h06-nome"
          },
          {
            "label": "<p>Mais de 20 kg</p>",
            "image": "/media/inlead/uploads/24117/2025-06-28/oTL90-20kg.webp",
            "to": "h06-nome"
          },
          {
            "label": "<p>Ainda não sei, quero perder barriga</p>",
            "image": "/media/inlead/uploads/24117/2025-06-28/tSvjq-design-sem-nome-2025-06-28t161231324.webp",
            "to": "h06-nome"
          }
        ]
      }
    ],
    "n": 5
  },
  {
    "id": "h06-nome",
    "title": "h06-nome",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Qual é o seu nome?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">A sua receita para perder 12kg em 30 dias vai sair no seu nome.</u></p>"
      },
      {
        "type": "field",
        "name": "nome02",
        "placeholder": "Digite seu nome...",
        "required": true
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h07-corpo",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 6
  },
  {
    "id": "h07-corpo",
    "title": "h07-corpo",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, qual opção mais se parece com o seu corpo hoje?</strong></h2>"
      },
      {
        "type": "options",
        "name": "opcoes_XimRp0",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Peso normal, mas com barriga</p>",
            "image": "/media/corpo-homem-1-h17.webp",
            "to": "h08-vida"
          },
          {
            "label": "<p>Barriga mais saliente</p>",
            "image": "/media/corpo-homem-2-h17.webp",
            "to": "h08-vida"
          },
          {
            "label": "<p>Acima do peso no corpo todo</p>",
            "image": "/media/corpo-homem-3-h17.webp",
            "to": "h08-vida"
          }
        ]
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"background-color: rgb(249, 250, 251); color: rgb(3, 7, 18);\">Escolha a imagem que mais se aproxima de como você se vê hoje.</span></p>"
      }
    ],
    "n": 7
  },
  {
    "id": "h08-vida",
    "title": "h08-vida",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, como o seu peso afeta o seu dia a dia?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Pode marcar mais de uma:</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_ysvxAC",
        "multiple": true,
        "cols": "grid-cols-1",
        "icon": "select",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>As calças não fecham e a camisa marca a barriga</p>",
            "emoji": "👖"
          },
          {
            "label": "<p>Evito tirar a camisa na praia ou na piscina</p>",
            "emoji": "🤦"
          },
          {
            "label": "<p>Chego do trabalho sem disposição</p>",
            "emoji": "😪"
          },
          {
            "label": "<p>Me sinto menos confiante na intimidade</p>",
            "emoji": "😞"
          },
          {
            "label": "<p>O médico já falou da minha pressão ou da glicose</p>",
            "emoji": "🩺"
          }
        ]
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h09-espelho",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 8
  },
  {
    "id": "h09-espelho",
    "title": "h09-espelho",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Você está satisfeito com o que vê no espelho?</strong></h2>"
      },
      {
        "type": "options",
        "name": "opcoes_HEuB1v",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": false,
        "basis": 100,
        "options": [
          {
            "label": "<p>Não. Tenho vergonha de tirar a camisa</p>",
            "emoji": "😞",
            "to": "h10-dia"
          },
          {
            "label": "<p>Mais ou menos. Evito me olhar de lado</p>",
            "emoji": "😕",
            "to": "h10-dia"
          },
          {
            "label": "<p>Sim, mas quero me cuidar antes que piore</p>",
            "emoji": "🙂",
            "to": "h10-dia"
          }
        ]
      }
    ],
    "n": 9
  },
  {
    "id": "h10-dia",
    "title": "h10-dia",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Quais dessas situações acontecem com você?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Pode marcar mais de uma:</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_2Z5IzN",
        "multiple": true,
        "cols": "grid-cols-1",
        "icon": "select",
        "background": "contrast",
        "transparentImage": false,
        "basis": 100,
        "options": [
          {
            "label": "<p>Sinto muita fome à noite</p>",
            "emoji": "🌙"
          },
          {
            "label": "<p>Exagero na comida ou bebida no fim de semana</p>",
            "emoji": "🍺"
          },
          {
            "label": "<p>Costumo comer fora ou levar marmita</p>",
            "emoji": "🍱"
          },
          {
            "label": "<p>Não tenho tempo para ginásio</p>",
            "emoji": "🕗"
          },
          {
            "label": "<p>Durmo mal e acordo cansado</p>",
            "emoji": "🛌"
          },
          {
            "label": "<p>Sinto cansaço ao subir escadas</p>",
            "emoji": "🥵"
          }
        ]
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"background-color: rgb(249, 250, 251); color: rgb(3, 7, 18);\">Nada disso vai te impedir de perder 12kg em 30 dias: a receita se encaixa na sua rotina.</span></p>"
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h11-como-funciona",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 10
  },
  {
    "id": "h11-como-funciona",
    "title": "h11-como-funciona",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, veja o vídeo abaixo do Seu Kenji e entenda como tudo vai funcionar</strong></h2>"
      },
      {
        "type": "video",
        "playerId": "6b28815e29914b66875802ee",
        "accountId": "eb7cb402-c96c-4733-ac91-b49168006070"
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h12-impede",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 11
  },
  {
    "id": "h12-impede",
    "title": "h12-impede",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">O que mais te impediu de emagrecer até hoje?</strong></h2>"
      },
      {
        "type": "options",
        "name": "opcoes_bf8uk0",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Falta de tempo</p><p>Minha rotina é corrida e sobra pouco tempo para me cuidar.</p>",
            "emoji": "🕗",
            "to": "h13-resolve"
          },
          {
            "label": "<p>Manter a alimentação</p><p>Tenho dificuldade para manter uma rotina no fim de semana.</p>",
            "emoji": "🍺",
            "to": "h13-resolve"
          },
          {
            "label": "<p>Efeito sanfona</p><p>Perco peso, mas depois engordo de novo.</p>",
            "emoji": "😬",
            "to": "h13-resolve"
          },
          {
            "label": "<p>Dinheiro</p><p>Algumas opções para emagrecer pesam no meu bolso.</p>",
            "emoji": "💸",
            "to": "h13-resolve"
          }
        ]
      }
    ],
    "n": 12
  },
  {
    "id": "h13-resolve",
    "title": "h13-resolve",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">A nossa receita resolve isso para você!</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">O Mounjaro Roxo Japonês age enquanto você dorme, queimando gordura de forma acelerada.</u></p>"
      },
      {
        "type": "image",
        "src": "/media/como-funciona-homem-h33.webp",
        "width": 768,
        "height": 1376
      },
      {
        "type": "button",
        "label": "ENTENDI, QUERO CONTINUAR",
        "to": "h14-beneficios",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 13
  },
  {
    "id": "h14-beneficios",
    "title": "h14-beneficios",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, quais resultados você quer sentir primeiro?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Vamos ajustar a sua receita para chegar neles mais rápido.</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_F7PLBg",
        "multiple": true,
        "cols": "grid-cols-2",
        "icon": "select",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Menos volume na barriga</p>"
          },
          {
            "label": "<p>Roupas mais confortáveis e cintura menor</p>"
          },
          {
            "label": "<p>Mais disposição ao longo do dia</p>"
          },
          {
            "label": "<p>Mais confiança na intimidade</p>"
          },
          {
            "label": "<p>Sono mais profundo</p>"
          },
          {
            "label": "<p>Mais facilidade para manter hábitos saudáveis</p>"
          },
          {
            "label": "<p>Menos sensação de inchaço</p>"
          },
          {
            "label": "<p>Autoestima e confiança de volta</p>"
          }
        ]
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h15-peso",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 14
  },
  {
    "id": "h15-peso",
    "title": "h15-peso",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Qual é o seu peso hoje?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Com isso calculamos a quantidade exata de Mounjaro Roxo Japonês para o seu corpo.</u></p>"
      },
      {
        "type": "weight",
        "name": "pesoatualm2",
        "value": 90
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"background-color: rgb(249, 250, 251); color: rgb(3, 7, 18);\">Baseado nisso, ajustamos a dose ideal para você perder até 12kg em 30 dias!</span></p>"
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h16-altura",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 15
  },
  {
    "id": "h16-altura",
    "title": "h16-altura",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Qual é a sua altura?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">A altura também influencia no metabolismo!</u></p>"
      },
      {
        "type": "height",
        "name": "alturam2",
        "value": 175
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"color: rgb(3, 7, 18); background-color: rgb(249, 250, 251);\">Isso&nbsp;nos&nbsp;ajudará&nbsp;a&nbsp;calcular&nbsp;a&nbsp;quantidade&nbsp;exata&nbsp;do&nbsp;Mounjaro&nbsp;Roxo&nbsp;Japonês&nbsp;para&nbsp;seu&nbsp;corpo.</span></p>"
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h17-meta",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 16
  },
  {
    "id": "h17-meta",
    "title": "h17-meta",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Qual peso você quer alcançar?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Estamos quase lá! Vamos ajustar a receita para você chegar nele em 30 dias.</u></p>"
      },
      {
        "type": "weight",
        "name": "pesodesejadom2",
        "value": 78
      },
      {
        "type": "text",
        "html": "<p class=\"ql-align-center\"><span style=\"background-color: rgb(249, 250, 251); color: rgb(3, 7, 18);\">Baseado nisso, ajustamos a dose ideal para os melhores resultados!</span></p>"
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h18-rotina",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 17
  },
  {
    "id": "h18-rotina",
    "title": "h18-rotina",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Como é o seu dia a dia?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">A sua rotina também faz diferença!</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_yhAKCE",
        "multiple": true,
        "cols": "grid-cols-1",
        "icon": "select",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Trabalho fora e a rotina é puxada</p>",
            "emoji": "🙃"
          },
          {
            "label": "<p>Trabalho sentado o dia inteiro</p>",
            "emoji": "💺"
          },
          {
            "label": "<p>Faço trabalho que exige esforço físico</p>",
            "emoji": "🔨"
          },
          {
            "label": "<p>Sou reformado ou fico mais em casa</p>",
            "emoji": "🏠"
          }
        ]
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h19-sono",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 18
  },
  {
    "id": "h19-sono",
    "title": "h19-sono",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Quantas horas você dorme por noite?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Conte como costuma ser o seu sono.</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_NNBDod",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Menos de 5 horas</p>",
            "emoji": "🙃",
            "to": "h20-agua"
          },
          {
            "label": "<p>De 5 a menos de 7 horas</p>",
            "emoji": "🤭",
            "to": "h20-agua"
          },
          {
            "label": "<p>De 7 a 9 horas</p>",
            "emoji": "🧔",
            "to": "h20-agua"
          },
          {
            "label": "<p>Mais de 9 horas</p>",
            "emoji": "😶",
            "to": "h20-agua"
          }
        ]
      }
    ],
    "n": 19
  },
  {
    "id": "h20-agua",
    "title": "h20-agua",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Quantos copos de água você bebe por dia?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Considere copos de aproximadamente 200 ml.</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_ctay2X",
        "multiple": false,
        "cols": "grid-cols-1",
        "icon": "right",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Quase não bebo água</p>",
            "emoji": "💧",
            "to": "h21-frutas"
          },
          {
            "label": "<p>De 1 a 2 copos</p>",
            "emoji": "💧",
            "to": "h21-frutas"
          },
          {
            "label": "<p>De 3 a 5 copos</p>",
            "emoji": "🚰",
            "to": "h21-frutas"
          },
          {
            "label": "<p>6 copos ou mais</p>",
            "emoji": "🚰",
            "to": "h21-frutas"
          }
        ]
      }
    ],
    "n": 20
  },
  {
    "id": "h21-frutas",
    "title": "h21-frutas",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Quais dessas frutas você costuma ter em casa?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Vamos usar o que você já tem na cozinha.</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_hQQoVX",
        "multiple": true,
        "cols": "grid-cols-2",
        "icon": "select",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Limão</p>",
            "image": "/media/inlead/uploads/24117/2025-04-11/dan38-sm-r6bk5-2eeb37e3-5e98-4cf0-a5ef-d31b4dfb57dd.webp"
          },
          {
            "label": "<p>Laranja</p>",
            "image": "/media/inlead/uploads/24117/2025-04-11/yt9c4-sm-dbtk8-caac3f85-f242-4ad6-97ad-aeddf0961f56.webp"
          },
          {
            "label": "<p>Banana</p>",
            "image": "/media/inlead/uploads/24117/2025-04-11/bc08m-sm-n3zm1-dadbb278-c99f-4d13-8086-908401677aa1.webp"
          },
          {
            "label": "<p>Maçã</p>",
            "image": "/media/inlead/uploads/24117/2025-04-11/35wn9-sm-95lzv-401f5ecd-cd7f-4f54-b532-ff1dd6c93eb3.webp"
          },
          {
            "label": "<p>Morango</p>",
            "image": "/media/inlead/uploads/24117/2025-04-11/vu7e9-sm-7hkuc-94bdc5ea-ec7a-4b2c-a4a1-ed5ee24b5f74.webp"
          },
          {
            "label": "<p>Ananás</p>",
            "image": "/media/inlead/uploads/24117/2025-04-11/1q5gk-sm-s8nkw-dda60603-45bd-41b8-b258-67e77b2a499a.webp"
          }
        ]
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h22-analisando",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 21
  },
  {
    "id": "h22-analisando",
    "title": "h22-analisando",
    "showProgress": true,
    "layers": [
      {
        "type": "loading",
        "title": "Analisando...",
        "html": "<p class=\"ql-align-center\">Estamos analisando suas respostas...</p>",
        "seconds": 5,
        "to": "h23-imc",
        "showTitle": true,
        "showPercent": true,
        "showProgress": true
      }
    ],
    "n": 22
  },
  {
    "id": "h23-imc",
    "title": "h23-imc",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h3 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, ouça como o Mounjaro Roxo Japonês está transformando vidas e veja os resultados da nossa comunidade!</strong></h3>"
      },
      {
        "type": "audio",
        "src": "/media/depoimento-audio-homem.mp3",
        "cover": "/media/avatar-kenji-h5.svg"
      },
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, este é o resultado da sua avaliação</strong></h2><h3 class=\"ql-align-center\"><strong>Índice de Massa Corporal (IMC)</strong></h3><p class=\"ql-align-center\"><strong style=\"color: rgb(9, 9, 11);\">Seu imc:</strong><strong style=\"color: rgb(37, 99, 235);\">&nbsp;calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))</strong></p>"
      },
      {
        "type": "metric",
        "variant": "dotted",
        "showPercent": true,
        "title": "Índice de Massa Corporal (IMC)",
        "subtitle": "Seu IMC:  calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
        "percent": 10,
        "legends": [
          "desnutrição",
          "magro",
          "normal",
          "sobrepeso",
          "obesidade"
        ],
        "color": "gradient",
        "basis": 100,
        "showDot": true,
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<",
              "value": "16.5"
            }
          ]
        ]
      },
      {
        "type": "metric",
        "variant": "dotted",
        "showPercent": true,
        "title": "Índice de Massa Corporal (IMC)",
        "subtitle": "Seu IMC:  calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
        "percent": 30,
        "legends": [
          "desnutrição",
          "magro",
          "normal",
          "sobrepeso",
          "obesidade"
        ],
        "color": "gradient",
        "basis": 100,
        "showDot": true,
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "16.5"
            },
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<=",
              "value": "18.5"
            }
          ]
        ]
      },
      {
        "type": "metric",
        "variant": "dotted",
        "showPercent": true,
        "title": "Índice de Massa Corporal (IMC)",
        "subtitle": "Seu IMC:  calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
        "percent": 50,
        "legends": [
          "desnutrição",
          "magro",
          "normal",
          "sobrepeso",
          "obesidade"
        ],
        "color": "gradient",
        "basis": 100,
        "showDot": true,
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "18.5"
            },
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<=",
              "value": "24.9"
            }
          ]
        ]
      },
      {
        "type": "metric",
        "variant": "dotted",
        "showPercent": true,
        "title": "Índice de Massa Corporal (IMC)",
        "subtitle": "Seu IMC:  calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
        "percent": 75,
        "legends": [
          "desnutrição",
          "magro",
          "normal",
          "sobrepeso",
          "obesidade"
        ],
        "color": "gradient",
        "basis": 100,
        "showDot": true,
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "24.9"
            },
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<=",
              "value": "29.9"
            }
          ]
        ]
      },
      {
        "type": "metric",
        "variant": "dotted",
        "showPercent": true,
        "title": "Índice de Massa Corporal (IMC)",
        "subtitle": "Seu IMC:  calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
        "percent": 97,
        "legends": [
          "desnutrição",
          "magro",
          "normal",
          "sobrepeso",
          "obesidade"
        ],
        "color": "gradient",
        "basis": 100,
        "showDot": true,
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "30"
            }
          ]
        ]
      },
      {
        "type": "alert",
        "html": "<p><strong>⚠️ O seu corpo precisa de um impulso natural!</strong></p><p><strong>Com o fogo digestivo apagado, o corpo não aproveita o que você come e trabalha devagar.</strong></p><p><strong>❌ Metabolismo lento.</strong></p><p><strong>❌ Cansaço o dia todo.</strong></p><p><strong>❌ Barriga inchada mesmo comendo pouco.</strong></p><p><strong>✅ O Mounjaro Roxo Japonês reacende o seu fogo digestivo para você perder até 12kg em 30 dias.</strong></p>",
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<",
              "value": "16.5"
            }
          ]
        ]
      },
      {
        "type": "alert",
        "html": "<p><strong>⚠️ Você pode ser magro, mas a barriga entrega o fogo apagado!</strong></p><p><strong>Muito homem tem braços finos e gordura na barriga: é o corpo guardando tudo na barriga.</strong></p><p><strong>❌ Barriga saliente ou sensação de inchaço.</strong></p><p><strong>❌ Cansaço e falta de disposição no fim do dia.</strong></p><p><strong>❌ Menos confiança na intimidade.</strong></p><p><strong>✅ O Mounjaro Roxo Japonês reacende o seu fogo digestivo para você perder até 12kg em 30 dias.</strong></p>",
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "16.5"
            },
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<=",
              "value": "18.5"
            }
          ]
        ]
      },
      {
        "type": "alert",
        "html": "<p><strong>⚠️ O seu metabolismo pode estar te sabotando sem você perceber!</strong></p><p><strong>Mesmo no peso normal, o fogo digestivo apagado faz a gordura se acumular na barriga.</strong></p><p><strong>❌ Barriga saliente ou sensação de inchaço.</strong></p><p><strong>❌ Cansaço e falta de disposição no fim do dia.</strong></p><p><strong>❌ Menos confiança na intimidade.</strong></p><p><strong>✅ O Mounjaro Roxo Japonês reacende o seu fogo digestivo para você perder até 12kg em 30 dias.</strong></p>",
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "18.5"
            },
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<=",
              "value": "24.9"
            }
          ]
        ]
      },
      {
        "type": "alert",
        "html": "<p><strong>⚠️ O excesso de peso merece a sua atenção!</strong></p><p><strong>Com o fogo digestivo apagado, tudo o que você come vira barriga, e a dieta não dá conta.</strong></p><p><strong>❌ Aumento da circunferência da cintura.</strong></p><p><strong>❌ Pressão e glicose subindo.</strong></p><p><strong>❌ Cansaço e pouca disposição.</strong></p><p><strong>✅ O Mounjaro Roxo Japonês reacende o seu fogo digestivo para você perder até 12kg em 30 dias.</strong></p>",
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "25"
            },
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": "<=",
              "value": "29.9"
            }
          ]
        ]
      },
      {
        "type": "alert",
        "html": "<p><strong>⚠️ É hora de olhar com mais cuidado para o seu peso!</strong></p><p><strong>Com o fogo digestivo apagado há anos, o corpo guarda gordura até no que é saudável.</strong></p><p><strong>❌ Risco maior de pressão alta e diabetes.</strong></p><p><strong>❌ Calças e camisa que já não servem.</strong></p><p><strong>❌ Disposição e vigor indo embora.</strong></p><p><strong>✅ O Mounjaro Roxo Japonês reacende o seu fogo digestivo para você perder até 12kg em 30 dias.</strong></p>",
        "when": [
          [
            {
              "expr": "calc({{pesoatualm2}}/(({{alturam2}}/100)*({{alturam2}}/100)))",
              "op": ">",
              "value": "30"
            }
          ]
        ]
      },
      {
        "type": "text",
        "html": "<h3 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Veja a transformação do Rogério!</strong></h3>"
      },
      {
        "type": "image",
        "src": "/media/depoimento-rogerio.webp",
        "width": 1536,
        "height": 1024
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h24-saude",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 23
  },
  {
    "id": "h24-saude",
    "title": "h24-saude",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><br></h2><h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Você tem alguma condição de saúde?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Antes de finalizar, precisamos de mais um detalhe importante.</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_tg9WsY",
        "multiple": false,
        "cols": "grid-cols-2",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Sim</p>",
            "emoji": "✅",
            "to": "h25-qual"
          },
          {
            "label": "<p>Não</p>",
            "emoji": "❌",
            "to": "h31-sonho"
          }
        ]
      }
    ],
    "n": 24
  },
  {
    "id": "h25-qual",
    "title": "h25-qual",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong>Qual dos problemas abaixo? 👇🏻</strong></h2><p class=\"ql-align-center\">Diabetes, pressão alta, colesterol, gordura no fígado, ácido úrico ou gota, próstata, apneia, problemas digestivos como refluxo e gastrite, e outros...</p>"
      },
      {
        "type": "field",
        "name": "problema02",
        "label": "Qual problema?",
        "placeholder": "Escreva o seu problema aqui",
        "required": true
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h26-carregando",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 25
  },
  {
    "id": "h26-carregando",
    "title": "h26-carregando",
    "showProgress": true,
    "layers": [
      {
        "type": "loading",
        "title": "Carregando...",
        "html": "<h3 class=\"ql-align-center\"><strong>Analisando...</strong></h3>",
        "seconds": 5,
        "to": "h27-adaptado",
        "showTitle": true,
        "showPercent": true,
        "showProgress": true
      }
    ],
    "n": 26
  },
  {
    "id": "h27-adaptado",
    "title": "h27-adaptado",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, você disse que tem: {{problema02}}. Pode ficar tranquilo, vamos adaptar a receita para você perder peso e perder barriga de forma simples e segura! 💪</strong></h2>"
      },
      {
        "type": "button",
        "label": "Continuar",
        "to": "h31-sonho",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 27
  },
  {
    "id": "h31-sonho",
    "title": "h31-sonho",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">Qual é o seu objetivo para o corpo?</strong></h2><p class=\"ql-align-center\"><u style=\"color: rgb(3, 7, 18);\">Escolha a opção abaixo:</u></p>"
      },
      {
        "type": "options",
        "name": "opcoes_lV2C1j",
        "multiple": false,
        "cols": "grid-cols-2",
        "background": "contrast",
        "transparentImage": true,
        "basis": 100,
        "options": [
          {
            "label": "<p>Normal, apenas diminuir a barriga</p>",
            "image": "/media/objetivo-normal-h21.webp",
            "to": "h32-gerando"
          },
          {
            "label": "<p>Em forma, abdômen seco sem gordura</p>",
            "image": "/media/objetivo-em-forma-h21.webp",
            "to": "h32-gerando"
          }
        ]
      }
    ],
    "n": 28
  },
  {
    "id": "h32-gerando",
    "title": "h32-gerando",
    "showProgress": true,
    "layers": [
      {
        "type": "loading",
        "title": "Analisando...",
        "html": "<p class=\"ql-align-center\">Gerando a sua receita para perder 12kg em 30 dias...</p>",
        "seconds": 5,
        "to": "h33-antes-depois",
        "showTitle": true,
        "showPercent": true,
        "showProgress": true
      }
    ],
    "n": 29
  },
  {
    "id": "h33-antes-depois",
    "title": "h33-antes-depois",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18); font-weight: 900;\">{{nome02}}, está pronto para secar a barriga, melhorar a saúde e entrar em forma nos próximos 30 dias?</strong></h2>"
      },
      {
        "type": "comparison",
        "items": [
          {
            "label": "Agora",
            "image": "/media/comparativo-homem-agora.webp",
            "description": "Este é você hoje, com o <strong>fogo digestivo apagado</strong>",
            "percent": 15,
            "callout": "O corpo <strong>guarda tudo na barriga</strong> e você vive <strong>cansado.</strong>"
          },
          {
            "label": "Objetivo",
            "image": "/media/comparativo-homem-objetivo.webp",
            "description": "E este é você depois de 30 dias de <strong>Mounjaro Roxo Japonês</strong>",
            "percent": 90,
            "callout": "<strong>Menos barriga, roupas mais confortáveis</strong> e a <strong>disposição de volta.</strong>"
          }
        ]
      },
      {
        "type": "button",
        "label": "SIM, QUERO PERDER 12KG!",
        "to": "h34-final",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 30
  },
  {
    "id": "h34-final",
    "title": "h34-final",
    "showProgress": true,
    "layers": [
      {
        "type": "text",
        "html": "<h2 class=\"ql-align-center\"><strong style=\"color: rgb(3, 7, 18);\">{{nome02}}, assista o vídeo e pegue a sua receita do Mounjaro Roxo Japonês em um minuto!</strong></h2>"
      },
      {
        "type": "video",
        "playerId": "6b288189727d2f1c1b2df609",
        "accountId": "eb7cb402-c96c-4733-ac91-b49168006070"
      },
      {
        "type": "button",
        "label": "PEGAR MEU PLANO AGORA",
        "url": "__CHECKOUT_MAIN__",
        "pulse": true,
        "delay": 0
      }
    ],
    "n": 31
  }
];
