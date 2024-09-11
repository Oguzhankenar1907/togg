sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "../model/formatter"
],
    function (Controller,formatter) {
        "use strict";
 
        return Controller.extend("togg.controller.View1", {
            formatter: formatter,
            
            onInit: function () {

            
            this.oMainModel = this.getOwnerComponent().getModel("mainModel");
            debugger
            this.oMainModel.setSizeLimit(999999);
            this.getView().setModel(this.oMainModel, "mainModel");
            
            this._oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            this._oRouter.attachRouteMatched(this.handleRouteMatched, this);
        },
        handleRouteMatched: function (oEvent) {
            debugger
                this._initModel();
            
        },
        _initModel: function () {
            
            this.oMainModel.setProperty("/tSpotProjeDegData", [
                {
                    orderId:"6100006100",
                    status:"Information",
                    tenderstatus:"Teklif Alındı",
                    carrier:"Ceva Lojistik",
                    sourcelocation:"BSS Holding",
                    targetLocation:"TOGG",
                    releasedatetime:"Nis 13, 2024, 09:00",
                    amount:"1.500,00"

                },
                {
                    orderId:"6100006099",
                    status:"Warning",
                    tenderstatus:"Teklif Bekleniyor",
                    carrier:"Reysaş Lojistik",
                    sourcelocation:"Beyçelik Otomotiv",
                    targetLocation:"TOGG",
                    releasedatetime:"Nis 13, 2024, 12:00",
                    amount:"2.578,22"

                },
                {
                    orderId:"6100006041",
                    status:"Error",
                    tenderstatus:"Reddedildi",
                    carrier:"Ceva Lojistik",
                    sourcelocation:"Coşkunöz Holding",
                    targetLocation:"TOGG",
                    releasedatetime:"Nis 12, 2024, 13:00",
                    amount:"1.673,50"

                },
                {
                    orderId:"6100006041",
                    status:"Success",
                    tenderstatus:"Onaylandı",
                    carrier:"Reysaş Lojistik",
                    sourcelocation:"Coşkunöz Holding",
                    targetLocation:"TOGG",
                    releasedatetime:"Nis 11, 2024, 11:00",
                    amount:"1.400,00"

                },
                
            ]);

            this.oMainModel.setProperty("/deneme", {})
        },

    });
}
);