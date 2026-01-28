import polib
import os

chunk_file = r"d:\sup\superset\superset\translations\kk\LC_MESSAGES\chunks\part_019.po"

def translate_part_19():
    if not os.path.exists(chunk_file):
        print(f"File not found: {chunk_file}")
        return

    po = polib.pofile(chunk_file)

    translations = {
        "Point Radius Scale": "Нүкте радиусының шкаласы",
        "Point Radius Unit": "Нүкте радиусының өлшем бірлігі",
        "Point Size": "Нүкте өлшемі",
        "Point Unit": "Нүкте өлшем бірлігі",
        "Point to your spatial columns": "Кеңістіктік бағандарды көрсетіңіз",
        "Points": "Нүктелер",
        "Points and clusters will update as the viewport is being changed": "Көру аймағы өзгерген сайын нүктелер мен кластерлер жаңартылады",
        "Polygon Column": "Полигон бағаны",
        "Polygon Encoding": "Полигонды кодтау",
        "Polygon Settings": "Полигон параметрлері",
        "Polyline": "Сынық сызық",
        "Populate \"Default value\" to enable this control": "Бұл басқару элементін қосу үшін \"Әдепкі мән\" өрісін толтырыңыз",
        "Port": "Порт",
        "Port %(port)s on hostname \"%(hostname)s\" refused the connection.": "\"%(hostname)s\" хостындағы %(port)s порты қосылудан бас тартты.",
        "Port out of range 0-65535": "Порт 0-65535 ауқымынан тыс",
        "Position JSON": "Орын (JSON)",
        "Position of child node label on tree": "Ағаштағы еншілес түйін белгісінің орны",
        "Position of column level subtotal": "Баған деңгейіндегі аралық қорытындының орны",
        "Position of intermediate node label on tree": "Ағаштағы аралық түйін белгісінің орны",
        "Position of row level subtotal": "Жол деңгейіндегі аралық қорытындының орны",
        "Powered by Apache Superset": "Apache Superset негізінде",
        "Pre-filter": "Алдын ала сүзу",
        "Pre-filter available values": "Қолжетімді мәндерді алдын ала сүзу",
        "Pre-filter is required": "Алдын ала сүзу қажет",
        "Predictive": "Болжамды",
        "Predictive Analytics": "Болжамды аналитика",
        "Prefix": "Префикс",
        "Prefix or suffix": "Префикс немесе суффикс",
        "Preview": "Алдын ала қарау",
        "Preview uploaded file": "Жүктелген файлды алдын ала қарау",
        "Previous Line": "Алдыңғы жол",
        "Primary": "Бастапқы",
        "Primary Metric": "Негізгі өлшем",
        "Primary key": "Бастапқы кілт",
        "Primary or secondary y-axis": "Бастапқы немесе қосалқы y осі",
        "Primary y-axis Bounds": "Бастапқы y осінің шекаралары",
        "Primary y-axis format": "Бастапқы y осінің пішімі",
        "Private Channels (Bot in channel)": "Жеке арналар (арнадағы бот)",
        "Private Key": "Жеке кілт",
        "Private Key & Password": "Жеке кілт және құпия сөз",
        "Private Key Password": "Жеке кілт құпия сөзі",
        "Proceed": "Жалғастыру",
        "Progress": "Прогресс",
        "Progressive": "Прогрессивті",
        "Project Id": "Жоба ID",
        "Proportional": "Пропорционалды",
        "Published": "Жарияланған",
        "Purple": "Күлгін",
        "Put labels outside": "Белгілерді сыртқа шығару",
        "Put the labels outside of the pie?": "Белгілерді дөңгелек диаграмманың сыртына шығару керек пе?",
        "Put your code here": "Кодыңызды осында енгізіңіз",
        "Python datetime string pattern": "Python datetime жол үлгісі",
        "Quarter": "Тоқсан",
        "Quarters %s": "%s тоқсан",
        "Queries": "Сұраулар",
        "Query": "Сұрау",
        "Query %s: %s": "Сұрау %s: %s",
        "Query A": "A сұрауы",
        "Query B": "B сұрауы",
        "Query History": "Сұраулар тарихы",
        "Query cannot be loaded.": "Сұрау жүктелмеді.",
        "Query data in SQL Lab": "SQL Lab-та деректерді сұрау",
        "Query does not exist": "Сұрау жоқ",
        "Query history": "Сұраулар тарихы",
        "Query imported": "Сұрау импортталды",
        "Query in a new tab": "Жаңа қойындыдағы сұрау",
        "Query is too complex and takes too long to run.": "Сұрау тым күрделі және орындалуы тым көп уақытты алады.",
        "Query mode": "Сұрау режимі",
        "Query name": "Сұрау атауы",
        "Query preview": "Сұрауды алдын ала қарау",
        "Query was stopped": "Сұрау тоқтатылды",
        "Query was stopped.": "Сұрау тоқтатылды.",
        "RGB Color": "RGB түсі",
        "RLS Rule not found.": "RLS ережесі табылмады.",
        "RLS rules could not be deleted.": "RLS ережелері жойылмады.",
        "Radar": "Радар",
        "Radar Chart": "Радар диаграммасы",
        "Radar render type, whether to display 'circle' shape.": "Радарды көрсету түрі, 'шеңбер' пішінін көрсету керек пе.",
        "Radial": "Радиалды",
        "Radius": "Радиус",
        "Radius in kilometers": "Километрмен радиус",
        "Radius in meters": "Метрмен радиус",
        "Radius in miles": "Мильмен радиус",
        "Range": "Ауқым",
        "Range Inputs": "Ауқымды енгізу өрістері",
        "Range Type": "Ауқым түрі",
        "Range filter": "Ауқым сүзгісі",
        "Range filter plugin using AntD": "AntD қолданатын ауқым сүзгі плагині",
        "Range labels": "Ауқым белгілері",
        "Range type": "Ауқым түрі",
        "Ranges": "Ауқымдар",
        "Ranges to highlight with shading": "Көлеңкелеу арқылы ерекшеленетін ауқымдар",
        "Ranking": "Ранжирлеу",
        "Ratio": "Қатынас",
        "Raw records": "Өңделмеген жазбалар",
        "Recently modified": "Жақында өзгертілген",
        "Recents": "Соңғылар",
        "Recipients are separated by \",\" or \";\"": "Алушылар \",\" немесе \";\" арқылы бөлінеді",
        "Rectangle": "Тіктөртбұрыш",
        "Recurring (every)": "Қайталанатын (әрбір)",
        "Red for increase, green for decrease": "Өсу үшін қызыл, кему үшін жасыл",
        "Redo the action": "Әрекетті қайталау",
        "Reduce X ticks": "X белгілерін азайту",
        "Reduces the number of X-axis ticks to be rendered. If true, the x-axis will not overflow and labels may be missing. If false, a minimum width will be applied to columns and the width may overflow into an horizontal scroll.": "Көрсетілетін X осінің белгілерін азайтады. Егер қосулы болса, x осі толып кетпейді және белгілер жоқ болуы мүмкін. Егер өшірулі болса, бағандарға минималды ен қолданылады және ені көлденең айналдыруға ауысуы мүмкін.",
        "Refer to the": "Сілтеме:",
        "Referenced columns not available in DataFrame.": "Сілтенген бағандар DataFrame-де қолжетімсіз.",
        "Referrer": "Реферер",
        "Refetch results": "Нәтижелерді қайта алу",
        "Refresh dashboard": "Дашбордты жаңарту",
        "Refresh frequency": "Жаңарту жиілігі",
        "Refresh frequency must be at least %s seconds": "Жаңарту жиілігі кемінде %s секунд болуы керек",
        "Refresh interval": "Жаңарту интервалы",
        "Refresh interval saved": "Жаңарту интервалы сақталды",
        "Refresh interval set for this session": "Осы сессия үшін жаңарту интервалы орнатылды",
        "Refresh settings": "Жаңарту параметрлері",
        "Refresh table schema": "Кесте схемасын жаңарту",
        "Refresh the default values": "Әдепкі мәндерді жаңарту",
        "Refreshing charts": "Диаграммалар жаңартылуда",
        "Refreshing columns": "Бағандар жаңартылуда",
        "Register": "Тіркелу",
        "Registration date": "Тіркелген күні",
        "Registration hash": "Тіркеу хеші",
        "Regular": "Қалыпты",
        "Regular filters add where clauses to queries if a user belongs to a role referenced in the filter, base filters apply filters to all queries except the roles defined in the filter, and can be used to define what users can see if no RLS filters within a filter group apply to them.": "Қалыпты сүзгілер, егер пайдаланушы сүзгіде көрсетілген рөлге жататын болса, сұрауларға WHERE шарттарын қосады, базалық сүзгілер сүзгіде анықталған рөлдерден басқа барлық сұрауларға қолданылады және егер оларға сүзгі тобындағы RLS сүзгілері қолданылмаса, пайдаланушылар не көре алатынын анықтау үшін пайдаланылуы мүмкін.",
        "Relational": "Реляциялық",
        "Relationships between community channels": "Қауымдастық арналары арасындағы байланыстар",
        "Relative Date/Time": "Салыстырмалы Күн/Уақыт",
        "Relative period": "Салыстырмалы кезең",
        "Relative quantity": "Салыстырмалы мөлшер",
        "Reload": "Қайта жүктеу",
        "Remove": "Жою",
        "Remove System Dark Theme": "Жүйелік қараңғы тақырыпты өшіру",
        "Remove System Default Theme": "Жүйелік әдепкі тақырыпты өшіру",
        "Remove as system dark theme": "Жүйелік қараңғы тақырып ретінде өшіру",
        "Remove as system default theme": "Жүйелік әдепкі тақырып ретінде өшіру",
        "Remove cross-filter": "Кросс-сүзгіні жою",
        "Remove group by": "Топтауды алып тастау",
        "Remove item": "Элементті жою",
        "Remove query from log": "Сұрауды журналдан жою",
        "Remove table preview": "Кестені алдын ала қарауды алып тастау",
        "Rename tab": "Қойынды атын өзгерту",
        "Render HTML": "HTML көрсету",
        "Render columns in HTML format": "Бағандарды HTML пішімінде көрсету",
        "Renders table cells as HTML when applicable. For example, HTML <a> tags will be rendered as hyperlinks.": "Қажет болған жағдайда кесте ұяшықтарын HTML ретінде көрсетеді. Мысалы, HTML <a> тегтері гиперсілтемелер ретінде көрсетіледі.",
        "Replace": "Ауыстыру",
        "Report": "Есеп",
        "Report Name": "Есеп атауы",
        "Report Schedule could not be created.": "Есеп кестесі жасалмады.",
        "Report Schedule could not be updated.": "Есеп кестесі жаңартылмады.",
        "Report Schedule delete failed.": "Есеп кестесін жою сәтсіз аяқталды.",
        "Report Schedule execution failed when generating a csv.": "CSV генерациялау кезінде есеп кестесін орындау сәтсіз аяқталды.",
        "Report Schedule execution failed when generating a dataframe.": "Датафрейм генерациялау кезінде есеп кестесін орындау сәтсіз аяқталды.",
        "Report Schedule execution failed when generating a pdf.": "PDF генерациялау кезінде есеп кестесін орындау сәтсіз аяқталды.",
        "Report Schedule execution failed when generating a screenshot.": "Скриншот генерациялау кезінде есеп кестесін орындау сәтсіз аяқталды.",
    }
    
    plural_translations = {
        "Removed 1 column from the virtual dataset": {
            0: "Виртуалды датасеттен 1 баған жойылды",
            1: "Виртуалды датасеттен %s баған жойылды",
            2: "Виртуалды датасеттен %s баған жойылды"
        }
    }

    count = 0
    for entry in po:
        if entry.msgid in translations:
            entry.msgstr = translations[entry.msgid]
            if 'fuzzy' in entry.flags:
                entry.flags.remove('fuzzy')
            count += 1
        elif entry.msgid in plural_translations:
            entry.msgstr_plural = plural_translations[entry.msgid]
            if 'fuzzy' in entry.flags:
                entry.flags.remove('fuzzy')
            count += 1
    
    po.save(chunk_file)
    print(f"Updated {count} translations in {chunk_file}")

if __name__ == "__main__":
    translate_part_19()
