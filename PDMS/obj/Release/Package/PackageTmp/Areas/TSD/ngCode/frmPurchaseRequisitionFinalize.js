app.controller("PurchaseRequisitionFinalizeCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(69);
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    $scope.FinalizeDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = "";

    $scope.GetProjectInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetProjectListForPR"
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

    $scope.GetPurchaseRequisitionFinalizeList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetPurchaseRequisitionList"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#PurchaseRequisitionFinalizeModal').modal('show');
                $scope.gridPurchaseRequisitionInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    var columnPurchaseRequisitionInfoList = [

        { name: 'RequisitionFinalizeMstID', displayName: "RequisitionFinalizeMstID", visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "225" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "225" },
        { name: 'DosageName', displayName: "Dosage Form", width: "225" },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'FinalizeNo', displayName: "Finalize No", width: "225" },
        { name: 'FinalizeDate', displayName: "Finalize Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "325" },
        { name: 'PurchaseType', displayName: "Purchase Type ", width: "400" },
        { name: 'DepartmentName', displayName: "Department  ", width: "400" },
        { name: 'QuotationMstID', displayName: "QuotationMstID  ", visible: false },
        { name: 'Remarks', displayName: "Remarks ", visible: false }

    ];

    $scope.gridPurchaseRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPurchaseRequisitionInfoList,
        rowTemplate: rowPurchaseRequisitionInfoTemplate()
    };

    function rowPurchaseRequisitionInfoTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowPurchaseRequisitionInfoDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowPurchaseRequisitionInfoDblClickComp = function (row) {
        //$scope.Reset();

        $scope.uiID = row.entity.RequisitionFinalizeMstID;
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.uiCode = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.PurchaseType = row.entity.PurchaseType;
        $scope.Remarks = row.entity.Remarks;
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/IsQuotationExist",
            datatype: "json",
            data: { finalizeNo: row.entity.FinalizeNo }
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
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetPRDetailsByRequisitionFinalizeMstID",
            datatype: "json",
            data: { RequisitionFinalizeMstID: $scope.uiID }
        }).then(function (response) {
            $scope.gridPRDetailsOptions.data = response.data;
            //$scope.RequisitionNoPlaceholder = "Pleas Double Click Here";
        }, function () {
            toastr.warning("Error Occurred!");
        });
        //if (row.entity.QuotationMstID === "" || row.entity.QuotationMstID === undefined || row.entity.QuotationMstID === null) {
        //    $scope.isDisable = false;
        //    $scope.btnSaveValue = "Update";
        //} else {
        //    $scope.isDisable = true;
        //    $scope.btnSaveValue = "Save";
        //}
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

        $('#PurchaseRequisitionFinalizeModal').modal('hide');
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

        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetRequisitionInfoByProjectNo",
            datatype: "json",
            data: { ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            //$('#RequisitionInfoModal').modal('show');
            $scope.gridRequisitionInfoOptions.data = response.data;
            $scope.RequisitionNoPlaceholder = "Please Double Click Here";
            $scope.RequisitionNoClass = "form-white clickable";
        }, function () {
            toastr.warning("Error Occurred!");
        });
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
        if ($scope.ProjectNo == undefined || $scope.ProjectNo == "" ) {
            return false;
        }
        else {
            if ($scope.uiID == '' || $scope.uiID == undefined) {
                $('#RequisitionInfoModal').modal('show');
            }
            else {
                return false;
            }
        }
    }
    var columnRequisitionInfoList = [

        { name: 'RequisitionNo', displayName: "Requisition No", width: "225" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "300" },
        { name: 'ReqType', displayName: "Requisition Type", width: "150" },
        { name: 'DepartmentName', displayName: "Department Name", width: "400" }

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
        //$scope.Reset();
        $scope.uiID = '';
        $scope.PurchaseType = 'Paid';
        $scope.Remarks = '';
        $scope.gridPRDetailsOptions.data = [];
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.DepartmentName = row.entity.DepartmentName;
        $scope.btnSaveValue = "Save";

        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetPRDetailsByRequisitionNo",
            datatype: "json",
            data: { RequisitionNo: $scope.RequisitionNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridPRDetailsOptions.data = response.data;
            }
            else {
                $('#RequisitionInfoModal').modal('hide');
            }
        }, function () {
            toastr.warning("Error Occurred!");
        });

        $('#RequisitionInfoModal').modal('hide');
    };

    $scope.GetItemVendorInfo = function () {
        $http({
            method: "POST",
            url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetTSDProjectWiseVendorInfoByItemTypeCode",
            datatype: "json",
            data: { ItemTypeCode: $scope.frmPurchaseRequisitionFinalize.ItemType.ItemTypeCode, ProjectNo: $scope.uiCode }
        }).then(function (response) {
            $scope.TSDProjectWiseVendorInfoes = response.data;
        }, function () {
            toastr.warning("Error Occurred!");
        });
        //var a = $scope.TSDProjectWiseVendorInfoes;
        //$scope.ItemType;
        //$scope.SelectDate = $filter('FullDateTime')($scope.ItemType.SelectDate);
        // //$scope.frmPurchaseRequisitionFinalize.ItemType = row.entity.ItemType;

        // $scope.ItemDetails = $scope.ItemType.ItemDetails;
        // $scope.Specifications = $scope.ItemType.ItemSpecification;
        // $scope.frmPurchaseRequisitionFinalize.PackSize = $scope.ItemType.PackSize;

        // $scope.MOQ = $scope.ItemType.MOQ;
        // // $scope.Price = row.entity.Price;

        // // $scope.frmPurchaseRequisitionFinalize.Currency = row.entity.Currency;
        // $scope.ManufacturingName = $scope.ItemType.ManufacturerName;
        // // $scope.ManufacturingEmail = row.entity.ManufacturereEmail;

        // $scope.SupplierName = $scope.ItemType.SupplierName;
        // //$scope.SupplierEmail = row.entity.SupplierEmail;
        // $scope.LocalAgentName = $scope.ItemType.LocalAgentName;
        // // $scope.LocalAgentEmail = row.entity.LocalAgentEmail;
        // $scope.ContactNo = $scope.ItemType.VendorContactNo;
        // $scope.frmPurchaseRequisitionFinalize.Country = $scope.ItemType.Country;
    }

    $scope.GetTSDProjectWiseVendorInfo = function () {
        $scope.EntryDate = $filter('FullDateTime')($scope.frmPurchaseRequisitionFinalize.ItemDetails.SelectDate);
        //$scope.frmPurchaseRequisitionFinalize.ItemType = row.entity.ItemType;

        //$scope.ItemDetails = $scope.frmPurchaseRequisitionFinalize.ItemDetails.ItemDetails;
        $scope.Specifications = $scope.frmPurchaseRequisitionFinalize.ItemDetails.ItemSpecification;
        $scope.PackSize = $scope.frmPurchaseRequisitionFinalize.ItemDetails.PackSize;

        $scope.MOQ = $scope.frmPurchaseRequisitionFinalize.ItemDetails.MOQ;

        //$http({
        //    method: "POST",
        //    url: MyApp.rootPath + "TSDProjectWiseVendorInformation/GetVendorInfoByItemDetails",
        //    datatype: "json",
        //    data: { ItemTypeCode: $scope.frmPurchaseRequisitionFinalize.ItemType.ItemTypeCode, ProjectNo: $scope.uiCode, ItemDetails: $scope.frmPurchaseRequisitionFinalize.ItemDetails.ItemDetails }
        //}).then(function (response) {
        //    $scope.Manufacturers = response.data;
        //}, function () {
        //    toastr.warning("Error Occurred!");
        //});

        $scope.ManufacturingName = $scope.frmPurchaseRequisitionFinalize.ItemDetails.ManufacturerName;

        $scope.SupplierName = $scope.frmPurchaseRequisitionFinalize.ItemDetails.SupplierName;

        $scope.LocalAgentName = $scope.frmPurchaseRequisitionFinalize.ItemDetails.LocalAgentName;

        $scope.ContactNo = $scope.frmPurchaseRequisitionFinalize.ItemDetails.VendorContactNo;
        $scope.Country = $scope.frmPurchaseRequisitionFinalize.ItemDetails.CountryName;
    }

    var columnPurchaseRequisitionFinalizeList = [

        {
            name: 'SourcingMstID', displayName: "SourcingMstID", visible: false
        },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "90" },
        // { name: 'ProjectNo', displayName: "ProjectNo", visible: true, width: "10" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "300" },
        { name: 'DosageName', displayName: "Therapeutic Class", width: "200" },
        { name: 'DosageName', displayName: "Dosage Form", width: "150" },
        { name: 'SelectDate', displayName: "Entry Date", cellFilter: "FullDateTime", width: "100" },
        { name: 'ItemTypeCode', displayName: "Item Code", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type", width: "150" },
        { name: 'ItemDetails', displayName: "Item Details", width: "200" },
        { name: 'ItemSpecification', displayName: "Item Specification", visible: false },
        { name: 'PackSize', displayName: "Pack Size", visible: false },
        { name: 'MOQ', displayName: "MOQ", visible: false },
        //{ name: 'Price', displayName: "Price", width: "30" },
        //{ name: 'Currency', displayName: "Currency", visible: true, width: "10" },
        { name: 'ManufacturerName', displayName: "Manufacturer Name", width: "90" },

        //{ name: 'ManufacturereEmail', displayName: "ManufacturereEmail", visible: true, width: "10" },
        { name: 'SupplierName', displayName: "Supplier Name", width: "90" },

        //{ name: 'SupplierEmail', displayName: "Supplier Email", visible: true, width: "10" },
        { name: 'LocalAgentName', displayName: "Local Agent Name", width: "90" },
        //{ name: 'LocalAgentEmail', displayName: "Local Agent Email", visible: true, width: "10" },
        { name: 'VendorContactNo', displayName: "Vendor Contract No", visible: false },
        { name: 'Country', displayName: "CountryCode", visible: false },
        { name: 'CountryName', displayName: "Country", width: "70" },
        { name: 'SourcingStartDate', displayName: "SourcingStartDate", cellFilter: "FullDateTime", visible: false },

        //{ name: 'SupplierEmail', displayName: "Supplier Email", visible: true, width: "10" },
        { name: 'SourcingEndDate', displayName: "SourcingEndDate", cellFilter: "FullDateTime", visible: false },
        //{ name: 'LocalAgentEmail', displayName: "Local Agent Email", visible: true, width: "10" },
        { name: 'Status', displayName: "Status", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }

        //{
        //    name: 'Delete',
        //    cellTemplate: '<button class="btn primary" ng-click="grid.appScope.deleteGridReferenceProductOptionsRow(row)">Delete</button>'
        //}
    ];

    $scope.gridPurchaseRequisitionFinalizeOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPurchaseRequisitionFinalizeList,
        rowTemplate: rowPurchaseRequisitionFinalizeTemplate()
    };
    //function rowTemplate() {
    //    return '<div ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
    //        '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    //}
    function rowPurchaseRequisitionFinalizeTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickPurchaseRequisitionFinalize(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickPurchaseRequisitionFinalize = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.SourcingMstID;
        $scope.uiCode = row.entity.ProjectNo;

        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        $scope.TherapeuticClass = row.entity.DosageName;

        $scope.EntryDate = $filter('FullDateTime')(row.entity.SelectDate);
        $scope.frmPurchaseRequisitionFinalize.ItemType = row.entity;

        $scope.frmPurchaseRequisitionFinalize.ItemDetails = row.entity;
        $scope.Specifications = row.entity.ItemSpecification;
        $scope.PackSize = row.entity.PackSize;

        $scope.MOQ = row.entity.MOQ;
        // $scope.Price = row.entity.Price;

        // $scope.frmPurchaseRequisitionFinalize.Currency = row.entity.Currency;
        $scope.ManufacturingName = row.entity.ManufacturerName;
        // $scope.ManufacturingEmail = row.entity.ManufacturereEmail;

        $scope.SupplierName = row.entity.SupplierName;
        //$scope.SupplierEmail = row.entity.SupplierEmail;
        $scope.LocalAgentName = row.entity.LocalAgentName;
        // $scope.LocalAgentEmail = row.entity.LocalAgentEmail;
        $scope.ContactNo = row.entity.VendorContactNo;
        $scope.Country = row.entity.CountryName;
        $scope.SourcingStartDate = $filter('FullDateTime')(row.entity.SourcingStartDate);
        $scope.SourcingEndDate = $filter('FullDateTime')(row.entity.SourcingEndDate);
        $scope.Status = row.entity.Status;
        $scope.Remarks = row.entity.Remarks;
        $scope.isDisabled = true;
        $scope.btnSaveValue = "Update";
        $http({
            method: "POST",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/GetFeedbackAndResponse",
            datatype: "json",
            data: { SourcingMstID: $scope.uiID }
            //data: { PurchaseRequisitionFinalizeMSTDb: $scope.PurchaseRequisitionFinalizeDb, PurchaseRequisitionFinalizeDtlDb: gridFeedbackResponseOptions }
        }).then(function (response) {
            if (response.data.length > 0) {
                $scope.gridFeedbackResponseOptions.data = response.data;
            } else {
                $scope.gridFeedbackResponseOptions.data = [];
            }
        });

        $('#PurchaseRequisitionFinalizeModal').modal('hide');
    };

    var columnPRDetails = [

        { name: 'ItemTypeCode', displayName: "ItemTypeCode", visible: false },
        { name: 'ItemTypeName', displayName: "Item Type ", width: "200" },
        { name: 'ItemName', displayName: "Item Name", width: "300" },
        { name: 'Specification', displayName: "Specification", width: "130" },
        { name: 'UnitMeasure', displayName: "Unit of Measure", width: "130" },
        { name: 'RequisitionQty', displayName: "Requisition Qty", width: "130" },
        { name: 'FinalizeQty', displayName: "Finalize Qty", width: "130" },
        { name: 'Remarks', displayName: "Remarks", width: "130" },

        {
            name: 'Action ', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-success btn-sm" ng-click="grid.appScope.editGridPRDetailsOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>'
        },
        {
            name: 'Action', enableFiltering: false, enableSorting: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 6px;"><button  class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridPRDetailsOptionsRow(row)"><i class="fa fa-remove"></i>&nbspRemove</button></div>'
        }
    ];
    $scope.gridPRDetailsOptions = {
        enableFiltering: true,
        enableCellEditing: false,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnPRDetails
    };
    $scope.addItemGridPRDetailsOptions = function () {
        if (index != null) {
            $scope.gridPRDetailsOptions.data.splice(index, 1);
        }
        //var factoryFeedbackDateModal = convertToJSONDate($scope.FactoryFeedbackDateModal);
        //var tsdResponseDateModal = convertToJSONDate($scope.TsdResponseDateModal);
        $scope.gridPRDetailsOptions.data.push({
            ItemTypeCode: $scope.ItemTypeCodeModal, ItemTypeName: $scope.ItemTypeNameModal, ItemName: $scope.ItemNameModal,
            Specification: $scope.SpecificationModal, UnitMeasure: $scope.UnitMeasureModal,
            RequisitionQty: $scope.RequisitionQtyModal, FinalizeQty: $scope.FinalizeQtyModal,
            Remarks: $scope.RemarksModal
        });
        $scope.ItemTypeCodeModal = "";
        $scope.ItemTypeNameModal = "";
        $scope.ItemNameModal = "";
        $scope.SpecificationModal = "";
        $scope.UnitMeasureModal = "";
        $scope.RequisitionQtyModal = "";
        $scope.FinalizeQtyModal = "";
        $scope.RemarksModal = "";
        index = null;
        $('#PRDetailsModal').modal('hide');
    };
    $scope.editGridPRDetailsOptionsRow = function (row) {
        $('#PRDetailsModal').modal('show');
        $scope.ItemTypeCodeModal = row.entity.ItemTypeCode;
        $scope.ItemTypeNameModal = row.entity.ItemTypeName;
        $scope.ItemNameModal = row.entity.ItemName;
        $scope.SpecificationModal = row.entity.Specification;
        $scope.UnitMeasureModal = row.entity.UnitMeasure;
        $scope.RequisitionQtyModal = row.entity.RequisitionQty;
        $scope.FinalizeQtyModal = row.entity.FinalizeQty;
        $scope.RemarksModal = row.entity.Remarks;
        // $scope.SourcingDtlIDModal = row.entity.SourcingDtlID;

        index = $scope.gridPRDetailsOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridPRDetailsOptionsRow = function (row) {
        index = $scope.gridPRDetailsOptions.data.indexOf(row.entity);
        $scope.gridPRDetailsOptions.data.splice(index, 1);
    };

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.PurchaseRequisitionFinalizeDb = {};
        $scope.PurchaseRequisitionFinalizeDb.RequisitionFinalizeMstID = $scope.uiID;
        $scope.PurchaseRequisitionFinalizeDb.ProjectNo = $scope.ProjectNo;
        $scope.PurchaseRequisitionFinalizeDb.RequisitionNo = $scope.RequisitionNo;

        $scope.PurchaseRequisitionFinalizeDb.FinalizeNo = $scope.uiCode;

        $scope.PurchaseRequisitionFinalizeDb.PurchaseType = $scope.PurchaseType;
        $scope.PurchaseRequisitionFinalizeDb.Remarks = $scope.Remarks;

        var gridPRDetailsOptionsValue = $scope.gridPRDetailsOptions.data;
        $http({
            method: "post",
            url: MyApp.rootPath + "PurchaseRequisitionFinalize/InsertOrUpdatePurchaseRequisitionFinalize",
            datatype: "json",
            //data: { ProjectMst: $scope.SaveDb, ProjectMarketBdDtl: existingProductData, ProjectReferenceDtl: referenceProductData }
            data: { tsdRequisitionFinalizeMstDb: $scope.PurchaseRequisitionFinalizeDb, tsdRequisitionFinalizeDtlsDb: gridPRDetailsOptionsValue, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };
    $scope.Reset = function () {
        $scope.RequisitionNoPlaceholder = "";
        $scope.RequisitionNoClass = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProjectNo = "";
        $scope.RequisitionNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.RequisitionDate = "";
        $scope.FinalizeDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.PurchaseType = "Paid";
        $scope.DepartmentName = "";
        $scope.Remarks = "";

        $scope.gridPRDetailsOptions.data = [];
        $scope.gridAllProjectOptions.data = [];
        $scope.gridRequisitionInfoOptions.data = [];
        $scope.gridPurchaseRequisitionFinalizeOptions.data = [];
    };
});