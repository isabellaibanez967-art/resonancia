(() => {
  "use strict";
  const keys = ["adom.ecos.v1", "adom.ecos.endings.v1", "resonancia.memories.v2"];
  const button = document.getElementById("erase-progress");
  const status = document.getElementById("erase-status");
  button.addEventListener("click", () => {
    if (!window.confirm("¿Eliminar definitivamente tu partida, finales y recuerdos de Resonancia en este navegador? Esta acción no se puede deshacer.")) {
      status.textContent = "Cancelado. No se eliminó ningún dato.";
      return;
    }
    try {
      for (const key of keys) localStorage.removeItem(key);
      if (keys.some(key => localStorage.getItem(key) !== null)) throw new Error("Datos restantes");
      status.textContent = "Se eliminaron los datos locales de Resonancia. Podés volver al juego para comenzar de nuevo.";
    } catch {
      status.textContent = "No se pudo confirmar la eliminación completa. Revisá los datos del sitio en la configuración de tu navegador.";
    }
  });
})();
