## Система плейсхолдеров изображений
##
## Арта в вертикальном срезе нет: каждый фон/спрайт — самодельный
## дисплейабл (цвет + подпись). Когда появится арт, достаточно заменить
## ОДНУ строку renpy.image() на путь к файлу — вся логика не изменится.

init python:

    def ph_bg(label, color):
        return Window(
            Text("ФОH: " + label, size=36, color="#ffffff55"),
            background=Solid(color),
            xfill=True, yfill=True)

    def ph_sp(name, color, note=""):
        txt = name
        if note:
            txt += "\n" + note
        return Text(txt, size=30, color="#101010", text_align=0.5,
                    background=Solid(color), xpadding=70, ypadding=360)

    ## ---------- ФОНЫ (P0-набор контент-плана) ----------

    renpy.image("bg chertogi",       ph_bg("Чертоги Нитей — архив", "#241b30"))
    renpy.image("bg chertogi_win",   ph_bg("Чертоги — окно в небо-Книгу", "#2b2140"))
    renpy.image("bg chertogi_deep",  ph_bg("Чертоги — глубина: решётка, сейф", "#171020"))
    renpy.image("bg village",        ph_bg("Тихие Плёсы — улица/площадь", "#3d5a4a"))
    renpy.image("bg mira_house",     ph_bg("Дом знахарки", "#4a3d2f"))
    renpy.image("bg tavern_room",    ph_bg("Комната над таверной", "#33291f"))
    renpy.image("bg astra_hut",      ph_bg("Хижина Астры — свечи днём", "#2f3a4a"))
    renpy.image("bg border_grove",   ph_bg("Опушка Эленвара — пограничный камень", "#26382b"))
    renpy.image("bg death_field",    ph_bg("Поляна смерти — чёрная земля", "#20201c"))
    renpy.image("bg logging_trail",  ph_bg("Западная тропа — вырубка", "#3a4438"))
    renpy.image("bg winter_hut",     ph_bg("Речное зимовье — костёр", "#2e2a24"))
    renpy.image("bg seam_trail",     ph_bg("Тропа вдоль шва — выцветает", "#1c1c1e"))
    renpy.image("bg first_tree",     ph_bg("Первое дерево Эленвара", "#1a2416"))
    renpy.image("bg training",       ph_bg("Учебная площадка дозора", "#33422e"))
    renpy.image("bg pier",           ph_bg("Старая пристань — луна", "#22303e"))
    renpy.image("bg ardenhall",      ph_bg("Арденхолл — дворец", "#55556a"))
    renpy.image("bg archive",        ph_bg("Королевский архив", "#4a4436"))
    renpy.image("bg black_void",     ph_bg("Пустота", "#0a0a0c"))

    ## ---------- СПРАЙТЫ (инвентаризация 1.1 + дефициты 1.2) ----------

    ## Ариэн
    renpy.image("arien serious",  ph_sp("АРИЭН\nсерьёзная", "#7fae8e"))
    renpy.image("arien closed",   ph_sp("АРИЭН\nзакрытые глаза", "#7fae8e"))
    renpy.image("arien surprise", ph_sp("АРИЭН\nудивление", "#7fae8e"))

    ## Морвена — истинная форма
    renpy.image("morv lazy",    ph_sp("МОРВЕНА\nлениво-задумчивая", "#9a6fae"))
    renpy.image("morv serious", ph_sp("МОРВЕНА\nсерьёзная", "#9a6fae"))
    renpy.image("morv strict",  ph_sp("МОРВЕНА\nстрогая", "#9a6fae"))
    renpy.image("morv seam",    ph_sp("МОРВЕНА\n«шов на спокойствии»", "#8a5fae"))

    ## Морвена — гостевая «Мира»
    renpy.image("mira soft", ph_sp("МИРА\nкруглые очки", "#c2a07a"))
    renpy.image("mira dark", ph_sp("МИРА\nсолнечные очки", "#c2a07a"))

    ## Рута
    renpy.image("ruta plain",  ph_sp("РУТА\nдеревенская", "#d98a5a"))
    renpy.image("ruta fest",   ph_sp("РУТА\nнарядная (шляпа с пером)", "#d98a5a"))
    renpy.image("ruta knight", ph_sp("РОЗАМУНДА\nрыцарская — задумчивая", "#c46a3a"))
    renpy.image("ruta glad",   ph_sp("РОЗАМУНДА\nрыцарская — довольная", "#c46a3a"))

    ## Астра
    renpy.image("astra calm",  ph_sp("АСТРА\nспокойная (плащ, посох)", "#6f93c4"))
    renpy.image("astra lost",  ph_sp("АСТРА\nпотерянная", "#6f93c4"))
    renpy.image("astra trem",  ph_sp("АСТРА\nдрожащие руки", "#6f93c4"))

    ## Нико
    renpy.image("niko dark",    ph_sp("НИКО\nтёмная форма", "#8a4a4a"))
    renpy.image("niko dark sly",ph_sp("НИКО\nтёмная — насмешка", "#8a4a4a"))
    renpy.image("niko white",   ph_sp("НИКО\nбелая форма (очки)", "#d9d9d9"))
    renpy.image("niko panic",   ph_sp("НИКО\nбелая — паника", "#d9d9d9"))

    ## Второстепенные
    renpy.image("ilyvet", ph_sp("ИЛЬВЕТ\nстарейшина", "#b8b86a"))
    renpy.image("elan",   ph_sp("ЭЛАН\nдозорный", "#8aa88a"))
    renpy.image("prip",   ph_sp("ПРИКАЗЧИК\n(без тени!)", "#909090"))
    renpy.image("markgraf", ph_sp("МАРКГРАФ\n(без тени)", "#7a7a96"))

    ## ---------- ПРЕОБРАЗОВАНИЯ ----------

    def spr_left():
        return Transform(xalign=0.22, yalign=1.0)

    def spr_center():
        return Transform(xalign=0.5, yalign=1.0)

    def spr_right():
        return Transform(xalign=0.78, yalign=1.0)

define sprL = Position(xalign=0.22, yalign=1.0)
define sprC = Position(xalign=0.5,  yalign=1.0)
define sprR = Position(xalign=0.78, yalign=1.0)

image black = Solid("#000000")
image white = Solid("#f0f0f0")
