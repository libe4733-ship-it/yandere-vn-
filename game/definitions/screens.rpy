## Экраны: Дневник улик, отладка, экран демо-окончания

## Горячие клавиши: J — дневник, D — отладка
screen vn_keys():
    key "j" action ToggleScreen("clue_journal")
    key "d" action ToggleScreen("debug_overlay")

screen clue_journal():
    modal True
    frame:
        xalign 0.5
        yalign 0.5
        xmaximum 1200
        padding (40, 30)
        background "#14101acc"
        vbox:
            spacing 8
            text "ДНЕВНИК [pov_name]" size 36 color "#e8e0d0"
            text "То, что ты успел(а) понять. Улики не стираются." size 22 color "#888090"
            null height 12
            if clues:
                for c in sorted(clues):
                    text "•  " + clue_titles.get(c, c) size 24 color "#d0c8d8"
            else:
                text "Пока пусто. Смерть — не единственная тайна." size 24 color "#888090"
            null height 16
            textbutton "Закрыть (J)":
                action Hide("clue_journal")
                text_size 26

screen debug_overlay():
    zorder 100
    frame:
        xalign 0.98
        yalign 0.02
        padding (16, 8)
        background "#000000aa"
        text "DV [dv]  GO [go]  MV [mv]  AR [ar]  RT [rt]  AS [as_af]  TORN [torn]  CLUES [len(clues)]" size 20 color "#88ff88"

## Титульная карточка сцены (для главы/акта)
screen scene_card(title, subtitle=""):
    modal True
    timer 2.2 action Return()
    add Solid("#000000")
    vbox:
        xalign 0.5
        yalign 0.5
        spacing 14
        text title size 56 color "#e8e0d0" xalign 0.5
        if subtitle:
            text subtitle size 28 color "#887f98" xalign 0.5

screen demo_end_screen():
    modal True
    add Solid("#000000e8")
    frame:
        xalign 0.5
        yalign 0.5
        padding (50, 40)
        background "#14101acc"
        vbox:
            spacing 10
            text "ВЕРТИКАЛЬНЫЙ СРЕЗ ЗАВЕРШЁН" size 44 color "#e8e0d0" xalign 0.5
            text "Пролог + Акт I. Демо. Дальше — Акт II." size 26 color "#888090" xalign 0.5
            null height 16
            text "Доверие:        [dv]" size 26 color "#d0c8d8"
            text "Голос Нико:     [go]" size 26 color "#d0c8d8"
            text "Морвена:        [mv]" size 26 color "#d0c8d8"
            text "Ариэн:          [ar]" size 26 color "#d0c8d8"
            text "Рута:           [rt]" size 26 color "#d0c8d8"
            text "Астра:          [as_af]" size 26 color "#d0c8d8"
            text "Тайна страницы: [torn] / 2" size 26 color "#d0c8d8"
            text "Улик собрано:   [len(clues)]" size 26 color "#d0c8d8"
            null height 20
            textbutton "В главное меню":
                action MainMenu()
                text_size 28
