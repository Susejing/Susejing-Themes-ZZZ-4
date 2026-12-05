// Apply screen for Susejing ZZZ Part 4
const THEMES = [
  { id: "zzz-anby-heart", nameEs: "ZZZ • Anby Heart", nameEn: "ZZZ • Anby Heart" },
  { id: "zzz-anby-low", nameEs: "ZZZ • Anby Low", nameEn: "ZZZ • Anby Low" },
  { id: "zzz-belle-birthday", nameEs: "ZZZ • Belle Birthday", nameEn: "ZZZ • Belle Birthday" },
  { id: "zzz-belle-kitchen", nameEs: "ZZZ • Belle Kitchen", nameEn: "ZZZ • Belle Kitchen" },
  { id: "zzz-belle-laugh", nameEs: "ZZZ • Belle Laugh", nameEn: "ZZZ • Belle Laugh" },
  { id: "zzz-cheerleader", nameEs: "ZZZ • Cheerleader", nameEn: "ZZZ • Cheerleader" },
  { id: "zzz-jane-leather", nameEs: "ZZZ • Jane Leather", nameEn: "ZZZ • Jane Leather" },
  { id: "zzz-pink-room", nameEs: "ZZZ • Pink Room", nameEn: "ZZZ • Pink Room" }
];
const PACK_TITLE = "Susejing ZZZ Part 4";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    return {
      type: "Card",
      key: "t_" + t.id,
      children: [{
        type: "Column",
        padding: 14,
        gap: 8,
        children: [
          {
            type: "Row",
            mainAxisAlignment: "spaceBetween",
            crossAxisAlignment: "center",
            children: [
              { type: "Text", text: es ? t.nameEs : t.nameEn, style: "h3" },
              { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
            ]
          },
          {
            type: "ElevatedButton",
            labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
            labelTextEn: on ? "Back to Kino theme" : "Apply theme",
            onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
          }
        ]
      }]
    };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    {
      type: "Text",
      text: es
        ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia."
        : "Tap Apply to use the theme across the app. Also in Settings > Appearance.",
      style: "body",
      color: "muted"
    }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton",
    icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      title: PACK_TITLE,
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: es ? "Cerrar" : "Close",
        onPressed: { close: true }
      }
    },
    body: {
      type: "SingleChildScrollView",
      children: [{ type: "Column", padding: 16, gap: 12, children: children }]
    }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
