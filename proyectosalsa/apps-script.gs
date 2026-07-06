// Billboard Salsa Music Week — Convocatoria Talentos Emergentes
// Google Apps Script — recibe POST del formulario y guarda en Google Sheets
//
// SETUP:
//   1. Crea una hoja de cálculo en Google Sheets
//   2. Ve a Extensiones > Apps Script y pega este código
//   3. Guarda y haz clic en "Implementar > Nueva implementación"
//   4. Tipo: Aplicación web
//      Ejecutar como: Yo
//      Quién tiene acceso: Cualquier persona
//   5. Copia la URL generada y pégala en proyectosalsa/index.html donde dice PENDIENTE_APPS_SCRIPT_URL

const SHEET_NAME = "Postulaciones"; // nombre de la pestaña en la hoja

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    var ss    = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    // Crea la pestaña y encabezados si no existe
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(["Fecha", "Nombre", "Integrantes", "Instagram", "YouTube", "WhatsApp", "Correo"]);
      sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
    }

    sheet.appendRow([
      new Date(),
      data.nombre      || "",
      data.integrantes || "",
      data.instagram   || "",
      data.youtube     || "",
      data.whatsapp    || "",
      data.correo      || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Permite probar desde el navegador que el script está activo
function doGet() {
  return ContentService
    .createTextOutput("Billboard Salsa Week — script activo ✓")
    .setMimeType(ContentService.MimeType.TEXT);
}
