// Samples from the dataset explorer at multilingual.franreno.com (copied 2026-11-30).
// box = ground truth as [x, y, w, h] in percent of the original image size.

export interface MrecExample {
  dataset: string;
  id: string;
  image: string;
  w: number;
  h: number;
  box: [number, number, number, number];
  expressions: Array<[string, string]>;
}

export const MREC_EXAMPLES: MrecExample[] = [
  {
    "dataset": "RefCOCO",
    "id": "refcoco",
    "image": "/research/examples/refcoco.jpg",
    "w": 640,
    "h": 480,
    "box": [
      66.61,
      1.59,
      33.39,
      66.22
    ],
    "expressions": [
      [
        "English",
        "the boy in green shirt"
      ],
      [
        "Portuguese",
        "o menino com a camisa verde"
      ],
      [
        "Spanish",
        "Chico a la derecha con camisa rayada"
      ],
      [
        "French",
        "Garçon à droite dans une chemise rayée"
      ],
      [
        "Italian",
        "il ragazzo con la camicia verde"
      ],
      [
        "German",
        "Junge rechts im gestreiften Shirt"
      ],
      [
        "Dutch",
        "groen shirt"
      ],
      [
        "Russian",
        "мальчик в зеленой рубашке"
      ],
      [
        "Chinese",
        "绿色衬衫"
      ],
      [
        "Korean",
        "녹색 셔츠를 입은 소년"
      ]
    ]
  },
  {
    "dataset": "RefCOCOg",
    "id": "refcocog",
    "image": "/research/examples/refcocog.jpg",
    "w": 640,
    "h": 371,
    "box": [
      51.71,
      29.85,
      40.37,
      52.14
    ],
    "expressions": [
      [
        "English",
        "an elephant in front of a line of three elephants"
      ],
      [
        "Portuguese",
        "o elefante na frente da fila"
      ],
      [
        "Spanish",
        "un elefante delante de una línea de tres elefantes"
      ],
      [
        "French",
        "un éléphant devant une ligne de trois éléphants"
      ],
      [
        "Italian",
        "Un elefante davanti a una fila di tre elefanti"
      ],
      [
        "German",
        "ein Elefant vor einer Linie von drei Elefanten"
      ],
      [
        "Dutch",
        "de olifant aan de voorkant van de rij"
      ],
      [
        "Russian",
        "слон перед линией из трех слонов"
      ],
      [
        "Chinese",
        "队伍最前面的大象"
      ],
      [
        "Korean",
        "첫 번째 줄에 있는 코끼리"
      ]
    ]
  },
  {
    "dataset": "RefOI",
    "id": "refoi",
    "image": "/research/examples/refoi.jpg",
    "w": 1024,
    "h": 977,
    "box": [
      0.0,
      2.77,
      94.53,
      97.23
    ],
    "expressions": [
      [
        "English",
        "the cat."
      ],
      [
        "Portuguese",
        "o gato."
      ],
      [
        "Spanish",
        "el gato."
      ],
      [
        "French",
        "le chat."
      ],
      [
        "Italian",
        "Il gatto."
      ],
      [
        "German",
        "die Katze."
      ],
      [
        "Dutch",
        "de kat."
      ],
      [
        "Russian",
        "кошка."
      ],
      [
        "Chinese",
        "猫。"
      ],
      [
        "Korean",
        "고양이."
      ]
    ]
  },
  {
    "dataset": "RefDrone",
    "id": "refdrone",
    "image": "/research/examples/refdrone.jpg",
    "w": 1916,
    "h": 1078,
    "box": [
      75.99,
      80.24,
      12.32,
      18.0
    ],
    "expressions": [
      [
        "English",
        "The white bus parks at the bottom right corner."
      ],
      [
        "Portuguese",
        "O ônibus branco está estacionado no canto inferior direito."
      ],
      [
        "Spanish",
        "El autobús blanco está aparcado en la esquina inferior derecha."
      ],
      [
        "French",
        "Le bus blanc est garé dans le coin inférieur droit."
      ],
      [
        "Italian",
        "L'autobus bianco è parcheggiato nell'angolo in basso a destra."
      ],
      [
        "German",
        "Der weiße Bus parkt in der unteren rechten Ecke."
      ],
      [
        "Dutch",
        "De witte bus staat geparkeerd in de rechteronderhoek."
      ],
      [
        "Russian",
        "Белый автобус припаркован в правом нижнем углу."
      ],
      [
        "Chinese",
        "白色的公交车停在右下角。"
      ],
      [
        "Korean",
        "하얀색 버스가 오른쪽 아래 모퉁이에 주차되어 있습니다."
      ]
    ]
  },
  {
    "dataset": "Toloka-VQA",
    "id": "toloka-vqa",
    "image": "/research/examples/toloka-vqa.jpg",
    "w": 612,
    "h": 612,
    "box": [
      21.9,
      27.45,
      8.5,
      8.5
    ],
    "expressions": [
      [
        "English",
        "What is the thing we wear on our head for protection?"
      ],
      [
        "Portuguese",
        "O que usamos na cabeça para proteção?"
      ],
      [
        "Spanish",
        "¿Qué es lo que nos ponemos en la cabeza para protegernos?"
      ],
      [
        "French",
        "Qu'est-ce qu'on met sur la tête pour se protéger?"
      ],
      [
        "Italian",
        "Cosa indossiamo sulla testa per proteggerci?"
      ],
      [
        "German",
        "Was ist das, was wir zum Schutz auf dem Kopf tragen?"
      ],
      [
        "Dutch",
        "Wat is het ding dat we op ons hoofd dragen ter bescherming?"
      ],
      [
        "Russian",
        "Что мы надеваем на голову для защиты?"
      ],
      [
        "Chinese",
        "我们为了保护头部戴什么东西？"
      ],
      [
        "Korean",
        "보호를 위해 머리에 쓰는 것은 무엇일까요?"
      ]
    ]
  },
  {
    "dataset": "Multimodal Reference Ground",
    "id": "multimodal-reference-ground",
    "image": "/research/examples/multimodal-reference-ground.jpg",
    "w": 1280,
    "h": 720,
    "box": [
      35.47,
      47.36,
      2.19,
      9.58
    ],
    "expressions": [
      [
        "English",
        "The leftmost drink with a red and white label"
      ],
      [
        "Portuguese",
        "A bebida mais à esquerda com um rótulo vermelho e branco."
      ],
      [
        "Spanish",
        "La bebida que está más a la izquierda, con una etiqueta roja y blanca"
      ],
      [
        "French",
        "La boisson la plus à gauche avec une étiquette rouge et blanche."
      ],
      [
        "Italian",
        "La bevanda più a sinistra con un'etichetta rossa e bianca"
      ],
      [
        "German",
        "Das linksste Getränk mit rotem und weißem Etikett"
      ],
      [
        "Dutch",
        "De linkse drank met een rood-wit etiket"
      ],
      [
        "Russian",
        "Крайний слева напиток с красно-белой этикеткой"
      ],
      [
        "Chinese",
        "最左边的饮料，标签上有红白相间的图案"
      ],
      [
        "Korean",
        "왼쪽에 있는 빨간색과 흰색 라벨이 붙은 술"
      ]
    ]
  },
  {
    "dataset": "Locate-Bench",
    "id": "locate-bench",
    "image": "/research/examples/locate-bench.jpg",
    "w": 640,
    "h": 478,
    "box": [
      21.76,
      0.0,
      38.35,
      61.38
    ],
    "expressions": [
      [
        "English",
        "Which one contains the scissors with red handle?"
      ],
      [
        "Portuguese",
        "Qual delas contém a tesoura com o cabo vermelho?"
      ],
      [
        "Spanish",
        "¿Cuál contiene las tijeras con el mango rojo?"
      ],
      [
        "French",
        "Lesquels contiennent les ciseaux avec les manches rouges ?"
      ],
      [
        "Italian",
        "Quale contiene le forbici con l'impugnatura rossa?"
      ],
      [
        "German",
        "Welche Schere hat einen roten Griff?"
      ],
      [
        "Dutch",
        "Welke heeft de schaar met rode handvatten?"
      ],
      [
        "Russian",
        "Какие из них содержат ножницы с красными ручками?"
      ],
      [
        "Chinese",
        "哪一个里面有红色把手的剪刀？"
      ],
      [
        "Korean",
        "어느 것에 빨간 손잡이가 달린 가위가 있습니까?"
      ]
    ]
  },
  {
    "dataset": "FG-OVD",
    "id": "fg-ovd",
    "image": "/research/examples/fg-ovd.jpg",
    "w": 640,
    "h": 428,
    "box": [
      40.55,
      15.69,
      9.69,
      9.31
    ],
    "expressions": [
      [
        "English",
        "A helmet with a transparent glass face shield and a plastic rim."
      ],
      [
        "Portuguese",
        "Um capacete com uma proteção facial de vidro transparente e uma armação de plástico."
      ],
      [
        "Spanish",
        "Un casco con una visera de cristal transparente y un borde de plástico."
      ],
      [
        "French",
        "Un casque avec un bouclier de protection en verre transparent et une couronne en plastique."
      ],
      [
        "Italian",
        "Un casco con una visiera trasparente in vetro e un bordo in plastica."
      ],
      [
        "German",
        "Ein Helm mit einem durchsichtigen Glasschutzglas und einem Kunststoffrand."
      ],
      [
        "Dutch",
        "Een helm met een doorzichtig glazen vizier en een kunststof rand."
      ],
      [
        "Russian",
        "Шлем с прозрачным стеклянным защитным козырьком и пластиковым ободком."
      ],
      [
        "Chinese",
        "一个带有透明玻璃面罩和塑料边框的头盔。"
      ],
      [
        "Korean",
        "투명한 유리 얼굴 쉴드와 플라스틱 림이 있는 헬멧."
      ]
    ]
  }
];
