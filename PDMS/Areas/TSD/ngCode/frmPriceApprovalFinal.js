app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(75);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;
    $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());

    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PriceApprovalFinalize/GetProjectList"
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
            toastr.warning("Please Select Project Information");
            return false;
        }
        $http({
            method: "POST",
            url: MyApp.rootPath + "PriceApprovalFinalize/GetRequisitionList",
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
        { name: 'Currency', visible: false },
        { name: 'Specification', visible: false },
        { name: 'MOQ', visible: false },
        { name: 'Qty', visible: false }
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
        $scope.ReqPriceApprovalMstID = row.entity.ReqPriceApprovalMstID;
        $scope.uiID = "";
        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.MOQ = row.entity.MOQ;
        $scope.Currency = row.entity.Currency;
        $scope.Qty = row.entity.Qty;
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.Remarks = row.entity.Remarks;
        $scope.UnitPrice = row.entity.UnitPrice;
        $scope.Specification = row.entity.Specification;
        $scope.ApprovalStatus = "";
        $scope.Comments = "";
        $scope.ApprovalDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.isDisable = false;
         $scope.btnSaveValue = "Save";
        $('#RequisitionInfoModal').modal('hide');
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        $scope.TSDReqPriceApprovalDtl = {};
        $scope.TSDReqPriceApprovalDtl.ReqPriceApprovalDtlID = $scope.uiID;
        $scope.TSDReqPriceApprovalDtl.ReqPriceApprovalMstID = $scope.ReqPriceApprovalMstID;
        $scope.TSDReqPriceApprovalDtl.ApprovalStatus = $scope.ApprovalStatus;
        $scope.TSDReqPriceApprovalDtl.Comments = $scope.Comments;

        $http({
            method: "post",
            url: MyApp.rootPath + "PriceApprovalFinalize/SaveData",
            datatype: "json",
            data: { mst: $scope.TSDReqPriceApprovalDtl, formName: $scope.FormTitle, deptName: $scope.MenuName, ProjectNo: $scope.ProjectNo }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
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

        $scope.ItemTypeName = "";
        $scope.ItemName = "";
        $scope.UnitMeasure = "";
        $scope.MOQ = "";
        $scope.Specification = "";
        $scope.Qty = "";
        $scope.UnitPrice = "";
        $scope.Currency = "";

        $scope.ApprovalStatus = "";
        $scope.Comments = "";

        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
    }

    //*****************************Showing Project Data From Search *******************************//

    $scope.GetPriceList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PriceApprovalFinalize/GetApprovalList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#PriceApprovalListModal').modal('show');
                $scope.gridPriceApprovalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnAppvList = [
        { name: 'ReqPriceApprovalDtlID', visible: false },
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
        { name: 'ApprovalStatus', visible: false },
        { name: 'ApprovalDate', visible: false },
        { name: 'Comments', visible: false },
        { name: 'UnitMeasure', visible: false },
        { name: 'Specification', visible: false },
        { name: 'MOQ', visible: false },
        { name: 'Currency', visible: false },
        { name: 'Qty', visible: false },
        //{ name: 'BlockListNocID', visible: false },
        { name: 'UnitPrice', visible: false }
    ];

    $scope.gridPriceApprovalOptions = {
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
        $scope.uiID = row.entity.ReqPriceApprovalDtlID;
        $scope.ReqPriceApprovalMstID = row.entity.ReqPriceApprovalMstID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;

        $scope.RequisitionNo = row.entity.RequisitionNo;
        $scope.RequisitionDate = $filter('FullDateTime')(row.entity.RequisitionDate);
        $scope.FinalizeNo = row.entity.FinalizeNo;
        $scope.FinalizeDate = $filter('FullDateTime')(row.entity.FinalizeDate);
        $scope.UnitPrice = row.entity.UnitPrice;
        $scope.Currency = row.entity.Currency;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.MOQ = row.entity.MOQ;
        $scope.Qty = row.entity.Qty;
        $scope.Specification = row.entity.Specification;
        $scope.ItemName = row.entity.ItemName;
        $scope.ItemTypeName = row.entity.ItemTypeName;
        $scope.Remarks = row.entity.Remarks;
        $scope.ApprovalStatus = row.entity.ApprovalStatus;
        $scope.ApprovalDate = $filter('FullDateTime')(row.entity.ApprovalDate);
        $scope.Comments = row.entity.Comments;
        $http({
            method: "POST",
            url: MyApp.rootPath + "PriceApprovalFinalize/IsPOExist",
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
        //if (row.entity.BlockListNocID === "" || row.entity.BlockListNocID === undefined || row.entity.BlockListNocID === null) {
        //    $scope.isDisable = false;
        //    $scope.btnSaveValue = "Update";
        //} else {
        //    $scope.isDisable = true;
        //    $scope.btnSaveValue = "Save";
        //}
        ////$scope.btnSaveValue = "Update";
        $('#PriceApprovalListModal').modal('hide');
    };
});