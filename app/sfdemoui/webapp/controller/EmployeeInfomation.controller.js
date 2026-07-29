sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("sfdemoui.controller.EmployeeInfomation", {
        onInit() {
        },

        onCreateEmployee: function () {

            const oEmployeeModel = new sap.ui.model.json.JSONModel({
                userId: "",
                businessUnit: "",
                company: "",
                jobTitle: "",
                location: "",
                timezone: ""
            });

            this.getView().setModel(
                oEmployeeModel,
                "employeeCreate"
            );


            if (!this._oCreateDialog) {
                this._oCreateDialog = sap.ui.xmlfragment(
                    "sfdemoui.view.fragments.CreateEmployeeDialog",
                    this
                );

                this.getView().addDependent(this._oCreateDialog);
            }

            this._oCreateDialog.open();
        },

        onSubmitCreateEmployee: function () {

            const oData = this.getView()
                .getModel("employeeCreate")
                .getData();

            const oListBinding = this.getView()
                .getModel()
                .bindList("/EmpJobDB");

            const oContext = oListBinding.create(oData);

            oContext.created()
                .then(() => {

                    sap.m.MessageToast.show(
                        "Employee created successfully"
                    );

                    // Refresh employee table
                    this.byId("idEmployeeTable")
                        .getBinding("items")
                        .refresh();

                    // Close fragment
                    this._oCreateDialog.close();

                    // Optional: reset form data
                    this.getView()
                        .getModel("employeeCreate")
                        .setData({
                            userId: "",
                            businessUnit: "",
                            company: "",
                            jobTitle: "",
                            location: "",
                            timezone: ""
                        });

                })
                .catch((oError) => {

                    sap.m.MessageBox.error(
                        "Failed to create employee"
                    );

                    console.error(oError);

                });
        },


        onEmployeeSearch: function (oEvent) {

            const sQuery = oEvent.getParameter("query");

            const oTable = this.byId("idEmployeeTable");

            const oBinding = oTable.getBinding("items");


            if (!sQuery) {
                // Remove filter when search is empty
                oBinding.filter([]);
                return;
            }


            const oFilter = new sap.ui.model.Filter(
                "userId",
                sap.ui.model.FilterOperator.Contains,
                sQuery
            );


            oBinding.filter([oFilter]);

        },


        onUpdateEmployee: function () {

            const oTable = this.byId("idEmployeeTable");

            const aSelectedItems = oTable.getSelectedContexts();


            if (aSelectedItems.length === 0) {
                sap.m.MessageToast.show(
                    "Please select an employee"
                );
                return;
            }


            const oEmployee = aSelectedItems[0].getObject();


            // Create local update model
            const oUpdateModel = new sap.ui.model.json.JSONModel(
                { ...oEmployee }
            );


            this.getView()
                .setModel(
                    oUpdateModel,
                    "employeeUpdate"
                );


            if (!this._oUpdateDialog) {

                this._oUpdateDialog = sap.ui.xmlfragment(
                    "sfdemoui.view.fragments.UpdateEmployee",
                    this
                );

                this.getView()
                    .addDependent(
                        this._oUpdateDialog
                    );
            }


            this._oUpdateDialog.open();

        },

        onSubmitUpdateEmployee: function () {


            const oData = this.getView()
                .getModel("employeeUpdate")
                .getData();


            const oListBinding = this.getView()
                .getModel()
                .bindList("/EmpJobDB");

            const { seqNumber, startDate, ...reaminingPayload } = oData;
            console.log('reaminingPayload', reaminingPayload);
            const oContext = oListBinding.create(reaminingPayload);


            oContext.created()
                .then(() => {

                    sap.m.MessageToast.show(
                        "Employee updated successfully"
                    );


                    this.byId("idEmployeeTable")
                        .getBinding("items")
                        .refresh();


                    this._oUpdateDialog.close();

                })
                .catch((error) => {

                    sap.m.MessageBox.error(
                        "Update failed"
                    );

                    console.error(error);

                });

        },

        onCloseUpdateDialog: function () {

            this._oUpdateDialog.close();

        },

        onCloseCreateDialog: function () {

            if (this._oCreateDialog) {
                this._oCreateDialog.close();
            }

        }
    });
});