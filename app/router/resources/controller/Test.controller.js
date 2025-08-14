sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("project1.controller.Test", {
    onInit: function () {},

    onDash: function() {
      this.getOwnerComponent().getRouter().navTo("DashBoard");
    },
    clearFormFields: function () {
  const oView = this.getView();

  oView.byId("fullName").setValue("");
  oView.byId("age").setValue("");
  oView.byId("gender").setSelectedKey("");
  oView.byId("maritalStatus").setSelectedKey("");
  oView.byId("familyMembers").setValue("");
  oView.byId("city").setSelectedKey("");
  oView.byId("currentAddress").setValue("");
  oView.byId("contactNumber").setValue("");
  oView.byId("emergencyName").setValue("");
  oView.byId("emergencyNumber").setValue("");
  oView.byId("idNumber").setValue("");
  oView.byId("occupation").setValue("");
  oView.byId("income").setValue("");
  oView.byId("education").setSelectedKey("");
  oView.byId("health").setValue("");
  oView.byId("skills").setValue("");
  oView.byId("assistance").setSelectedKeys([]);
  oView.byId("consentChk").setSelected(false);
}
,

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
      var contact = oView.byId("contactNumber").getValue().trim();
      var emergencyName = oView.byId("emergencyName").getValue().trim();
      var emergencyNumber = oView.byId("emergencyNumber").getValue().trim();
      var idNumber = oView.byId("idNumber").getValue();
      var occupation = oView.byId("occupation").getValue();
      var income = parseFloat(oView.byId("income").getValue());
      var education = oView.byId("education").getSelectedKey();
      var health = oView.byId("health").getValue();
      var skills = oView.byId("skills").getValue();
      var assistance = oView.byId("assistance").getSelectedKeys().join(",");
      var consent = oView.byId("consentChk").getSelected();

      // Regular expressions for validation
      var nameRegex = /^[A-Za-z\s]+$/; // Only letters and spaces
      var phoneRegex = /^\+?\d{0,12}$/; // Optional +, followed by up to 12 digits (max 13 chars including +)

      // Validation for name (only letters and spaces)
      if (!name) {
        MessageToast.show("Please enter full name.");
        return;
      }
      if (!nameRegex.test(name)) {
        MessageToast.show("Full name must contain only letters and spaces.");
        return;
      }

      // Validation for age
      if (!age || age < 15 || age > 60) {
        MessageToast.show("Please enter a valid age (15–60).");
        return;
      }

      // Validation for family members
      if (!familyMembers) {
        MessageToast.show("Please enter number of family members.");
        return;
      }

      // Validation for city
      if (!city) {
        MessageToast.show("Please select current city.");
        return;
      }

      // Validation for address
      if (!address) {
        MessageToast.show("Please enter current address.");
        return;
      }

      // Validation for contact number (optional, but if provided, must match regex)
      if (contact && !phoneRegex.test(contact)) {
        MessageToast.show("Contact number must be up to 13 characters, containing only digits and an optional leading '+'.");
        return;
      }

      // Validation for emergency contact name (optional, but if provided, must match regex)
      if (emergencyName && !nameRegex.test(emergencyName)) {
        MessageToast.show("Emergency contact name must contain only letters and spaces.");
        return;
      }

      // Validation for emergency contact number (optional, but if provided, must match regex)
      if (emergencyNumber && !phoneRegex.test(emergencyNumber)) {
        MessageToast.show("Emergency contact number must be up to 13 characters, containing only digits and an optional leading '+'.");
        return;
      }

      // Validation for skills
      if (!skills) {
        MessageToast.show("Please enter skills or training.");
        return;
      }

      // Validation for assistance
      if (!assistance) {
        MessageToast.show("Please select assistance required.");
        return;
      }

      // Validation for consent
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
      if (!oModel) {
        MessageBox.error("No OData model found on the view. Configure the model or adjust code.");
        return;
      }
          var Binding = oModel.bindList('/Person');

      console.log("Payload:", payload);

      try {
        const resp = await Binding.create(payload);
        MessageToast.show("Submission successful!");
        console.log("Entity created:", resp);
        this.clearFormFields();
      } catch (error) {
        MessageBox.error("Error during submission: " + error.message);
        console.error("Submission error:", error);
      }
    }
  });
});