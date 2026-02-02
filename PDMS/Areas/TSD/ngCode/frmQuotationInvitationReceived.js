app.controller("QuotationInvitationReceivedCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(70);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;
    $scope.errorClass = '';
    //  // $scope.isDisabled = false;
    //$scope.FinalizeDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = "";

    //****************************ActiveCurrencyList*********************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CurrencyInfo/GetActiveCurrencyList"
    }).then(function (response) {
        $scope.CurrencyInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "QuotationInvitationReceived/GetProjectListForQuotation"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProjectModal').modal('show');
                $scope.gridAllProjectOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    $scope.GetQuotationInvitationReceivedList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "QuotationInvitationReceived/GetQuotationInvitationReceivedList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#QuotationInvitationReceivedModal').modal('show');
                $scope.gridQuotationOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnQuotationList = [

        { name: 'QuotationMstID', displayName: "RequisitionFinalizeMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "130" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "120" },
        { name: 'ItemTypeName', displayName: "Item Type Name ", width: "160" },
        { name: 'ItemName', displayName: "Item Name  ", width: "200" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "225" },
        { name: 'FinalizeDate', displayName: "Finalize Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'ItemTypeCode', displayName: "Item Type Code  ", visible: false },

        { name: 'Specification', displayName: "Specification ", visible: false },
        { name: 'UnitMeasure', displayName: "UnitMeasure", visible: false },
        { name: 'MOQ', displayName: "MOQ  ", visible: false },
        { name: 'Qty', displayName: "Qty  ", visible: false },
        //{ name: 'CSMstID', displayName: "CSMstID  ", visible: false },
        { name: 'Remarks', displayName: "Remarks ", visible: false }

    ];
    $scope.gridQuotationOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnQuotationList,
        rowTemplate: rowQuotationTemplate()
    };
    function rowQuotationTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowQuotationInvitationReceivedDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowQuotationInvitationReceivedDblClickComp = function (row) {
        $scope.Reset();

        $scope.uiID = row.entity.QuotationMstID;
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        //$scope.uiCode = row.entity.FinalizeNo;
        $scope.ItemName = row.entity.ItemName;
        $scope.frmQuotationInvitationReceived.ItemType = row.entity;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.MOQ = row.entity.MOQ;
        $scope.Qty = row.entity.Qty;
        $scope.Specification = row.entity.Specification;
        $scope.Remarks = row.entity.Remarks;

        $scope.POSharingDate = $filter('FullDateTime')(row.entity.POSharingDate);
        $scope.NOCApplyDate = $filter('FullDateTime')(row.entity.NOCApplyDate);
        $scope.NOCApprovalDate = $filter('FullDateTime')(row.entity.NOCApprovalDate);
        $scope.LCDate = $filter('FullDateTime')(row.entity.LCDate);
        $scope.GetDocinfo($scope.uiID);

        $http({
            method: "POST",
            url: MyApp.rootPath + "QuotationInvitationReceived/IsCSExist",
            datatype: "json",
            data: { finalizeNo: row.entity.FinalizeNo, itemTypeCode: row.entity.ItemTypeCode, itemName: row.entity.ItemName }
        }).then(function (response) {
            if (response.data.length <= 0) {
                $scope.isDisable = false;
                $scope.btnSaveValue = "Update";
            } else {
                $scope.isDisable = true;
                $scope.btnSaveValue = "Save";
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $http({
            method: "POST",
            url: MyApp.rootPath + "QuotationInvitationReceived/GetQuotationDtlInfoByQuotationMstId",
            datatype: "json",
            data: { QuotationMstID: $scope.uiID }
        }).then(function (response) {
            $scope.gridQuotationDtlInfoOptions.data = response.data;
            //$scope.RequisitionNoPlaceholder = "Pleas Double Click Here";
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#QuotationInvitationReceivedModal').modal('hide');
    };

    $scope.GetVendorInfoList = function () {
        if ($scope.frmQuotationInvitationReceived.ItemType === "" ||
            $scope.frmQuotationInvitationReceived.ItemType === null ||
            $scope.frmQuotationInvitationReceived.ItemType === undefined) {
            toastr.warning("Please Select A Item!");
            return false;
        }
        $http({
            method: "POST",
            url: MyApp.rootPath + "QuotationInvitationReceived/GetVendorInfoList",
            datatype: "json",
            data: { itemTypeCode: $scope.frmQuotationInvitationReceived.ItemType.ItemTypeCode }
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#VendorInfoModal').modal('show');
                $scope.gridVendorInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnVendorInfoList = [

        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: "300" },
        { name: 'ManufacturereEmail', displayName: "Manufacturer Email", width: "200" },
        { name: 'LocalAgentName', displayName: "Local Agent", width: "250" },
        { name: 'LocalAgentEmail', displayName: "Local Agent Email", width: "200" },
        { name: 'SupplierName', displayName: "Supplier Name ", width: "250" },
        { name: 'SupplierEmail', displayName: "Supplier Email", width: "200" },
        { name: 'CountryName', displayName: "Country", width: "100" }

    ];
    $scope.gridVendorInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnVendorInfoList,
        rowTemplate: rowVendorInfoTemplate()
    };
    function rowVendorInfoTemplate() {
        return '<div   ng-dblclick="grid.appScope.rowVendorInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowVendorInfoDblClickComp = function (row) {
        //$scope.Reset();
        $scope.QuotationInvitationDateModal = "";
        $scope.QuotationReceiveDateModal = "";
        $scope.UnitPriceModal = "";
        $scope.RemarksModal = "";
        $scope.frmQuotationDtl.Currency = undefined;
        $scope.ManufacturerNameModal = row.entity.ManufacturerName;
        $scope.SupplierNameModal = row.entity.SupplierName;
        $scope.LocalAgentNameModal = row.entity.LocalAgentName;

        $('#VendorInfoModal').modal('hide');
    };

    var columnAllProjectList = [

        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "120" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" }

    ];
    $scope.gridAllProjectOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProjectList,
        rowTemplate: rowAllProjectTemplate()
    };
    function rowAllProjectTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowAllProjectDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowAllProjectDblClickComp = function (row) {
        $scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.RequisitionNoPlaceholder = "Please Double Click Here";
        $scope.RequisitionNoClass = "form-white clickable";

        //$http({
        //           method: "POST",
        //           url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseVendorInfoByProjectNo",
        //           datatype: "json",
        //           data: { ProjectNo: $scope.uiCode }
        //       }).then(function (response) {
        //           $scope.ItemType = response.data;
        //       }, function () {
        //           toastr.warning("Error Occurred!");
        //           });

        $('#AllProjectModal').modal('hide');
    };

    $scope.GetRequisitionInfo = function () {
        if ($scope.ProjectNo === undefined || $scope.ProjectNo === "") {
            return false;
        }
        else {
            $http({
                method: "POST",
                url: MyApp.rootPath + "QuotationInvitationReceived/GetRequisitionInfoByProjectNo",
                datatype: "json",
                data: { ProjectNo: $scope.ProjectNo }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridRequisitionInfoOptions.data = response.data;
                    $('#RequisitionInfoModal').modal('show');
                }
            }, function () {
                toastr.warning("Error Occurred!");
            });

        }
    };

    var columnRequisitionInfoList = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "120" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "200" },
        { name: 'DepartmentName', displayName: "Department Name", width: "300" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "120" },
        { name: 'FinalizeDate', displayName: "Finalize Date ", cellFilter: "FullDateTime", width: "200" }
    ];

    $scope.gridRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnRequisitionInfoList,
        rowTemplate: rowRequisitionInfoTemplate()
    };
    function rowRequisitionInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowRequisitionInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowRequisitionInfoDblClickComp = function (row) {
        // $scope.Reset();
        $scope.uiID = '';
        $scope.btnSaveValue = "Save";
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.ItemName = "";
        $scope.Specification = "";
        $scope.Qty = "";
        $scope.MOQ = "";
        $scope.Remarks = "";
        $scope.UnitMeasure = "";
        $scope.gridQuotationDtlInfoOptions.data = [];
        //$scope.frmQuotationInvitationReceived.ItemType = undefined;
        $http({
            method: "POST",
            url: MyApp.rootPath + "QuotationInvitationReceived/GetItemDtlInfoByRequisitionNo",
            datatype: "json",
            data: { RequisitionNo: $scope.RequisitionNo }
        }).then(function (response) {
            $scope.frmQuotationInvitationReceived.ItemType = undefined;
            $scope.ItemTypeInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#RequisitionInfoModal').modal('hide');
    };

    $scope.GetItemInfo = function () {
        $scope.ItemName = $scope.frmQuotationInvitationReceived.ItemType.ItemName;
        $scope.Specification = $scope.frmQuotationInvitationReceived.ItemType.Specification;
        $scope.Qty = $scope.frmQuotationInvitationReceived.ItemType.FinalizeQty;
        $scope.UnitMeasure = $scope.frmQuotationInvitationReceived.ItemType.UnitMeasure;
        $scope.gridQuotationDtlInfoOptions.data = [];
    };

    var columnQuotationDtlInfo = [

        { name: 'ManufacturerName', displayName: "Manufacturer ", width: "230" },
        { name: 'SupplierName', displayName: "Supplier ", width: "210" },
        { name: 'LocalAgentName', displayName: "Local Agent", width: "210" },
        //{ name: 'QuotationInvitationDate', displayName: "Quotation Invitation Date", width: "150" },
        //{ name: 'QuotationReceiveDate', displayName: "Quotation Received Date", width: "150" },
        { name: 'UnitPrice', displayName: "Unit Price", width: "110" },
        { name: 'Currency', displayName: "Currency", visible: false },
        { name: 'Remarks', displayName: "Remarks", width: "110" },
        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridQuotationDtlInfoOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridQuotationDtlInfoOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];

    $scope.gridQuotationDtlInfoOptions = {
        enableFiltering: true,
        enableCellEditing: false,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnQuotationDtlInfo
    };

    $scope.showItemGridQuotationDtlInfoOptions = function () {
        $scope.errorClass = '';
        $scope.ManufacturerNameModal = "";
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        //$scope.QuotationInvitationDateModal = "";
        //$scope.QuotationReceiveDateModal = "";
        $scope.UnitPriceModal = "";
        $scope.RemarksModal = "";
        $scope.frmQuotationDtl.Currency = undefined;
        index = null;
        $('#QuotationDtlInfoModal').modal('show');
    };

    $scope.ItemGridQuotationDtlInfoOptionsValidation = function () {
        if ($scope.ManufacturerNameModal === "" &&
            $scope.SupplierNameModal === "" &&
            $scope.LocalAgentNameModal === "") {
            $scope.errorClass = 'has-error';
            return false;
        } else {
            $scope.errorClass = '';
            return true;
        }
    };

    $scope.addItemGridQuotationDtlInfoOptions = function () {
        if (!$scope.ItemGridQuotationDtlInfoOptionsValidation()) {
            toastr.warning("Enter your value according to the field!");
            return false;
        }

        if (index !== null) {
            $scope.gridQuotationDtlInfoOptions.data.splice(index, 1);
        }
        // if (!CompareDate($scope.QuotationInvitationDateModal, $scope.QuotationReceiveDateModal, "greater")) {
        //toastr.error("Failed!");
        //  return false;
        // }

        //var quotationInvitationDate = new Date($scope.QuotationInvitationDateModal.split("/").reverse().join("-"));
        //quotationInvitationDate = new Date(quotationInvitationDate.getFullYear(), quotationInvitationDate.getMonth(), quotationInvitationDate.getDate());
        //var quotationReceiveDate = new Date($scope.QuotationReceiveDateModal.split("/").reverse().join("-"));
        //quotationReceiveDate = new Date(quotationReceiveDate.getFullYear(), quotationReceiveDate.getMonth(), quotationReceiveDate.getDate());
        //var todayDate = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
        //if (quotationInvitationDate > quotationReceiveDate) {
        //    toastr.warning("Quotation Invitation Date Cannot be Greater Than Quotation Receive Date  !");
        //    return false;
        //}
        //if (quotationReceiveDate > todayDate) {
        //    toastr.warning("Quotation Receive Date Cannot be Greater Than Present Date !");
        //    return false;
        //}

        var quotationDtlInfoOptions = $scope.gridQuotationDtlInfoOptions.data;
        for (var i = 0; i < quotationDtlInfoOptions.length; i++) {
            if ($scope.ManufacturerNameModal === quotationDtlInfoOptions[i].ManufacturerName
                && $scope.LocalAgentNameModal === quotationDtlInfoOptions[i].LocalAgentName
                && $scope.SupplierNameModal === quotationDtlInfoOptions[i].SupplierName) {
                toastr.warning("Duplicate Record", { timeOut: 2000 });
                return false;
            }
        }

        $scope.gridQuotationDtlInfoOptions.data.push({
            ManufacturerName: $scope.ManufacturerNameModal, SupplierName: $scope.SupplierNameModal,
            LocalAgentName: $scope.LocalAgentNameModal, UnitPrice: $scope.UnitPriceModal,
            Remarks: $scope.RemarksModal, Currency: $scope.frmQuotationDtl.Currency
        });
        $scope.ManufacturerNameModal = "";
        $scope.SupplierNameModal = "";
        $scope.LocalAgentNameModal = "";
        //$scope.QuotationInvitationDateModal = "";
        //$scope.QuotationReceiveDateModal = "";
        $scope.UnitPriceModal = "";
        $scope.RemarksModal = "";
        $scope.frmQuotationDtl.Currency = undefined;
        index = null;
        $('#QuotationDtlInfoModal').modal('hide');
    };
    $scope.editGridQuotationDtlInfoOptionsRow = function (row) {
        $('#QuotationDtlInfoModal').modal('show');
        $scope.ManufacturerNameModal = row.entity.ManufacturerName;
        $scope.SupplierNameModal = row.entity.SupplierName;
        $scope.LocalAgentNameModal = row.entity.LocalAgentName;
        //$scope.QuotationInvitationDateModal = row.entity.QuotationInvitationDate;
        //$scope.QuotationReceiveDateModal = row.entity.QuotationReceiveDate;
        $scope.UnitPriceModal = row.entity.UnitPrice;
        $scope.RemarksModal = row.entity.Remarks;
        $scope.frmQuotationDtl.Currency = row.entity.Currency;
        // $scope.SourcingDtlIDModal = row.entity.SourcingDtlID;

        index = $scope.gridQuotationDtlInfoOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridQuotationDtlInfoOptionsRow = function (row) {
        index = $scope.gridQuotationDtlInfoOptions.data.indexOf(row.entity);
        $scope.gridQuotationDtlInfoOptions.data.splice(index, 1);
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();


        var PODate = new Date($scope.POSharingDate.split("/").reverse().join("-"));
        var FPODate = (PODate.getMonth() + 1) + '/' + PODate.getDate() + '/' +  PODate.getFullYear();
        var NOAate = new Date($scope.NOCApplyDate.split("/").reverse().join("-"));
        var FNOAate = (NOAate.getMonth() + 1) + '/' + NOAate.getDate() + '/' + NOAate.getFullYear();
        var NOCDate = new Date($scope.NOCApprovalDate.split("/").reverse().join("-"));
        var FNOCDate = (NOCDate.getMonth() + 1) + '/' + NOCDate.getDate() + '/' + NOCDate.getFullYear();
        var LCate = new Date($scope.LCDate.split("/").reverse().join("-"));
        var FLCate = (LCate.getMonth() + 1) + '/' + LCate.getDate() + '/' + LCate.getFullYear();

        $scope.TSDQuotationMstDb = {};
        $scope.TSDQuotationMstDb.QuotationMstID = $scope.uiID;
        $scope.TSDQuotationMstDb.ProjectNo = $scope.ProjectNo;
        $scope.TSDQuotationMstDb.RequisitionNo = $scope.RequisitionNo;
        $scope.TSDQuotationMstDb.RequisitionDate = requisitionDate;

        $scope.TSDQuotationMstDb.FinalizeNo = $scope.FinalizeNo;
        $scope.TSDQuotationMstDb.FinalizeDate = finalizeDate;
        $scope.TSDQuotationMstDb.ItemTypeCode = $scope.frmQuotationInvitationReceived.ItemType.ItemTypeCode;
        $scope.TSDQuotationMstDb.ItemName = $scope.ItemName;
        $scope.TSDQuotationMstDb.UnitMeasure = $scope.UnitMeasure;
        $scope.TSDQuotationMstDb.MOQ = $scope.MOQ;
        $scope.TSDQuotationMstDb.Qty = $scope.Qty;
        $scope.TSDQuotationMstDb.Remarks = $scope.Remarks;

        $scope.TSDQuotationMstDb.POSharingDate = FPODate;
        $scope.TSDQuotationMstDb.NOCApplyDate = FNOAate;
        $scope.TSDQuotationMstDb.NOCApprovalDate = FNOCDate;
        $scope.TSDQuotationMstDb.LCDate = FLCate;

        var gridQuotationDtlInfoOptionsValue = $scope.gridQuotationDtlInfoOptions.data;

        if (gridQuotationDtlInfoOptionsValue.length > 0) {
            for (var i = gridQuotationDtlInfoOptionsValue.length - 1; i >= 0; i--) {
                if (gridQuotationDtlInfoOptionsValue[i].ManufacturerName === "" && gridQuotationDtlInfoOptionsValue[i].SupplierName === "" && gridQuotationDtlInfoOptionsValue[i].LocalAgentName === "") {
                    //isValid = false;
                    toastr.warning("Enter your value according to the field!");
                    return false;
                }
            }
        } else {
            toastr.warning("Enter your value according to the field!");
            return false;
        }

        $http({
            method: "post",
            url: MyApp.rootPath + "QuotationInvitationReceived/InsertOrUpdateQuotationInvitationReceived",
            datatype: "json",
            data: { tsdQuotationMstDb: $scope.TSDQuotationMstDb, tsdQuotationDtlsDb: gridQuotationDtlInfoOptionsValue, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.errorClass = '';
        $scope.RequisitionNoPlaceholder = "";
        $scope.RequisitionNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.RequisitionNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.RequisitionDate = "";
        $scope.FinalizeDate = "";
        $scope.RequisitionNo = "";

        $scope.RequisitionDate = "";

        $scope.FinalizeNo = "";
        $scope.FinalizeDate = "";
        $scope.frmQuotationInvitationReceived.ItemType = undefined;
        $scope.ItemName = "";
        $scope.UnitMeasure = "";
        $scope.MOQ = "";
        $scope.Qty = "";
        $scope.Specification = "";

        $scope.POSharingDate = "";
        $scope.NOCApplyDate = "";
        $scope.NOCApprovalDate = "";
        $scope.LCDate = "";
        $scope.Remarks = "";

        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";

        $scope.gridDocOptions.data = [];
        $scope.gridQuotationDtlInfoOptions.data = [];
        $scope.gridRequisitionInfoOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridQuotationOptions.data = [];
    };


    //********Doc Upload**************************
    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },

        { name: 'PrNo', displayName: "Pr No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: ' DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: ' viewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        {
            name: 'DeleteAction', enableFiltering: false, displayName: "Action",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        }
    ];
    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,

        columnDefs: columnDocList
    };

    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var win = window.open();       
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    };

    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
                '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    };

    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Delete?");
        if (r) {
            var FolderName = 'QuotationReceived';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message !== " ") {
                    toastr.success("Successfully Deleted!");
                    var index = $scope.gridDocOptions.data.indexOf(row.entity);
                    $scope.gridDocOptions.data.splice(index, 1);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    };

    $scope.UploadDocument = function (FolderName, PrNoTxtFldId) {
        var trackNo = '';
        if ($scope.DepartmentCode === "" || $scope.DepartmentCode === null) {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var DocName = $("#DocName").val();
        if (DocName === null || DocName === "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
        var name = files[0].name;
        var regex = new RegExp("(.*?)\.(pdf)$");
        if (!regex.test(name)) {
            $('#DocFile').val('');
            alert('Please select correct file format');
            return false;
        }

        if (files[0].size > 2097152) // 2 mb for bytes.
        {
            $('#DocFile').val('');
            alert("File size must under 2mb!");
            return false;
        }
        //var myID = 3; //uncomment this to make sure the ajax URL works
        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + prNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            $scope.GetDocinfo($scope.uiID);
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] === "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };
    $scope.GetDocinfo = function (TrackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.ProjectNo, FormName: "frmQuotationInvitationReceived", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data !== "") {
                $scope.gridDocOptions.data = response.data;
            } else {
                //toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };
});