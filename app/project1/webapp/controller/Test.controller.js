sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("project1.controller.Test", {
    onInit: function () {},
    onDash: function()
        {
            this.getOwnerComponent().getRouter().navTo("DashBoard")
        },

    onSubmit: async function () {
      var oView = this.getView();

      // Read values
      var name = oView.byId("fullName").getValue().trim();
      var age = parseInt(oView.byId("age").getValue(), 10) || null;
      var gender = oView.byId("gender").getSelectedKey();
      var maritalStatus = oView.byId("maritalStatus").getSelectedKey();
      var familyMembers = parseInt(oView.byId("familyMembers").getValue(), 10) || null;
      var city = oView.byId("city").getSelectedKey();
      var address = oView.byId("currentAddress").getValue();
      var contact = oView.byId("contactNumber").getValue();
      var emergencyName = oView.byId("emergencyName").getValue();
      var emergencyNumber = oView.byId("emergencyNumber").getValue();
      var idNumber = oView.byId("idNumber").getValue();
      var occupation = oView.byId("occupation").getValue();
      var income = parseFloat(oView.byId("income").getValue());
      var education = oView.byId("education").getSelectedKey();
      var health = oView.byId("health").getValue();
      var skills = oView.byId("skills").getValue();
      var assistance = oView.byId("assistance").getSelectedKeys().join(","); // store as CSV
      var consent = oView.byId("consentChk").getSelected();

      // Basic validation
      if (!name) {
        MessageToast.show("Please enter full name.");
        return;
      }
      if (!age || age < 15 || age > 60) {
        MessageToast.show("Please enter a valid age (15–60).");
        return;
      }
      if (!familyMembers) {
        MessageToast.show("Please enter number of family members.");
        return;
      }
      if (!city) {
        MessageToast.show("Please select current city.");
        return;
      }
      if (!address) {
        MessageToast.show("Please enter current address.");
        return;
      }
      if (!skills) {
        MessageToast.show("Please enter skills or training.");
        return;
      }
      if (!assistance) {
        MessageToast.show("Please select assistance required.");
        return;
      }
      if (!consent) {
        MessageBox.error("Consent required to collect data.");
        return;
      }

      // Prepare payload
      var payload = {
        name: name,
        age: age,
        gender: gender,
        maritalStatus: maritalStatus,
        familyMembers: familyMembers,
        city: city,
        currentAddress: address,
        contactNumber: contact || "Not Provided",
        emergencyContactName: emergencyName || "Not Provided",
        emergencyContactNumber: emergencyNumber || "Not Provided",
        nationalId: idNumber || "N/A",
        occupation: occupation || "Unemployed",
        monthlyIncome: income || 0,
        educationLevel: education || "None",
        healthConditions: health || "None",
        skills: skills,
        assistanceRequired: assistance
      };

      // Send to backend
      var oModel = oView.getModel();
      var Binding=oModel.bindList('/Person');
      if (!oModel) {
        MessageBox.error("No OData model found on the view. Configure the model or adjust code.");
        return;
      }

      console.log("Payload:", payload);

  try {
  const resp = await Binding.create(payload);
  MessageToast.show("Submission successful!");
  console.log("Entity created:", resp);
} catch (error) {
  MessageBox.error("Error during submission: " + error.message);
  console.error("Submission error:", error);
}}
  });
});
