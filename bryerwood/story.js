(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.BryerwoodStory = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const nodes = {
    arrival: {
      chapter: "Глава I · Папка",
      title: "Первый день",
      text: [
        "Брайервуд встречает запахом мокрого камня и карболовой кислоты. Доктор Огастес Морроу кладёт папку на стол и не отпускает руку ровно секунду дольше, чем нужно.",
        "— Это ваш пациент, Свитхарт. Самый безнадёжный.",
        "На обложке — номер 247. Эзра Уинтерборн. Два года в лечебнице. Диагноз занимает половину страницы; на полях кто-то написал: «Не оставлять одного»."
      ],
      choices: [
        {
          id: "ask_margins",
          label: "Спросить Морроу о пометках на полях",
          next: "window",
          effects: { resolve: 1, evidence: 1 },
          clue: "Пометка «Не оставлять одного»"
        },
        {
          id: "ask_permission",
          label: "Попросить разрешения поговорить с пациентом",
          next: "window",
          effects: { trust: 1 },
          flag: "askedPermission"
        },
        {
          id: "take_silently",
          label: "Молча забрать папку",
          next: "window",
          effects: { resolve: -1 },
          flag: "tookSilently"
        }
      ]
    },
    window: {
      chapter: "Глава II · Окно",
      title: "Первый визит",
      text: [
        "Эзра стоит спиной к двери. Платиновые волосы неподвижны, как вода в закрытом сосуде. Он не оборачивается.",
        "— Я не причиню вам вреда, — говорит Эдвард.",
        "Долгое молчание. Когда доктор уходит, из-за окна доносится тихий выдох — то ли смешок, то ли вздох."
      ],
      choices: [
        {
          id: "leave_tea",
          label: "Оставить чай и не настаивать",
          next: "tea",
          effects: { trust: 1, resolve: 1 },
          flag: "respectedSilence"
        },
        {
          id: "wait",
          label: "Сказать, что подождёт сколько нужно",
          next: "tea",
          effects: { trust: 1 },
          flag: "promisedWaiting"
        },
        {
          id: "demand_name",
          label: "Попросить назвать своё имя",
          next: "tea",
          effects: { trust: -1 },
          flag: "demandedName"
        }
      ]
    },
    tea: {
      chapter: "Глава III · Голос",
      title: "Стихи о море",
      text: [
        "На следующий день Эдвард читает вслух стихи о море. Эзра не смотрит на книгу, но слушает. Впервые он двигает пальцем по подоконнику — медленно, почти незаметно.",
        "Внизу, за решёткой, кто-то проходит с папкой. На корешке виден номер: 247."
      ],
      choices: [
        {
          id: "keep_reading",
          label: "Продолжить читать",
          next: "mirror",
          effects: { trust: 1 },
          clue: "Эзра слушает, хотя не смотрит"
        },
        {
          id: "ask_scars",
          label: "Спросить о шрамах на спине",
          next: "mirror",
          effects: { trust: -1, evidence: 1 },
          clue: "Три шрама между лопатками"
        },
        {
          id: "talk_weather",
          label: "Перейти к погоде и музыке",
          next: "mirror",
          effects: { trust: 1, resolve: 1 },
          flag: "keptDistance"
        }
      ]
    },
    mirror: {
      chapter: "Глава IV · Отражение",
      title: "Имя в коридоре",
      text: [
        "В коридоре Эзра останавливается перед зеркалом. Он смотрит на собственное отражение и вдруг отворачивается так резко, что доктора толкает к стене. На полу блестят осколки.",
        "Из его уст вырывается имя: «Алистер».",
        "Эдвард видит, как лицо Эзры меняется — не от гнева, а от узнавания."
      ],
      choices: [
        {
          id: "ask_alistair",
          label: "Спросить: «Кого ты видишь?»",
          next: "morrow",
          effects: { evidence: 1 },
          clue: "Имя «Алистер»",
          flag: "askedAlistair"
        },
        {
          id: "call_staff",
          label: "Отступить и позвать персонал",
          next: "morrow",
          effects: { resolve: 1, trust: -1 },
          flag: "calledStaff"
        },
        {
          id: "clean_glass",
          label: "Убрать осколки и сказать: «Я рядом»",
          next: "morrow",
          effects: { trust: 1, resolve: 1 },
          flag: "stayedBeside"
        }
      ]
    },
    morrow: {
      chapter: "Глава V · Директор",
      title: "Условие Морроу",
      text: [
        "Морроу ждёт в кабинете. Он не спрашивает, что произошло. Он показывает на дверь.",
        "— Привязанность здесь лечит хуже, чем болезнь. Если ты останешься с ним один, я уволю тебя.",
        "На столе лежит журнал процедур. Одна строка видна даже без разрешения: «Пациент 247. Реакция на стимуляцию зафиксирована»."
      ],
      choices: [
        {
          id: "refuse_leave",
          label: "Отказаться уходить",
          next: "records",
          effects: { resolve: 1 },
          flag: "refusedMorrow"
        },
        {
          id: "copy_page",
          label: "Согласиться, но скрытно скопировать страницу",
          next: "records",
          effects: { evidence: 1, resolve: 1 },
          clue: "Страница журнала процедур",
          flag: "copiedPage"
        },
        {
          id: "show_file",
          label: "Предложить Морроу самому прочитать дело",
          next: "records",
          effects: { resolve: 1, evidence: 1 },
          clue: "Реакция Морроу на номер 247",
          flag: "challengedMorrow"
        }
      ]
    },
    records: {
      chapter: "Глава VI · Архив",
      title: "Ночная лестница",
      text: [
        "Ночью Эдвард не может уснуть. Он спускается по служебной лестнице — не в подвал, а к архиву. Здесь хранятся истории болезней, которых нет в папке Эзры.",
        "Среди них — его собственное прежнее место работы. И доклад о Брайервуде, подписанный Морроу."
      ],
      choices: [
        {
          id: "copy_report",
          label: "Скопировать доклад",
          next: "night",
          effects: { evidence: 2, resolve: 1 },
          clue: "Доклад о экспериментах",
          flag: "copiedReport"
        },
        {
          id: "replace_files",
          label: "Вернуть всё на место",
          next: "night",
          effects: { resolve: -1 },
          flag: "replacedFiles"
        },
        {
          id: "read_ezra_file",
          label: "Прочитать только личное дело Эзры",
          next: "night",
          effects: { evidence: 1, trust: 1 },
          clue: "Личное дело Эзры",
          flag: "readEzraFile"
        }
      ]
    },
    night: {
      chapter: "Глава VII · Чёрный ход",
      title: "Дождь в саду",
      text: [
        "Эзра находит его в архиве. Он стоит у двери, ведущей в сад.",
        "— Ты останешься? — спрашивает он. Впервые — не молча, а шёпотом.",
        "За окном начинается дождь. На ладони Эзры видна отметина, о которой он не говорит."
      ],
      choices: [
        {
          id: "stay_boundaries",
          label: "«Я останусь, пока ты этого хочешь»",
          next: "alarm",
          effects: { trust: 1, resolve: 1 },
          flag: "setBoundaries"
        },
        {
          id: "promise_forever",
          label: "«Я буду с тобой навсегда»",
          next: "alarm",
          effects: { trust: 2, resolve: -1 },
          flag: "promisedForever"
        },
        {
          id: "seek_help",
          label: "«Нам нужно поговорить с кем-то ещё»",
          next: "alarm",
          effects: { resolve: 1, evidence: 1, trust: -1 },
          clue: "Эзра боится чужого вмешательства",
          flag: "soughtHelp"
        }
      ]
    },
    alarm: {
      chapter: "Глава VIII · Тревога",
      title: "Одно решение",
      text: [
        "В коридоре внезапно раздаётся пожарная тревога. Коридор наполняется дымом. Морроу бежит к архиву; Эзра — к чёрному ходу. В руках Эдварда — папка с документами.",
        "Он может спасти только что-то одно."
      ],
      choices: [
        {
          id: "save_documents",
          label: "Вынести документы",
          ending: "documents",
          flag: "choseDocuments"
        },
        {
          id: "save_ezra",
          label: "Вывести Эзру через чёрный ход",
          ending: "ezra",
          flag: "choseEzra"
        },
        {
          id: "stay_morrow",
          label: "Остаться рядом с Морроу",
          ending: "morrow",
          flag: "choseMorrow"
        }
      ]
    },
    ending_truth: {
      chapter: "Финал · Дело № 247",
      title: "Открытое дело",
      ending: true,
      text: [
        "Документы отправляются в вышестоящее ведомство вместе с показаниями медсестры, которая раньше боялась говорить. Брайервуд закрывают.",
        "Эзра жив. Но когда Эдвард приходит к тюремному окну, он видит только незнакомца за стеклом.",
        "Это не спасение. Это первый честный шаг."
      ]
    },
    ending_escape: {
      chapter: "Финал · Чёрный ход",
      title: "Пустошь",
      ending: true,
      text: [
        "Эдвард выводит Эзру через чёрный ход. За спиной остаётся горящая лечебница, впереди — мокрая вересковая пустошь.",
        "Теперь Эзра заботится о докторе. Эдвард зависит от его голоса, от его молчания, от его выбора.",
        "Хорошего конца нет. Есть только следующее утро."
      ]
    },
    ending_silence: {
      chapter: "Финал · Тихий протокол",
      title: "Пустая папка",
      ending: true,
      text: [
        "В суматохе документы теряются. Эдвард выбирается из Брайервуда один.",
        "В отчёте значится: пациент 247 переведён в другое учреждение. Никто не спрашивает, куда именно.",
        "В папке остаётся один номер."
      ]
    },
    ending_complicity: {
      chapter: "Финал · Союзник",
      title: "Хорошая репутация",
      ending: true,
      text: [
        "Эдвард остаётся рядом с Морроу. Он научится молчать так же хорошо, как здесь все.",
        "Дверь комнаты Эзры закрывается на ключ. В отчёте появляется новая строка: «Сотрудник Свитхарт показал себя надёжным».",
        "Он больше не спрашивает, что происходит в подвале."
      ]
    }
  };

  function createInitialState() {
    return {
      nodeId: "arrival",
      trust: 0,
      evidence: 0,
      resolve: 0,
      clues: [],
      flags: {},
      history: []
    };
  }

  function routeEnding(state, choice) {
    if (choice === "documents") {
      return state.evidence >= 3 && state.resolve >= 2 ? "ending_truth" : "ending_silence";
    }
    if (choice === "ezra") {
      return state.trust >= 3 ? "ending_escape" : "ending_silence";
    }
    return "ending_complicity";
  }

  function applyChoice(state, choiceId) {
    const node = nodes[state.nodeId];
    if (!node || node.ending) {
      throw new Error("Текущий узел не содержит выборов");
    }
    const choice = node.choices.find((item) => item.id === choiceId);
    if (!choice) {
      throw new Error("Неизвестный выбор: " + choiceId);
    }
    const nextState = {
      ...state,
      trust: Math.max(0, state.trust + ((choice.effects && choice.effects.trust) || 0)),
      evidence: Math.max(0, state.evidence + ((choice.effects && choice.effects.evidence) || 0)),
      resolve: Math.max(0, state.resolve + ((choice.effects && choice.effects.resolve) || 0)),
      clues: [...state.clues],
      flags: { ...state.flags },
      history: [...state.history]
    };
    if (choice.clue && !nextState.clues.includes(choice.clue)) {
      nextState.clues.push(choice.clue);
    }
    if (choice.flag) {
      nextState.flags[choice.flag] = true;
    }
    nextState.history.push({ scene: node.title, choice: choice.label });
    nextState.nodeId = choice.ending ? routeEnding(nextState, choice.ending) : choice.next;
    return nextState;
  }

  return {
    nodes,
    createInitialState,
    applyChoice,
    routeEnding
  };
});
