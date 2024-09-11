sap.ui.define([], function () {
    "use strict";
    return {
        getIconBystatus: function (status) {
            if (status === "Information") {
                return "sap-icon://information";
            } else if (status === "Success") {
                return "sap-icon://sys-enter-2";
            } else if (status === "Warning") {
                return "sap-icon://alert";
            } 
              else if (status === "Error") {
                return "sap-icon://error";
            } else {
                return "sap-icon://question-mark";
            }
        },
        getIconBystatus1: function (status) {
            if (status === "Information") {
                return "Information";
            } else if (status === "Success") {
                return "Success";
            } else if (status === "Warning") {
                return "Warning";
            } else if (status === "Error") {
                return "Error";
            }else {
                return "sap-icon://question-mark";
            }
        }
 
       
    };
});