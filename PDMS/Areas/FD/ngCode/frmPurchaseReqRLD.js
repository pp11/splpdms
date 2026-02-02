app.controller("myCtrl", function ($scope, $http, $filter) {
    $scope.EventPerm(25);
    $scope.btnSaveValue = "Save";
    $scope.isDisable = false;
    $scope.RequisitionRldDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    //******************************************************************************//
    $http({
        method: "GET",
        url: MyApp.rootPath + "CountryInfo/GetActiveCountryList"
    }).then(function (response) {
        $scope.CountryInfo = response.data;
    }, function () {
        toastr.warning("Error Occurred!");
    });
    $http({
        method: "GET",
        url: MyApp.rootPath + "UnitInfo/GetUnitInfo"
    }).then(function (response) {
        if (response.data !== "" && response.data.length > 0) {
            $scope.units = response.data;
        } else {
            //toastr.warning("No Data Found!");
        }
    }, function () {
        toastr.warning("Error Occurred");
    });
    //*****************************Showing Project Data after Double Click*******************************//

    $scope.GetProjectList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqRld/GetProjectList"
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
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'ProjectNo', displayName: "Project No", width: "250" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "220" },
        { name: 'CompanyCode', visible: false }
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
        $scope.DosageForm = row.entity.DosageName;
        $scope.CompanyCode = row.entity.CompanyCode;

        $('#ProjectListModal').modal('hide');
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);

        $scope.RequisitionRld = {};
        $scope.RequisitionRld.RequisitionRldID = $scope.uiID;
        $scope.RequisitionRld.RequisitionRldNo = $scope.RequisitionRldNo;
        $scope.RequisitionRld.ProjectNo = $scope.ProjectNo;
        $scope.RequisitionRld.MasterRemarks = $scope.MasterRemarks;
        $scope.RequisitionRld.CompanyCode = $scope.CompanyCode;
        $scope.RequisitionRld.ItemTypeCode = "4";
        $scope.RequisitionRld.BrandName = $scope.BrandName;
        $scope.RequisitionRld.Origin = $scope.frmPurchaseReqRLD.Origin;
        $scope.RequisitionRld.Manufacturer = $scope.Manufacturer;
        $scope.RequisitionRld.SapPrNo = $scope.SapPrNo;
        $scope.RequisitionRld.SapPrDate = $scope.SapPrDate;
        $scope.RequisitionRld.QtyPerLot = $scope.QtyPerLot;
        $scope.RequisitionRld.RequiredNoOfLot = $scope.RequiredNoOfLot;

        $scope.RequisitionRld.ModeOfPackaging = $scope.ModeOfPackaging;
        $scope.RequisitionRld.UnitMeasure = $scope.UnitMeasure;
        $scope.RequisitionRld.ShelfLife = $scope.ShelfLife;
        $scope.RequisitionRld.NdcNo = $scope.NdcNo;
        $scope.RequisitionRld.StorageCondition = $scope.StorageCondition;
        $scope.RequisitionRld.Purpose = $scope.Purpose;
        $scope.RequisitionRld.Remarks = $scope.Remarks;

        $http({
            method: "post",
            url: MyApp.rootPath + "PurchaseReqRLD/SaveRequsition",
            datatype: "json",
            data: { mst: $scope.RequisitionRld, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status === "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.RequisitionRldNo = response.data.Code;
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.RequisitonToolsNo = "";
        $scope.ProjectNo = "";
        $scope.DosageForm = "";
        $scope.CompanyCode = "";
        $scope.GenericStrength = "";
        $scope.Remarks = "";

        $scope.RequisitionRldNo = "";
        //$scope.CompanyCode = "";
        //$scope.RequisitionRldDate = "";
        $scope.Manufacturer = "";

        $scope.BrandName = "";
        //$scope.CompanyCode = "";
        $scope.MasterRemarks = "";
        $scope.ModeOfPackaging = "";
        $scope.NdcNo = "";
        $scope.frmPurchaseReqRLD.Origin = undefined;
        $scope.Purpose = "";
        $scope.QtyPerLot = "";
        $scope.UnitMeasure = "";
        $scope.RequiredNoOfLot = "";
        $scope.SapPrNo = "";
        $scope.SapPrDate = "";
        $scope.ShelfLife = "";
        $scope.StorageCondition = "";
        $scope.RequisitionRldDate = $.datepicker.formatDate('dd/mm/yy', new Date());
        $scope.btnSaveValue = "Save";
        $scope.isDisable = false;
        $scope.gridRequisitionListOptions.data = [];
    }

    //*****************************Showing data From Search Button Click*******************************//

    $scope.GetRequisitionList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PurchaseReqRld/GetRequisitionList"
        }).then(function (response) {
            if (response.data !== "" && response.data.length > 0) {
                $('#RequisitionListModal').modal('show');
                $scope.gridRequisitionListOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    var columnReqList = [
        { name: 'Department', displayName: "Department", width: "80" },
        { name: 'RequisitionRldID', visible: false },
        { name: 'ProjectNo', displayName: "Project No", width: "100" },
        { name: 'RequisitionRldNo', displayName: "Requisition No", width: "150" },
        { name: 'RequisitionRldDate', displayName: "Date", cellFilter: "FullDateTime", width: "120" },
        { name: 'GenericStrength', displayName: "Generic Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "110" },
        { name: 'DepartmentName', displayName: "Department", width: "150" },
        { name: 'Remarks', visible: false },
        { name: 'MasterRemarks', visible: false },
        { name: 'BrandName', visible: false },
        { name: 'Manufacturer', visible: false },
        { name: 'ModeOfPackaging', visible: false },
        { name: 'NdcNo', visible: false },
        { name: 'CountryName', visible: false },
        { name: 'Purpose', visible: false },
        { name: 'QtyPerLot', visible: false },
        { name: 'RequiredNoOfLot', visible: false },
        { name: 'SapPrNo', visible: false },
        { name: 'SapPrDate', visible: false },
        { name: 'ShelfLife', visible: false },
        { name: 'StorageCondition', visible: false },
        { name: 'RequisitionFinalizeMstID', visible: false },
        { name: 'UnitMeasure', visible: false }
    ];

    $scope.gridRequisitionListOptions = {
        enableFiltering: true,
        enableSorting: true,
        //enableHorizontalScrollbar: true,
        //enableVerticalScrollbar: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        enableColumnResizing: true,
        columnDefs: columnReqList,
        rowTemplate: rowTemplateSearch()
    };

    function rowTemplateSearch() {
        return '<div ng-class="{ \'grey\':row.entity.ApprovedStatus!=undefiened }" ng-dblclick="grid.appScope.rowDblClickCompSearch(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowDblClickCompSearch = function (row) {
        $scope.Reset();
        $scope.btnSaveValue = "Update";

        $scope.uiID = row.entity.RequisitionRldID;
        $scope.ProjectNo = row.entity.ProjectNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageForm = row.entity.DosageName;
        $scope.Remarks = row.entity.Remarks;

        $scope.RequisitionRldNo = row.entity.RequisitionRldNo;
        $scope.CompanyCode = row.entity.CompanyCode;
        $scope.RequisitionRldDate = $filter('FullDateTime')(row.entity.RequisitionRldDate);

        $scope.Manufacturer = row.entity.Manufacturer;
        $scope.BrandName = row.entity.BrandName;
        //$scope.CompanyCode = row.entity.CompanyCode;
        $scope.MasterRemarks = row.entity.MasterRemarks;
        $scope.ModeOfPackaging = row.entity.ModeOfPackaging;
        $scope.NdcNo = row.entity.NdcNo;
        $scope.frmPurchaseReqRLD.Origin = row.entity.CountryName;
        $scope.Purpose = row.entity.Purpose;
        $scope.QtyPerLot = row.entity.QtyPerLot;
        $scope.UnitMeasure = row.entity.UnitMeasure;
        $scope.RequiredNoOfLot = row.entity.RequiredNoOfLot;
        $scope.SapPrNo = row.entity.SapPrNo;
        $scope.SapPrDate = row.entity.SapPrDate;
        $scope.ShelfLife = row.entity.ShelfLife;
        $scope.StorageCondition = row.entity.StorageCondition;
        if (row.entity.RequisitionFinalizeMstID === "" || row.entity.RequisitionFinalizeMstID === undefined || row.entity.RequisitionFinalizeMstID === null) {
            $scope.isDisable = false;
            $scope.btnSaveValue = "Update";
        } else {
            $scope.isDisable = true;
            $scope.btnSaveValue = "Save";
        }
        $('#RequisitionListModal').modal('hide');
    };
});