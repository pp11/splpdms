app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(74);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;
    //****************************ActiveCurrencyList*********************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CurrencyInfo/GetActiveCurrencyList"
    }).then(function (response) {
        $scope.CurrencyInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PriceApprovalInitiate/GetProjectList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#ProjectListModal').modal('show');
                $scope.gridProposalListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnProjectList = [
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "250" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "220" },
    ];

    $scope.gridProposalListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnProjectList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickComp = function (row) {
        $scope.Reset();

        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $('#ProjectListModal').modal('hide');
    };

    //*****************************Showing Requisition Data after Selecting Project*******************************//

    $scope.GetRequisitionList = function () {
        if ($scope.ProjectNo == "" || $scope.ProjectNo == undefined) {
            //GetPriceList
            toastr.warning("Please Select Project Information!");
            return false;
        }
        $http({
            method: "POST",
            url: MyApp.rootPath + "PriceApprovalInitiate/GetRequisitionList",
            data: { projNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#RequisitionInfoModal').modal('show');
                $scope.gridRequisitionInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnRequisitionList = [
        { name: 'RequisitionNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "130" },
        { name: 'FinalizeNo', displayName: "Finalize Req. No", width: "150" },
        { name: 'FinalizeDate', cellFilter: "FullDateTime", displayName: "Finalize Date", width: "130" },
        { name: 'ItemTypeName', displayName: "Item Type", width: "150" },
        { name: 'ItemName', displayName: "Item Name", width: "160" },
        { name: 'UnitMeasure', visible: false },
        { name: 'Specification', visible: false },
        { name: 'MOQ', visible: false },
        { name: 'Qty', visible: false },
        { name: 'ItemTypeCode', visible: false }
    ];

    $scope.gridRequisitionInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnRequisitionList,
        rowTemplate: rowTemplateReq()
    };

    function rowTemplateReq() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompRequisition(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompRequisition = function (row) {
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);

        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.Specification = row.entity.Specification;
        $scope.MOQ = row.entity.MOQ;
        $scope.Qty = row.entity.Qty;
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.UnitPrice = "";
        $scope.frmPriceApprvInit.Currency = undefined;
        $scope.Remarks = "";

        $scope.uiID = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;

        $('#RequisitionInfoModal').modal('hide');
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        var rDate = new Date($scope.RequisitionDate.split("/").reverse().join("-"));
        var requisitionDate = (rDate.getMonth() + 1) + '/' + rDate.getDate() + '/' + rDate.getFullYear();
        var fDate = new Date($scope.FinalizeDate.split("/").reverse().join("-"));
        var finalizeDate = (fDate.getMonth() + 1) + '/' + fDate.getDate() + '/' + fDate.getFullYear();

        $scope.TSDReqPriceApprovalMst = {};
        $scope.TSDReqPriceApprovalMst.ReqPriceApprovalMstID = $scope.uiID;
        $scope.TSDReqPriceApprovalMst.ProjectNo = $scope.ProjectNo;
        $scope.TSDReqPriceApprovalMst.RequisitionNo = $scope.RequisitionNo;
        $scope.TSDReqPriceApprovalMst.RequisitionDate = requisitionDate;
        $scope.TSDReqPriceApprovalMst.FinalizeNo = $scope.FinalizeNo;
        $scope.TSDReqPriceApprovalMst.FinalizeDate = finalizeDate;
        $scope.TSDReqPriceApprovalMst.Manufacturer = $scope.Manufacturer;
        $scope.TSDReqPriceApprovalMst.ItemTypeCode = $scope.ItemTypeCode;
        $scope.TSDReqPriceApprovalMst.ItemName = $scope.ItemName;
        $scope.TSDReqPriceApprovalMst.MOQ = $scope.MOQ;
        $scope.TSDReqPriceApprovalMst.UnitMeasure = $scope.UnitMeasure;
        $scope.TSDReqPriceApprovalMst.Qty = $scope.Qty;
        $scope.TSDReqPriceApprovalMst.Remarks = $scope.Remarks;
        $scope.TSDReqPriceApprovalMst.UnitPrice = $scope.UnitPrice;
        $scope.TSDReqPriceApprovalMst.Currency = $scope.frmPriceApprvInit.Currency;

        $http({
            method: "post",
            url: MyApp.rootPath + "PriceApprovalInitiate/SaveData",
            datatype: "json",
            data: { mst: $scope.TSDReqPriceApprovalMst, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                //$scope.isDisable = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.ProjectNo = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.RequisitionNo = "";
        $scope.RequisitionDate = "";
        $scope.FinalizeNo = "";
        $scope.FinalizeDate = "";
        $scope.Remarks = "";
        $scope.frmPriceApprvInit.Currency = undefined;

        $scope.ItemTypeName = "";
        $scope.ItemName = "";
        $scope.MOQ = "";
        $scope.UnitMeasure = "";
        $scope.Specification = "";
        $scope.Qty = "";
        $scope.UnitPrice = "";
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
    }

    //*****************************Showing Project Data From Search *******************************//

    $scope.GetPriceList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PriceApprovalInitiate/GetPriceList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#PriceListModal').modal('show');
                $scope.gridPriceInfoOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnAppvList = [
        { name: 'ReqPriceApprovalMstID', visible: false },
        { name: 'Department', displayName: "Department", width: "100" },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic Strength", visible: false },
        { name: 'DosageName', displayName: "Dosage Form", visible: false },
        { name: 'RequisitionNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionDate', displayName: "Requisition Date", cellFilter: "FullDateTime", width: "130" },
        { name: 'FinalizeNo', displayName: "Finalize Req. No", width: "150" },
        { name: 'FinalizeDate', cellFilter: "FullDateTime", displayName: "Finalize Date", width: "130" },
        { name: 'ItemTypeName', displayName: "Item Type", width: "150" },
        { name: 'ItemName', displayName: "Item Name", width: "160" },
        { name: 'UnitMeasure', visible: false },
        { name: 'Currency', visible: false },
        { name: 'MOQ', visible: false },
        { name: 'Qty', visible: false },
        { name: 'UnitPrice', visible: false },
        { name: 'ReqPriceApprovalDtlID', visible: false },
        { name: 'ItemTypeCode', visible: false }
    ];

    $scope.gridPriceInfoOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnAppvList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.uiID = row.entity.ReqPriceApprovalMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.UnitPrice = row.entity.UnitPrice;
        $scope.frmPriceApprvInit.Currency = row.entity.Currency;
        $scope.MOQ = row.entity.MOQ;
        $scope.Qty = row.entity.Qty;
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.ItemTypeCode = row.entity.ItemTypeCode;
        $scope.Remarks = row.entity.Remarks;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        if (row.entity.ReqPriceApprovalDtlID === "" || row.entity.ReqPriceApprovalDtlID === undefined || row.entity.ReqPriceApprovalDtlID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
        $('#PriceListModal').modal('hide');
    };
});