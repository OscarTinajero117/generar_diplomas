function generarDiplomas() {
  // 1. Configuración (Sustituye los códigos entre comillas)
  var ID_PLANTILLA = "ID_DE_TU_DOCUMENTO";
  var ID_CARPETA = "ID_DE_TU_CARPETA_DONDE_SE_GUARDARÁN_LOS_DIPLOMAS";

  var hoja = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var datos = hoja.getDataRange().getValues();

  // Quitar la fila de encabezados
  datos.shift();

  datos.forEach(function(fila, index) {
    var nombre = fila[0];
    var apellido = fila[1];
    var curso = fila[2];
    var fechaBruta = fila[3];
    
    // Útil solo si la fecha viene así: dd/MM/yyyy, si la fecha viene en texto, no es necesaria está conversión
    var fecha = Utilities.formatDate(new Date(fechaBruta), Session.getScriptTimeZone(), "dd/MM/yyyy");

    // Crear una copia de la plantilla
    var copiaId = DriveApp.getFileById(ID_PLANTILLA).makeCopy('Diploma - ' + nombre + ' ' + apellido, DriveApp.getFolderById(ID_CARPETA)).getId();

    var docCopia = DocumentApp.openById(copiaId);

    var cuerpo = docCopia.getBody();

    // Reemplazar las etiquetas
    cuerpo.replaceText('{{Nombre}}', nombre);
    cuerpo.replaceText('{{Apellido}}', apellido);
    cuerpo.replaceText('{{Curso}}', curso);
    cuerpo.replaceText('{{Fecha}}', fecha);

    docCopia.saveAndClose();
    console.log("Generado: " + nombre + ' ' + apellido);
  })
}
