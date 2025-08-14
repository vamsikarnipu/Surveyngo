sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/ui/core/util/File"
], function (Controller, JSONModel, File) {
  "use strict";

  return Controller.extend("project1.controller.dashBoard", {
    onInit() {
      // Initialization logic if needed
    },

    onDownloadCSV: function () {
      const oTable = this.byId("personTable");
      const aItems = oTable.getItems();
      const aColumns = oTable.getColumns();

      let csvContent = "";

      // Get column headers
      const headers = aColumns.map(col => col.getHeader().getText());
      csvContent += headers.join(",") + "\n";

      // Get row data
      aItems.forEach(item => {
        const cells = item.getCells();
        const row = cells.map(cell => `"${cell.getText()}"`);
        csvContent += row.join(",") + "\n";
      });

      // Create and download CSV file
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "PersonRecords.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  });
});
